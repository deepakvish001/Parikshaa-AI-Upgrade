## Problem

**Count the choices of first wells that leave exactly r camels without water.**

```text
Input   Output
3 3 1   5
1 1 1
3 3 2
```

With at most 1 thirsty camel all 18 choices are fine, because well 3 can never be 2 camels over. With no thirsty camel 13 choices are left. The answer is 18 − 13 = 5.

## Understand The Problem

- `a_i` is only the first well that camel `i` visits.
- Camels never go back west, so skins in the west can stay full.
- The order of the camels changes who is thirsty, not how many.

> **Note:** Well 1 is known to every camel, so at the end of the sweep all have chosen.

## Coming Up With The Solution

### Example 1: one skin each at 2 wells

2 wells with 1 skin each, 2 camels that know both, r = 0. Sweep: at well 2 at most 1 camel may start, so 0 camels (1 way) or 1 camel (2 ways). At well 1 the rest starts: 1 + 2 = 3 choices.

**Why this example?** The choice 2, 2 is the only bad one, and the condition at well 2 stops it.

### Brute force

Walking all choices means up to 100^200 of them.

### Optimal

The camels that start at well v or later can use only the skins from v on. The rest is thirsty, and the worst v gives the exact number. So "at most r" means: for every v, (starts ≥ v) ≤ (skins from v on) + r. Sweep v from m to 1. Whoever knows a later well also knows v, so if j camels have chosen, know[v] − j can still pick v, whoever they are. Choose x of them if the limit holds. Subtract the count for r − 1.

## Writing The Solution

Read the input, call `countChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:thirsty-camels-choose-a-well-run]]

The time complexity is O(m · n^2) and the extra space is O(n^2).

Common mistake: sweeping from well 1. Then you must remember which camels are left, because they know different wells.

**Sweep in the direction in which the set of candidates only grows, and a number replaces the set.**
