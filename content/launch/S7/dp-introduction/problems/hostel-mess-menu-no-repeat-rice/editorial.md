## Problem

**Count the n-day menus of three dishes in which rice never comes on two days in a row.**

```text
Input   Output
5       164
```

For 5 days the two counts end at 44 and 120, so there are 164 menus.

## Understand The Problem

- Every day has exactly one dish.
- Only the pair rice then rice is forbidden.
- Roti and poha are two different choices.

> **Note:** The length of the menu alone is not enough to decide the next dish. You also need to know whether yesterday was rice. This extra fact is the state.

## Coming Up With The Solution

### Example 1: three days

Day 1 has 1 menu ending in rice and 2 others. Day 2 has 2 in rice and 2 · 3 = 6 others. Day 3 has 6 in rice and 2 · 8 = 16 others, so 22 menus.

**Why this example?** The walk shows that the two groups feed each other.

### Brute force

Write out every menu and count. There are close to 3 to the power n of them, so this works only for very small n.

### Optimal

Split the menus of each length by their last dish. A menu ending in rice comes from a shorter menu that does not end in rice. A menu ending in roti or poha comes from any shorter menu, with 2 choices. Fill both counts day by day and add them at the end.

## Writing The Solution

Read the input, call `menuPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-mess-menu-no-repeat-ric-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting roti and poha as one choice.

**If the next step depends on the past, put that fact into the state.**
