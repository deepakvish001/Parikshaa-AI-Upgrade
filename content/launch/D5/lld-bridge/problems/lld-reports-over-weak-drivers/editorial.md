## Problem

**Write reports once and let them run over strong and weak drivers alike.**

```text
Input                 Output
9                     diary readAll 3
driver diary none     tea:110 rice:90
top best diary 2      diary readAll 3
total week diary      diary readAll 3
sale best 1 tea 40    now:70 before:90
sale best 2 rice 90   diary readAll 3
sale best 3 tea 70    2/rice/90 3/tea/70
lines best 1 3
lines week 3 3
rows best 2 3
```

The diary has no skill, so `Report` picks the days and adds the amounts itself. The reports do not notice.

## Understand The Problem

- `days` and `sum` are separate skills, so each has its own question.
- A total without `sum` may still use `readDays`, because it goes through `rowsBetween`.
- The driver may learn, so an answer of `can` is only good for now.

> **Note:** This is a bridge whose two sides are uneven: the abstraction makes up for what the other side lacks.

## Coming Up With The Solution

### Example 1: a paper bill book that later becomes an app

The book holds day 1 for 5 and day 2 for 7. A total report over day 2 reads all rows twice and gives `now:7 before:5`. When the driver learns `sum`, the same report gives the same texts with two calls of `sumDays`.

**Why this example?** The answer stays, only the reads change.

### Brute force

Let every report call `readAll` and do the rest. That is right everywhere, but a strong driver hands over all its rows for one number, and the filter is written in each report.

### Optimal

`Report` has three steps: ask `can`, use the driver, or do it by hand. `totalBetween` is built on `rowsBetween`, so both gaps are closed once. `TotalReport` and `TopReport` hold only their own rule and never see the driver.

```text
        Report  -------- has a -------->  «interface» Driver
  record, rowsBetween, totalBetween       save, readAll, can
  lines (left open)                       readDays*, sumDays*
      ^            ^                              ^
      |            |                              |
  TotalReport   TopReport                Shelf (the program's)
                                         * only with the skill
```

## Writing The Solution

Make one `Report`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows + items log items) for a question, less when the driver helps and the extra space is O(rows).

Common mistake: Asking for the skills in the constructor, or changing the list that a driver handed over. Both work until the driver changes or somebody else reads it.

**Close a gap in one class, so that nobody above it has to know about it.**
