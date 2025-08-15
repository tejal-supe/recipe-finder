import React from "react";

const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div
      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer"
      onClick={onClick}
    >
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {recipe.strMeal}
        </h3>
        <p className="text-sm text-gray-600 mt-1">Click for details</p>
      </div>
    </div>
  );
};

export default RecipeCard;
