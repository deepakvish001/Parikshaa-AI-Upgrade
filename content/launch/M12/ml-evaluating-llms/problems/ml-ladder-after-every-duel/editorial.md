## Problem

**Find out why the ladder leaks points and make every duel a fair exchange.**

```text
Input           Output
1               1020.000000 981.150023 998.849977
3 2 1000 40 0
0 1 1
1 2 0
```

The first duel is between equals, so 40 · 0.5 = 20 points change hands. The tie then pulls 981.15 and 998.85 a little closer together.

## Understand The Problem

- $E_a$ and $E_b$ add up to 1, and so do $S_a$ and $S_b$.
- So the two changes add up to 0 in every duel.
- `seat` moves the expected part, never a rating.

> **Note:** A sum that must not change is a cheap test for such programs. Print it after each duel, and the first duel that breaks it shows you the fault.

## Coming Up With The Solution

### Example 1: one win between equals

Both at 1000, step 100, no bonus. The first wins and goes to 1050. The broken program now expects 0.429 from the second, not 0.5, and moves it to 957.1. The sum is 2007.1. Right is 950.

**Why this example?** The leak is only 7 points here, so nobody sees it in one duel, but it is there in every one.

### Brute force

Copy the whole ladder for every duel and read only from the old copy. That is right, but it costs `n` steps a duel.

### Optimal

Keep the two old ratings in names of their own, work out one change and use it twice with opposite signs. A tie gives 0.5. Array tricks do not help: each duel needs what the one before it left, so a plain loop over the rows is the right tool.

## Writing The Solution

Read the input, call `ladder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + n) and the extra space is O(n).

Common mistake: Repairing only one fault. With wins only the tie rule looks fine, and with small steps the order fault looks like rounding.

**Read both old values first, then write both new ones.**
