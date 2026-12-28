## Problem

**Choose the model size that reaches the target loss with the smallest training plus lifetime use cost.**

```text
Input                     Output
2                         4.602059991 4.602059991 9.982271233 1.000000000 0.000000000
1 100 0.5 100 0.5 2 0     4.246935270 5.213006867 10.721129186 0.328824525 0.702859526
1 100 0.5 100 0.5 2 1e6
```

With no use, the best size has A N^-α (α + β) = β (L* − E): 100/√N = 0.5, so N = 40,000 and D = 40,000 too, and the cost is 6 · 1.6e9 = 9.6e9.

## Understand The Problem

- The answer is unique: the cost has one lowest point in log N.
- `share` is 1 exactly when T = 0.
- `extra` is never below 0; it says what ignoring the use would cost.

> **Note:** The proof. Put u = ln N and r(u) = K − A e^{−αu} with K = L* − E. Then ln of the training cost is ln 6 + u + (ln B − ln r)/β. Since r' = αA e^{−αu} and r'' = −α r', the second derivative of −ln r is (−r'' r + r'²)/r² = (α r' r + r'²)/r², which is positive. So the training cost is the exp of a convex function, hence convex; 2T e^u is convex; their sum is convex and strictly so. Its slope tends to −∞ at the smallest allowed size and is at least 0 at the size where α A e^{−αu} = β r, the best size when T = 0. One root lies between.

## Coming Up With The Solution

### Example 1: equal law, growing use

Law 1 + 100/√N + 100/√D, target 2. With T = 0 the best N is 40,000. With T = 1e6 the slope at N = 40,000 is 2T > 0, so the root moves left, towards the smallest size 10,000; the model gets smaller and the training share falls.

**Why this example?** It shows that only the use term moves the answer away from the closed form.

### Brute force

Golden-section search on the cost per case, a few hundred steps each; in Python over 10,000 cases that is several million calls, slow but fine to check.

### Optimal

Bracket u between ln of the smallest size, (ln A − ln K)/α, and the T = 0 answer, then halve 200 times by the sign of the slope 6D(1 − αAN^{−α}/(βr)) + 2T, with arrays for all cases. Then compute D, the cost, the share and the cost of the T = 0 size.

## Writing The Solution

Read the input, call `cheapest_for_life`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t · 200) and the extra space is O(t).

Common mistake: Using 6N per served token. Serving only runs the forward pass, 2N.

**A model that will be used a lot should be smaller and trained longer than the compute-optimal one.**
