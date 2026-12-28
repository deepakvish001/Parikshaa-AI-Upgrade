## Problem

**Read one week of recommendations with five numbers that together show whether only famous films are pushed.**

```text
Input       Output
1           0.750000 0.320755 0.600000 0.500000 0.750000
5 4 2
8 3 1 0 0
0 1
0 1
0 2
0 1
0 0 3 1
```

Three hits of four look good, but the missed film had 0 views and weight 1, more than the three hits together, so the fair rate is only 0.320755.

## Understand The Problem

- `views` comes from before the week, so it does not contain the answers.
- The weight belongs to the film that was watched, not to the films shown.
- Head share counts places, coverage counts different films.

> **Note:** A viewer who watches a rare film is a small group in the plain rate. The weights give that group its voice back.

## Coming Up With The Solution

### Example 1: a tiny app

Views 9, 4, 0. Viewers watched films 0, 1, 2 and every shelf is film 0. The plain rate is 1/3. The weights are 0.1, 0.2 and 1, so the fair rate is 0.1/1.3 = 0.077. Coverage is 1/3, and film 0 with 9 of 13 views is the head, so the head share is 1.

**Why this example?** The same shelf for everyone makes the gap between plain and fair easy to see.

### Brute force

Search all shelves again for each film: 20,000 films times 100,000 places is 2 billion looks.

### Optimal

Compare the table with `watched` as a column, and ask whether any place in a row is true: that is the hit list. Index `views` by `watched` for the weights. A stable sort of the negative views gives the order; its running sum ends the head at the first place reaching half, and its first `k` films are the lazy shelf. True or false arrays over the films then turn coverage and head share into averages.

## Writing The Solution

Read the input, call `audit_shelves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + m k) and the extra space is O(n + m k).

Common mistake: Comparing twice the sum with "more than the total". When the front films hold exactly half, that takes one film too many.

**A hit rate means little until you know what the lazy popular shelf would score.**
