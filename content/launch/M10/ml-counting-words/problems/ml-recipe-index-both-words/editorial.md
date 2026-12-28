## Problem

**Find the recipes that hold all needed words and not the banned one, and count the looks this takes.**

```text
Input       Output
1           3 3 0 1 3
5 4 3       0 4 0 1 3 4
2 0 1       4 0
3 1 0 2
2 1 3
3 2 1 0
1 1
-1 2 0 1
3 1 1
2 3 2 0 1
```

Word 0 is in 3 recipes and word 1 in 5. Starting with the 3 costs 3 looks; starting with the 5 would cost 5.

## Understand The Problem

- A list holds a recipe once, even if the word is written there many times.
- A needed word that is asked twice is one word.
- The ban works at the end and costs no looks.

> **Note:** This turned-around book is called an inverted index. Search engines are built on it.

## Coming Up With The Solution

### Example 1: a small tiffin book

Word 0 is in recipes 1, 4, 6, word 1 in 1, 2, 4, 5 and word 2 in 0, 1, 2, 4, 6. The order is 0, 1, 2. Look up 1, 4, 6 in the list of word 1: 3 looks, 1 and 4 stay. Look those up in the list of word 2: 2 looks, both stay. The answer is 5 looks and recipes 1, 4.

**Why this example?** The second step is cheaper than the first, because only the recipes that are left are looked up.

### Brute force

Read every recipe for every question. With 100000 words in the book and 20 questions that is 2 million steps, and it grows with each new question.

### Optimal

Walk over the recipes once in rising order and add the recipe number to the list of each of its different words. The lists come out sorted. For a question, sort the different needed words by list length and word number. Before each next word add the number of recipes left to the looks, then keep only those that are in its list. Drop the banned ones last.

## Writing The Solution

Read the input, call `search_recipes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(W log W + looks · log n) and the extra space is O(W).

Common mistake: Adding a recipe for every repeat of a word. The list gets longer, the order can change, and a recipe is found twice.

**Start with the rarest word, and there is little left to check.**
