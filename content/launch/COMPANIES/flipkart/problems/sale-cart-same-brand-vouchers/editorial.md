## Problem

**Pay as little as possible when each of c vouchers frees the cheapest of k units of one brand.**

```text
Input   Output
6 3 2   1100
9 500
5 100
5 60
9 400
5 80
5 20
```

Only brand 5 has at least 3 units. Its best bundle is 100, 80, 60, so 60 is free and you pay 1100.

## Understand The Problem

- A bundle never mixes brands.
- The saving of a bundle is its cheapest price.
- You may leave vouchers unused.

> **Note:** The free unit is the cheapest of its bundle, so a bundle should hold units that are close in price and high.

## Coming Up With The Solution

### Example 1: two brands of socks and caps

Take k = 2 and 2 vouchers. Brand A has 90, 70, 40, 10 and brand B has 80, 75. Brand A can save 70 and then 10. Brand B can save 75. The best two savings are 75 and 70.

**Why this example?** The second voucher does better on brand A first bundle than on its second one, which shows why all savings are compared together.

### Brute force

Try every set of bundles with at most c of them. The number of sets grows exponentially, so it works only for a very small cart.

### Optimal

Inside one brand, sort prices from high to low. The first bundle takes the top k and saves the k-th price; the next saves the 2k-th, and so on. These savings only get smaller, so the c largest savings over all brands can always be chosen together.

## Writing The Solution

Read the input, call `cartTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sale-cart-same-brand-vouchers-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting the whole cart at once, which builds bundles of mixed brands.

**Group first, sort inside the group, then pick the best values across groups.**
