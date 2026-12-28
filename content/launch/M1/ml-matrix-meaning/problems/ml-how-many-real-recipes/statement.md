A photo lab keeps a notebook of developer recipes. Table `A` has one row for each recipe and one column for each powder; a number says how much of the powder goes in (below zero: it is taken out by a filter).

A recipe is **new** when it can not be made from the recipes **above it** in the notebook. To make one from others you may take any amount of each, also a negative amount, and add them up. A recipe with only zeros is never new. The count of new recipes is called the **rank** of the table.

Every writer used a unit of his own, so one row may hold numbers near $10^{10}$ and the next one numbers near $10^{-10}$. And a computer rounds, so what should be 0 may come out as a tiny number. Use this rule: take out of a recipe all that the new recipes above it explain. If

$$\text{largest } |\text{leftover}| \le 10^{-9} \cdot \text{largest } |\text{number in this recipe as written}|$$

then nothing is left and the recipe is not new. In the tests the leftover, worked out without rounding, is either exactly 0 or far above this line, so every careful way of working gives the same answer.

**Write `new_recipes(A)`.** `A` is an `(m, n)` float array. Return the row numbers of the new recipes as a list, counted from 1, from top to bottom. The program around it prints how many there are and then the list. Do not change `A`.
