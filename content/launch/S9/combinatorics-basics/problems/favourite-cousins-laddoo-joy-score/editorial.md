## Problem

**Add the product of the favourites' laddoos over every way of sharing.**

```text
Input   Output
4       1
2 2 2   3
2 2 1   5
3 3 2   0
1 2 2
```

For 2 laddoos, 2 cousins and 1 favourite the ways are (0,2), (1,1) and (2,0). The favourite's numbers add to 0 + 1 + 2 = 3.

## Understand The Problem

- `n` laddoos, `k` cousins, `m` of them favourites.
- A favourite with nothing makes the whole product 0.
- With `m = 0` the answer is just the number of ways.

> **Note:** The laddoos are alike, the cousins are not.

## Coming Up With The Solution

### Example 1: three laddoos, two favourites, no other cousin

Take n = 3, k = 2, m = 2. The ways are (0,3), (1,2), (2,1), (3,0) with products 0, 2, 2, 0. The sum is 4, and C(4, 3) = 4.

**Why this example?** It checks the formula on numbers that can be listed by hand.

### Brute force

Go through every way of sharing and multiply. With a million laddoos the number of ways is beyond counting one by one.

### Optimal

The product counts something: the number of ways for every favourite to mark one of their laddoos. So the answer counts sharings with one mark per favourite. A marked favourite with `x` laddoos has a pile before the mark and a pile after it, together `x - 1`, and every such pair of piles gives exactly one mark. So there are `k + m` piles that share `n - m` laddoos. Stars and bars gives `C(n+k-1, k+m-1)`. Build factorials up to 2·10^6 once.

## Writing The Solution

Read the input, call `totalJoy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:favourite-cousins-laddoo-joy-s-run]]

The time complexity is O(N + t), N is the largest n + k and the extra space is O(N).

Common mistake: counting only the sharings with no empty favourite, which ignores the products.

**When you must add products, look for something the product counts.**
