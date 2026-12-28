A recipe site gets questions like "with jeera and haldi, but no garlic". On a big site, reading every recipe for every question wastes a lot of work, so the site keeps one list per word: the numbers of the recipes that hold the word, rising, **each recipe once** even if the word stands in it many times.

A question has some **needed** words and at most one **banned** word. It is answered like this:

1. Take the different needed words (a word asked twice counts once). Put them in order of the length of their list, shortest first. With equal lengths the smaller word number comes first.
2. Start with the list of the first word. For each next word, look up every recipe that is still left in that word's list, and keep only those that are there. **Each recipe looked up costs one look.**
3. At the end, drop the recipes that hold the banned word. This costs no looks.

**Write `search_recipes(recipes, n_words, questions)`.** `recipes` is a list of 1-D whole-number arrays: `recipes[d]` holds the word numbers of recipe `d`, from 0 to `n_words - 1`, and may be empty. `questions` is a list of pairs `(need, ban)`: a 1-D array with at least one word number, and one word number or `-1` for no ban. Return a list with one pair `(found, looks)` for each question: the recipe numbers in rising order, and the number of looks.

The program around your function reads the cases and prints the results.
