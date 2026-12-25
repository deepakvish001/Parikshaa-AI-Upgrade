## Problem

**For each party, find the probability that the others bring between T − w and T − 1 seats, modulo 998244353.**

```text
Input   Output
4 3     249561089 748683265 748683265 748683265
2 50
1 50
1 50
1 0
```

With T = 3, the party with 2 seats decides with chance 3/4, the two coin parties with chance 1/4 each, and the party that never says yes still has a value for the case where its vote would matter.

## Understand The Problem

- `c[i]` is a percent, so the chance is `c[i] · 100⁻¹`.
- The party's own chance does not change its value.
- The seats add up to at most 4000, so a table over seat totals is small.

> **Note:** A party decides only through the other parties' total.

## Coming Up With The Solution

### Example 1: two parties and one of them sure

Take T = 4, a party with 3 seats that always says yes, and a party with 1 seat that says yes half the time. The first decides when the other says yes, so 1/2. The second decides always, because the first brings 3.

**Why this example?** A sure party is the case where the usual division breaks.

### Brute force

For each party, build the table again from the others. With 1000 parties and 4000 seats that is billions of updates.

### Optimal

Keep parties with c = 100 out of the table, and count their seats as fixed. Build the table of seat totals for all the others. To remove party i, note that table[s] = (1 − p) · rest[s] + p · rest[s − w], so rest[s] can be found from low s to high by dividing by 1 − p, which is not zero. Sum rest over the needed window. A sure party is not in the table, so read its window from the table directly.

## Writing The Solution

Read the input, call `decideChances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-party-decides-the-motion-run]]

The time complexity is O(n · S), S is the total number of seats and the extra space is O(S).

Common mistake: forgetting that a party with c = 100 makes 1 − p zero.

**A knapsack of independent choices can be undone one item at a time.**
