## Problem

**Put the day's items in the order of their quantities, as a baker would.**

```text
Input
1
{"top": 3, "rows": [{"item": "pav", "qty": "85"}, {"item": "khari", "qty": "40"}, {"item": "pav", "qty": " 10"}, {"item": "bun", "qty": "62"}, {"item": "rusk", "qty": "17"}]}

Output
[["pav", "95"], ["bun", "62"], ["khari", "40"]]
```

The totals 95, 62, 40 and 17 all have two digits, so the order of the texts and the order of the numbers are the same. That is why small days look right.

## Understand The Problem

- One item may come from several tills, so the totals are known only after all rows.
- Equal totals are ordered by name.
- A total below zero stays in the list and stands after zero.

> **Note:** The same thing happens in sheets and databases where a number is kept in a text column.

## Coming Up With The Solution

### Example 1: a Sunday with three items

The totals are bun 9, pav 1,100 and rusk 85. As texts, "9" is above "85", and "85" above "1,100", so the message begins with bun. As numbers the order is pav, rusk, bun.

**Why this example?** It is the smallest day on which the order turns round completely.

### Brute force

Look through all the items for the best one, take it out, and begin again until the list is long enough. With few items this is fine; with many it reads the same totals again and again.

### Optimal

Add up whole numbers in a dict. Sort the names by the negative total and then by the name: one key gives both rules. Cut the list at `top`, and only now turn each total into text.

## Writing The Solution

Read the input, call `best_sellers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + m log m) per case and the extra space is O(m).

Common mistake: Sorting by the length of the text first. It repairs 98 against 1,240, and then a return of six pieces, written with a minus sign, stands above five sold ones.

**Order the numbers first and dress them for the reader last.**
