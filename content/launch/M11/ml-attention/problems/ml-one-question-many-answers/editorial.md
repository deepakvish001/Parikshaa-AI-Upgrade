## Problem

**Score every speaker against one query, turn the scores into weights and mix the values with them.**

```text
Input   Output
1       0.090031 0.244728 0.665241
3 2 1   25.752104
1 2
1 0
0 1
1 1
10
20
30
```

The third key fits the query best with score 3, so its value 30 gets about two thirds of the weight and pulls the mix up to 25.75.

## Understand The Problem

- Keys decide who is heard; values decide what is heard. Their sizes `d` and `m` can differ.
- The weights are never negative and add to 1, so the mix stays between the smallest and the largest value.
- Only differences between scores matter to softmax.

> **Note:** A normal look-up table returns the value of one matching key. This is a soft look-up: every key matches a little, and small changes of the query change the answer smoothly.

## Coming Up With The Solution

### Example 1: two speakers

The query is 2 and the keys are 1 and 0.5, so the scores are 2 and 1. After taking 2 away they are 0 and -1. Their exp values are 1 and 0.3679, with sum 1.3679. The weights are 0.7311 and 0.2689. With values 10 and 50 the mix is 7.311 + 13.445 = 20.76.

**Why this example?** It shows that taking the largest score away leaves the weights alone.

### Brute force

For each speaker, compare its score with all others to get its weight. With 2,000 speakers that is 4,000,000 calls of exp where 2,000 are enough.

### Optimal

The product of the key table and the query gives all scores. Take away the largest, so the largest exp is exactly 1: nothing overflows and the sum is at least 1. Divide by the sum. The weights times the value table is the mix.

## Writing The Solution

Read the input, call `one_answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * (d + m)) and the extra space is O(n).

Common mistake: Calling exp on the raw scores. It works on small examples and gives nan as soon as a score passes about 709.

**Queries meet keys to make weights, and weights mix values.**
