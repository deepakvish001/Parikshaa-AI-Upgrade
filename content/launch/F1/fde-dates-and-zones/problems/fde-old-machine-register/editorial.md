## Problem

**Give two digit years their century back, with the help of what is known about each column.**

```text
Input
1
{"today": "2026-12-29", "machines": [{"id": "TC-01", "bought": "14/08/98", "insured_until": "31/03/27"}, {"id": "TC-02", "bought": "05/01/2019", "insured_until": "04/01/24"}, {"id": "MC-03", "bought": "20/11/26", "insured_until": null}]}

Output
[{"bought": "1998-08-14", "id": "TC-01", "insured": true, "insured_until": "2027-03-31"}, {"bought": "2019-01-05", "id": "TC-02", "insured": false, "insured_until": "2024-01-04"}, {"bought": "2026-11-20", "id": "MC-03", "insured": false, "insured_until": null}]
```

`98` cannot be 2098 for a purchase, and `27` after 1998 is 2027.

## Understand The Problem

- The two columns have two different rules, because one lies in the past and the other follows the first.
- The whole date is compared, with its month and day.
- A year with four digits needs no rule.

> **Note:** Print the oldest and the newest date of every column and show them to the clerk. A crane from 1926 is worth one question.

## Coming Up With The Solution

### Example 1: a family's box of old papers

Today is 1 March 2030. `15/02/31` as a purchase: 2031 is after today, so it is 1931. Its insurance `14/02/32`: in the century of 1931 it is 1932, not before the purchase, so it stays.

**Why this example?** Both rules are used, and they give two dates one year apart.

### Brute force

Try the years one after another from the limiting date until the last two digits fit. It is up to a hundred tries for each date, and still easy to believe.

### Optimal

Take the century of the limiting date and put the two digits behind it. If the date falls on the wrong side, move it by a hundred years. One comparison for each date is enough, and texts as `YYYY-MM-DD` can be compared directly.

## Writing The Solution

Read the input, call `read_register`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Trusting the date library. It has a fixed year where the century changes, and it knows nothing of your customer's cranes.

**The century comes from a fact about the column, not from a constant.**
