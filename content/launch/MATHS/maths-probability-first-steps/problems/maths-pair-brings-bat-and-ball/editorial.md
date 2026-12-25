## Problem

**Find the probability that two random different students together have a bat and a ball.**

```text
Input   Output
4       2 3
1100
1010
```

There are 6 pairs. A pair fails when both lack a bat (students 3 and 4) or both lack a ball (students 2 and 4). That is 2 failing pairs, so 4 of 6 work, which is 2/3.

## Understand The Problem

- The two students are different, and the order does not matter: there are `n(n-1)/2` pairs.
- The bat and the ball may come from the same student or from two students.
- A student may own nothing.

> **Note:** C(k,2) = k(k−1)/2 is the number of pairs you can make from k students.

## Coming Up With The Solution

### Example 1: five students

Let 3 students lack a bat, 2 lack a ball and 1 has nothing, with n = 5. No-bat pairs: 3. No-ball pairs: 1. Pairs in both: 0. So 4 pairs fail out of 10, and the probability is 6/10, which is 3/5.

**Why this example?** Here the two failing groups share no pair, but with two students who have nothing they would.

### Brute force

Try every pair and check it. With 100000 students that is about 5 billion pairs, too slow.

### Optimal

Count the opposite. A game can not start exactly when nobody of the two has a bat, **or** nobody of the two has a ball. The first kind has C(x,2) pairs, where x students lack a bat. The second has C(y,2). A pair of both kinds is two students with nothing, C(z,2), and it was counted twice, so subtract it once. Then good = C(n,2) − C(x,2) − C(y,2) + C(z,2). Divide by C(n,2) and reduce. C(n,2) is near 5·10^9, so use 64 bits.

## Writing The Solution

Read the input, call `playChance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-pair-brings-bat-and-ball-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting to add back the pairs that fail for both reasons.

**When "and" is hard to count, count "not this or not that" and subtract from all.**
