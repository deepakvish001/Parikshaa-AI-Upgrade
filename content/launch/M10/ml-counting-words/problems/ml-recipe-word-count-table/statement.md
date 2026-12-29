**Find the fault** in code that builds a word count table.

Every word of a recipe book is given as `recipe[i]` (which recipe) and `word[i]` (its place in the word list). A word not in the list has `word[i] = -1`. The table has one row per recipe and one column per listed word:

$$T_{d,w} = \#\{i : \text{recipe}_i = d,\ \text{word}_i = w\}$$

A recipe that says "namak" five times shows a 1 for it. Recipes that use each word only once come out right.

**Repair `count_table(recipe, word, n_recipes, n_words)`.** `recipe` and `word` are 1-D whole-number arrays of the same length. Return a `(n_recipes, n_words)` table of whole numbers. Words with `-1` are counted nowhere. A recipe with no known word has a row of zeros. Do not change the inputs.
