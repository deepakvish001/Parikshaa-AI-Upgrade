## Problem

**Count the sets that are the common part of some group of bags.**

```text
Input   Output
3 3     4
7 3 5
```

Bags 3 and 5 share only nutrient 0, so base 1 appears. The other pairs with 7 give 3 and 5 again. So the bases are 1, 3, 5 and 7.

## Understand The Problem

- A number is a set of nutrients, and bit `j` stands for nutrient `j`.
- AND of the numbers is the common part of the sets.
- Only different results are counted.

> **Note:** The number of groups is huge, but the number of possible bases is at most `2^m`. So we test each possible base once.

## Coming Up With The Solution

### Example 1: four nutrients and three bags

Take bags 7, 11 and 13 with 4 nutrients. Test base 1: all three bags contain it, and their AND is 1, so it is a base. Test base 2: bags 7 and 11 contain it, their AND is 3, so 2 is not a base. The set 3 is a base. In total 7, 11, 13, 3, 5, 9 and 1 are bases.

**Why this example?** It shows that a set can be inside many bags and still not be a base, because all of them share one more nutrient.

### Brute force

Keep all bases made so far and AND every new bag with each of them. There can be 262144 bases and 100000 bags, so this is about 2.6 times 10^10 steps.

### Optimal

To make base `v`, you may only use bags that contain `v`. Taking more of them only removes nutrients from the AND, so the best try is all of them. Their AND always contains `v`. So `v` is a base exactly when that AND equals `v`. Start with `common[x] = x` for each bag and `-1` elsewhere. For each bit, every set without the bit takes the AND with the set that has it. After all bits, `common[v]` is the AND over all bags containing `v`. A set with no bag stays `-1` and is never counted.

## Writing The Solution

Read the input, call `countBases`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:common-part-of-fertiliser-bags-run]]

The time complexity is O(n + 2^m · m) and the extra space is O(2^m).

Common mistake: starting from the full set instead of `-1`. Then the full set is counted even without such a bag.

**Ask about every possible answer at once instead of building answers from groups.**
