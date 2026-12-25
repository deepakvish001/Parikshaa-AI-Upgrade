## Problem

**Choose exactly `k` packets to get the largest score, where each vegetable's bonus counts once.**

```text
Input   Output
4 3 2   22
2 1 9
1 10
1 8
2 7
3 1
```

The best packet of each vegetable gets the bonus, giving 12, 8, 8 and 10 for the four packets. The two largest are 12 and 10.

## Understand The Problem

- `bonus[t]` is added once if any packet of vegetable `t` is in the box.
- The box must have exactly `k` packets.
- Values and bonuses are never negative.

> **Note:** A packet with a small value can be worth taking because of its bonus.

## Coming Up With The Solution

### Example 1: a bonus that changes the choice

Take `k = 2`, bonuses 0 and 10, packets (1, 6), (1, 5), (2, 1). Adjusted values are 6, 5 and 11. The best two are 11 and 6, so the score is 17. Taking the two most valuable packets gives only 11.

**Why this example?** It shows that choosing by value alone and adding bonuses later is wrong.

### Brute force

Try every set of `k` packets and score it. With 50000 packets the number of sets is far beyond any computer.

### Optimal

Look at one vegetable. If the box has any of its packets, it may as well have the most valuable one: swapping it in keeps the bonus and does not lower the value. So the packets taken from a vegetable are its best ones in order, and the bonus comes exactly when the first of them comes. Add the bonus to that packet. It is still the first of its vegetable, so the order inside the vegetable does not change. Now every packet has one fixed number, and the top `k` numbers are the answer.

## Writing The Solution

Read the input, call `bestBox`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sabzi-box-first-of-kind-bonus-run]]

The time complexity is O(n log n) and the extra space is O(n + m).

Common mistake: giving the bonus to every packet of a vegetable, which counts it many times.

**A one-time bonus of a group can be glued to the best item of that group.**
