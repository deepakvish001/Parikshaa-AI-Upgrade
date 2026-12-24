## Problem

**Reach ghat n with rides of 1 to k ghats, an even number of them, paying the least fees.**

```text
Input     Output
4 3       6
5 2 9 4
```

The stops 2 and 4 cost 2 + 4 = 6 in two rides. A single ride can cover at most 3 ghats, so it could not reach ghat 4.

## Understand The Problem

- `fee[i]` is paid when a ride ends at ghat `i`.
- The count of rides, not of ghats, must be even.
- If that is impossible, print `-1`.

> **Note:** The cheapest route overall may use an odd number of rides, so it cannot just be patched at the end.

## Coming Up With The Solution

### Example 1: a cheap single ride that is not allowed

Take k = 3 and fees 6, 4, 1. One ride to ghat 3 costs 1 but is odd. Two rides may stop at ghat 1 or 2 first: 6 + 1 = 7 or 4 + 1 = 5. The answer is 5.

**Why this example?** The cheapest route has one ride, so the parity rule changes the answer.

### Brute force

Try every ride length from every ghat and check the count at the end. The routes grow about as k^n, far too many.

### Optimal

The rule depends only on parity, so add it to the state. A ride flips the parity: `even[i]` is `fee[i]` plus the smallest `odd[j]` for the last `k` ghats, and `odd[i]` uses `even[j]`. Only ghat 0 starts even, with cost 0. The answer is `even[n]`, or `-1` if it stayed impossible.

## Writing The Solution

Read the input, call `cheapestBoat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ghat-boat-even-rides-run]]

The time complexity is O(n · k) and the extra space is O(n).

Common mistake: finding the cheapest route first and then fixing its parity.

**A rule about the count of steps becomes a part of the state.**
