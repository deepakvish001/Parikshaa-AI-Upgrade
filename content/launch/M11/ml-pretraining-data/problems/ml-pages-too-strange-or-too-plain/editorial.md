## Problem

**Score every page by how surprised a small word model is, and keep only the pages between two places of the sorted scores.**

```text
Input       Output
1           1.697749375 3.299831646 7.000000000 1.494209151
3 1 34 66   2 0 1
1 4
4 0 1 0 1
2 0 1
2 1 1
2 2 2
4 0 1 0 1
```

The trusted page is 0 1 0 1, so 0 is followed by 1 twice. Page 3 uses the same pairs and is the plainest, page 2 has only an unseen word and is the strangest; both are cut.

## Understand The Problem

- `f(a)` counts followers, so the chances after `a` add up to 1.
- A larger `alpha` leans more on the single-word chances.
- `low` and `high` are places in the sorted list, not perplexities.

> **Note:** The mean of the logarithms makes long and short pages comparable.

## Coming Up With The Solution

### Example 1: two short pages

Let one page have the chances 0.5 and 0.5, another 0.5 and 0.02. Products: 0.25 and 0.01. Perplexities: 1 / sqrt(0.25) = 2 and 1 / sqrt(0.01) = 10. One odd word made the second page five times as strange.

**Why this example?** It shows that one unlikely word can move a whole page.

### Brute force

Dictionaries and a loop over the words work, but take a Python step for each of the 150,000 words.

### Optimal

Count the pairs `a * V + b` once, taking the neighbours page by page, and shape the counts into a table. The row sums are the followers. A page is then one lookup with two index arrays, one mean of logs, one exponential.

## Writing The Solution

Read the input, call `keep_middle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total + V^2 + M log M) and the extra space is O(total + V^2).

Common mistake: Joining the trusted pages first and counting neighbours after that. The end of one page and the start of the next were never neighbours.

**Perplexity measures surprise, and useful text is neither all surprise nor none.**
