## Problem

**How do you list every team of `k` volunteers that fits the budget?**

```text
Input     Output
3 2 50    1
tara 30   tara om
om 20
jai 40
```

There are three pairs. Only `tara om`, with total 50, is not above the budget of 50.

## Understand The Problem

- Picking `om` then `tara` is the same team as `tara` then `om`.
- A team that costs exactly the budget is allowed.

> **Note:** the order is by registration position, so do not sort by name.

## Coming Up With The Solution

### Example 1: positions against alphabet

Take `mina 2`, `asha 3`, `kabir 9` with `k = 2` and budget 11. The pairs come as `mina asha` (5), `mina kabir` (11), `asha kabir` (12). The first two are kept. Alphabetical order would have written `asha mina`, which is wrong.

**Why this example?** one team sits exactly on the budget and the names are not in alphabetical order.

### Brute force

Try all `2^n` yes-or-no choices and keep those with `k` people, then sort them by positions. With `n = 15` that is 32768 choices, fine here, but most of them have the wrong size and are wasted.

### Optimal

`combinations` builds only groups of the right size. It takes items in the order of the list and yields the groups in position order, which is the order the statement asks for. For each group add the costs, compare with `<=`, and append a tuple of the names alone. With 15 volunteers there are at most 6435 groups.

## Writing The Solution

Read the input, call `affordable_teams`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(C(n, k) * k) and the extra space is O(C(n, k) * k).

Common mistake: using `permutations`, which gives `k!` copies of every team.

**When order inside a choice does not matter, use `combinations`.**
