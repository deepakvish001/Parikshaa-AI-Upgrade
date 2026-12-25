## Problem

**For each question, find the chance of exactly `j` gift coupons with putting back and with keeping.**

```text
Input     Output
2         838525257 798595483
5 2 2 1   1 1
4 4 2 2
```

Put back: the two draws are independent, so 2·(2/5)·(3/5) = 12/25. Keep: 6 of the 10 pairs have one gift, so 3/5.

## Understand The Problem

- Put back: every draw sees the same box.
- Keep: a drawn coupon is gone, so later chances change.
- The values are printed modulo 998244353.

> **Note:** With put back, `j` may be larger than `g`, because the same gift coupon can come again.

## Coming Up With The Solution

### Example 1: three draws from a box of four

Box of 4 with 2 gifts, 3 draws, exactly 2 gifts. Put back: 3 orders, each (1/2)^3, total 3/8. Keep: C(2,2)·C(2,1) = 2 good sets out of C(4,3) = 4, total 1/2.

**Why this example?** The two rules give different answers for the same question, so they cannot be mixed up.

### Brute force

Follow every sequence of gift and not gift draws with its chance. It is correct, but there are 2^k sequences.

### Optimal

Put back draws are independent, so one order with `j` gifts has chance `g^j (n−g)^(k−j) / n^k`, and there are `C(k,j)` orders. Without putting back, all `C(n,k)` sets are equally likely, and `C(g,j)·C(n−g,k−j)` of them are good. Build factorials and inverse factorials once up to 200000 and use Fermat powers for the inverses.

## Writing The Solution

Read the input, call `couponChances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-lucky-coupons-two-ways-run]]

The time complexity is O(N + q · log N), N = 2·10^5 and the extra space is O(N).

Common mistake: forgetting that `C(n−g, k−j)` is 0 when there are not enough non gift coupons.

**Putting back gives independent draws; keeping gives a random set.**
