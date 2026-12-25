## Problem

**Find the smallest possible minute of the last arrival, with at most one free walk.**

```text
Input   Output
3       9
3 2
2 9
4 4
```

In the order (2, 9), (4, 4), (3, 2) the arrivals are 11, 10 and 11. If the first passenger rides and moves to the end, the others arrive at 8 and 9, and the desk closes at minute 9.

## Understand The Problem

- The desk is busy for `a_1 + ... + a_n` minutes whatever the order, so no answer is smaller than that.
- A passenger arrives at the minute he leaves the desk plus his walk.
- The cart makes one walk zero.

> **Note:** Using the cart never hurts, so we can always give it to somebody.

## Coming Up With The Solution

### Example 1: the slow passenger should ride

Take (1, 10), (9, 9), (1, 1). Sorted by walk the arrivals are 11, 19 and 12. Give the cart to (9, 9): the others arrive at 11 and 3, and (9, 9) finishes the desk at minute 11. So the answer is 11. Giving it to (1, 10) still leaves 18.

**Why this example?** The longest walk belongs to (1, 10), but carting (9, 9) is far better.

### Brute force

Try every order and every rider. That is factorial time and only works for about 8 passengers.

### Optimal

Without the cart, swapping neighbours shows that the longer walk should go first. The rider has walk 0, so he belongs at the end, and the others stay sorted. Compute the arrivals of the sorted queue. Removing the passenger at place `j` keeps the earlier arrivals and lowers every later one by `a_j`. A prefix maximum and a suffix maximum give each choice in constant time. The rider himself arrives at the total desk time.

## Writing The Solution

Read the input, call `lastArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-golf-cart-check-in-desk-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: giving the cart to the longest walk, or to whoever arrives last.

**Sort first, then ask what removing one item does to the items on each side.**
