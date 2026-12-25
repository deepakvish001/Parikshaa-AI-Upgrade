## Problem

**How do you give two counters their own `serve` and `total` without inventing long names?**

```text
Input   Output
3       160
N 5     75
S 2     45
L 1     205 75
```

The north order has 5 plates and pays for 4, which is 160. The south order pays 60 and the tray 15. The late plate costs 45, so north has collected 205 and south 75.

## Understand The Problem

- The letter only decides which namespace the program calls.
- The late window has its own price but no money box of its own.
- An order of 0 plates is free at every counter.

> **Note:** the tray is charged once per order, not once per plate.

## Coming Up With The Solution

### Example 1: two windows, one box

Take `north::serve(8)` and then `north::night::serve(2)`. Eight plates hold two fourth plates, so six are paid: 240, and `north::total` becomes 240. The late window bills 2 times 45, which is 90. It has no `total` inside `night`, so C++ looks one namespace further out, finds `north::total` and makes it 330.

**Why this example?** the second call changed a variable that was written outside its own namespace.

### Brute force

You could name the functions `northServe`, `southServe` and `lateServe`, with `northTotal` and `southTotal`. It runs just as fast, one step per order, but in a big program two people soon choose the same name.

### Optimal

A namespace is a box for names. Write `total` and `serve` in `north` and again in `south`; they never clash, and the caller says which one with `::`. A namespace written inside `north` can use the names of `north` directly. Each order takes a fixed number of steps, so the whole run is O(q).

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: declaring a second `total` inside `night`. It hides `north::total`, the program still compiles, and the late money is missing at the end.

**A namespace gives a name an address, and an inner namespace looks outward when it lacks the name.**
