## Problem

**Average the vectors of each review's known words, common words with less weight, and measure how close each average is to the search.**

```text
Input         Output
1             0.894427 2.666667 1.333333
3 2 2 2 0.1   0.800000 0.000000 4.000000
4 0
0 4
-3 3
0.1 0.3 0.4
3 4
0 1
1 1
1 1
1 1
```

Word 0 weighs twice as much as word 1, so the first average leans towards (4, 0) and ends at (2.67, 1.33).

## Understand The Problem

- `mask` says where a word is; the id `-1` says that it is unknown. A place counts only when both are fine.
- The total is the sum of weights, not the number of words.
- The closeness uses the finished average.

> **Note:** Scaling a vector does not change its cosine. So a wrong total hides in the closeness and shows only in the vector.

## Coming Up With The Solution

### Example 1: one rare word and one common word

Take a = 0.2. A word with share 0.05 has weight 0.8 and vector (5, 0). A word with share 0.8 has weight 0.2 and vector (0, 10). The weighted sum is (4, 2) and the total is 1, so the average is (4, 2). For the search (1, 0) the cosine is 4 / 4.472136 = 0.894427.

**Why this example?** The common word has the longer vector, and still the average leans to the rare one.

### Brute force

Three loops: reviews, places, numbers of a vector. With 1000 reviews of 50 places and 50 numbers that is 2.5 million steps of plain Python.

### Optimal

Make one yes or no table: mask is 1 and the id is not negative. Put a safe id where it says no, look up the weights and set them to 0 there. One weighted sum over the places gives all vectors. Divide by the total, using 1 where the total is 0. Do the same guard for the two lengths.

## Writing The Solution

Read the input, call `review_vectors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n L d) and the extra space is O(n L d).

Common mistake: Trusting the mask alone. The id `-1` is a valid index in Python and picks the last word.

**Turn every reason to skip a word into a weight of 0.**
