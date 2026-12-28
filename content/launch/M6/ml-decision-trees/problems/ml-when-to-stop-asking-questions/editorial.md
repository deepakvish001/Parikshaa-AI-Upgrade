## Problem

**For each pile name the first of five rules that stops it, or 0, and work out how much its question would help the whole shop.**

```text
Input                          Output
1                              0 0.150000
5 40 3 6 2 0.1000              5 0.025000
0 40 10 0.5000 0.2000 0.4000   4 0.040000
1 10 4 0.5000 0.2500 0.5000    2 0.005000
2 12 1 0.5000 0.0000 0.4000    1 0.000000
3 5 1 0.2000 0.0000 0.2000
3 8 4 0.0000 0.0000 0.0000
```

Pile 0 passes all rules. Pile 1 has a fall of 0.1 inside, but holds 10 of 40 bills, so its real fall is 0.025.

## Understand The Problem

- The rules have an order, and the smallest number wins.
- A depth equal to `max_depth` stops, but a number of rows equal to `min_rows` does not.
- The fall is asked for every pile, also when the pile stops.

> **Note:** Such limits stop a tree early. The other way is to let it grow and cut it back later; a weak question may be followed by a strong one, and early stopping never sees it.

## Coming Up With The Solution

### Example 1: one pile of 20 bills out of 50

The mix is 0.48. The question sends 5 bills left with mix 0 and 15 right with mix 0.32. After the question the mix is 0.25 times 0 plus 0.75 times 0.32, which is 0.24. Inside the pile it falls by 0.24, and for the shop by 20/50 of that: 0.096. With a smallest fall of 0.1 the pile stops for reason 5.

**Why this example?** Inside the pile the question halves the mix, yet the shop gains too little.

### Brute force

Go over the piles one by one with a chain of `if` and `elif`. It is right, but every pile costs many slow Python steps.

### Optimal

Compute the fall for all piles with array arithmetic: each part by its share of the pile, the result by the pile's share of the shop. Then make five arrays of True and False. The first true one in the given order is the reason; `np.select` does exactly this and gives 0 where all are false.

## Writing The Solution

Read the input, call `why_stop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Writing the reasons in the order 1 to 5 over each other. Then the last true rule stays, not the first one.

**Weigh the parts by the pile, the pile by the shop, and let the first true rule speak.**
