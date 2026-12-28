## Problem

**Keep a level, a trend and season factors for every route, update them month by month, and guess the next months.**

```text
Input            Output
1                29.1294643 93.3214286 40.5133929 8.1250000
1 4 2 3
0.50 0.50 0.50
10 30 20 60
```

After the last month the level is 43.75 and the trend 10.625. The next month is place 0, so the guess is 54.375 times 0.535714, about 29.13.

## Understand The Problem

- A factor of 1.4 means 40 percent above the level, however high the level is.
- `miss` uses only guesses made before the month was seen, so it is an honest score.
- Each route is a row and never mixes with the others.

> **Note:** The start rule matters. Other books start the level or the trend in another way and get other numbers.

## Coming Up With The Solution

### Example 1: a small jetty with a season of two

Counts 8, 12, 12, 20 with all three speeds 0.5. The start is level 10, trend (16 - 10) / 2 = 3, factors 0.8 and 1.2. Month 2 guesses 13 times 0.8 = 10.4. The new level is 0.5 times 12 / 0.8 plus 0.5 times 13 = 14. The trend becomes 0.5 times 4 plus 0.5 times 3 = 3.5.

**Why this example?** The step from 10 to 14 needs the old level, which must still be there.

### Brute force

Do one route after the other and keep every old level, trend and factor. It is right, but 2,000 routes mean 2,000 separate slow loops.

### Optimal

Months form a chain, so they need a loop. Routes do not touch each other, so one array operation serves them all. Level and trend have one entry a route; the factors are a table of routes by places, of which each month reads and replaces one column. At the end, place numbers for all steps pick the columns.

## Writing The Solution

Read the input, call `season_ahead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(routes · (n + steps)) and the extra space is O(routes · (m + steps)).

Common mistake: Writing the new level over the old one before the trend is updated. The trend then learns from a step of 0 and dies away.

**Loop over time, not over routes.**
