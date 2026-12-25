## Problem

**How do you group a stream of orders into trays when it can be read only once and may never end?**

```text
Input     Output
5 0 4 4   2 5 2
2 3 4 0   1 4 4
          2 5 6
          1 4 8
          trays 4
```

The first tray is full after two orders, so it leaves before the third is read. The 4 waits for the bell, and then the register repeats.

## Understand The Problem

- The third number of a line shows how far the source was read, so reading ahead is visible.
- A bell is read like any order, but never sits on a tray.

> **Note:** one order can send a tray and then, being as big as `cap`, send a second one.

## Coming Up With The Solution

### Example 1: two trays from one order

Take `cap = 6` and orders 2, 6. The 2 goes on the tray. The 6 does not fit, so `(1, 2)` leaves. When the caller asks again, the 6 is added, the tray is exactly full, and `(1, 6)` leaves at once, with still only two orders read.

**Why this example?** it shows that the order which did not fit must be kept, and the full check must follow.

### Brute force

Put enough rounds of the register in view by position and keep the open tray as a list, adding it up at each step. It is correct for small inputs, but adding a huge tray again for every order is quadratic.

### Optimal

One `for` loop over `orders`. Keep the count and the plates of the open tray. A bell sends it; a misfit sends it first; then add the order; if the tray is exactly full send it. After the loop send the rest. Every `yield` pauses the loop, so nothing is read before it is needed.

## Writing The Solution

Read the input, call `trays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(orders read) and the extra space is O(1).

Common mistake: taking the orders with `takewhile`, which reads the first order that fails and then throws it away for good.

**A one-pass stream gives each value once, so decide what to do with it while you hold it.**
