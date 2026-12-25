## Problem

**Count the days from l to r on which dish x is cooked.**

```text
Input    Output
3 4 4    3
1 10 1   1
5 9 3    0
4 4 2    2
2 7 2
```

With 3 dishes and a feast every 4th day, the first ten days are 1 2 3 F 1 2 3 F 1 2. The four questions can be read off this line: 3, 1, 0 and 2.

## Understand The Problem

- A feast day serves no dish and does not move the menu.
- So the menu days, taken in order, serve 1, 2, ..., m, 1, 2, ... without a break.
- The numbers reach 10^18, so a loop over days is impossible.

> **Note:** Remove the feast days from the calendar and what is left is a plain repeating list.

## Coming Up With The Solution

### Example 1: feasts removed

Take m = 2, s = 3 and days 1 to 7. Days 3 and 6 are feasts, so the menu days are 1, 2, 4, 5 and 7. They serve 1, 2, 1, 2, 1. Dish 1 is served three times and dish 2 twice.

**Why this example?** It shows that day 4 serves dish 1, not dish 2: the menu waited.

### Brute force

Go through the days one by one, keeping the dish that is due. A question with r = 10^18 would need 10^18 steps.

### Optimal

First count from day 1 to day d. There are d // s feast days, so g = d - d // s menu days. In g menu days dish x appears at places x, x + m, x + 2m, ... up to g, which is (g + m - x) // m places. The answer for l to r is the count for r minus the count for l - 1. Each question costs a few operations.

## Writing The Solution

Read the input, call `dishDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-menu-pauses-on-specials-run]]

The time complexity is O(1) per question and the extra space is O(1).

Common mistake: dividing the number of menu days inside l to r by m, which ignores where the cycle stands at day l.

**For a count on a range, count from the start twice and subtract.**
