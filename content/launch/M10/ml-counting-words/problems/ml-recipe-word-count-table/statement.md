A recipe book has been cut into words. Every word in the book is written as two numbers: `recipe[i]`, the recipe it stands in, and `word[i]`, its place in the word list. A word that is not in the list has `word[i] = -1`.

The book needs a **count table**: one row for each recipe, one column for each word of the list. The cell at row $d$ and column $w$ says how many times word $w$ stands in recipe $d$:

$$T_{d,w} = \#\{i : \text{recipe}_i = d,\ \text{word}_i = w\}$$

The code in the editor should do this, but the cook is not happy. A recipe that says "namak" five times shows a 1 for it. Recipes that use every word only once come out right.

**Find the fault and repair `count_table(recipe, word, n_recipes, n_words)`.** `recipe` and `word` are 1-D whole-number arrays of the same length. Return a table of shape `(n_recipes, n_words)` with whole numbers. Words with `-1` are counted nowhere. A recipe with no known word has a row of zeros. Do not change the inputs.

The program around your function reads the cases and prints the tables.
