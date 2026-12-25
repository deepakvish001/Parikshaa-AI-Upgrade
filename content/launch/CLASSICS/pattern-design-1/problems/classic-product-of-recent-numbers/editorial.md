## Problem

**Answer the product of the last k points, while new points keep coming.**

```text
Input   Output
7       12
+ 3     5
+ 4     0
? 2
+ 0
+ 5
? 1
? 3
```

The first question sees 3 and 4, giving 12. The miss comes next, then 5. The last throw alone gives 5, and any longer question that touches the miss gives 0.

## Understand The Problem

- `+ x` adds one throw and prints nothing.
- `? k` looks only at the `k` newest throws.
- A `0` among those `k` makes the answer `0`.

> **Note:** The limit on the products means that a running product since the last miss always fits.

## Coming Up With The Solution

### Example 1: a miss in the middle

Add 2, 5, 3. The running products are 1, 2, 10, 30, and the last 2 throws give 30 / 2 = 15. Now add 0: the list is just 1 again. Add 4: the list is 1, 4. Asking for 1 gives 4, and asking for 2 gives 0.

**Why this example?** It shows both cases: a question that stays after the miss, and one that crosses it.

### Brute force

Store all throws and multiply the last k each time. With 100000 lines and large k this is billions of multiplications.

### Optimal

The product of the last k is the running product now divided by the running product k throws ago. A zero would break the division, but any question that reaches a zero has answer 0 anyway. So on a zero, clear the list and start from 1. Then the list is as long as the run since the last miss, plus one. If k is not smaller than the list length, print 0.

## Writing The Solution

Read the input, call `lastProduct`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-product-of-recent-numb-run]]

The time complexity is O(1) per line, O(q) in all and the extra space is O(q).

Common mistake: keeping the zero inside the running products. Every later product becomes 0, and you then divide by 0.

**When one value can ruin all later prefixes, start the prefixes again after it.**
