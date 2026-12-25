## Problem

**How do you turn buses, trips and tickets into one list of readable numbers?**

```text
Input       Output
2           4 47
2           11 12 13 11
2 11 0
1 12
1
3 13 0 11
```

Reading bus by bus and trip by trip gives 11, 0, 12, 13, 0, 11. Without the zeros four numbers remain, and their sum is 47.

## Understand The Problem

- Three layers: depot, bus, trip.
- Only `0` is dropped; repeats stay.
- Empty buses and trips add nothing.

> **Note:** the lists inside `depot` are the same objects the program holds, so changing one changes the input.

## Coming Up With The Solution

### Example 1: a bus with an empty trip

Take one bus with the trips `[8, 0]`, `[]` and `[9]`. The first trip gives 8 and skips 0. The empty trip gives nothing, because its inner loop runs zero times. The third gives 9. The result is `[8, 9]`.

**Why this example?** it shows that an empty list needs no special case.

### Brute force

Three nested loops with `append`. It touches each number once and is fast; the comprehension is the same three loops written in one line.

### Optimal

Write one `for` for each layer, from the outside to the inside: `for bus in depot`, then `for trip in bus`, then `for ticket in trip`. The filter goes at the end, and `ticket` stands in front. Each number is appended once to a new list, so the time is proportional to the number of trips and tickets.

## Writing The Solution

Read the input, call `all_tickets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total) and the extra space is O(total).

Common mistake: joining with `sum(rows, [])`. Every step builds a new list and copies all earlier numbers, so with 100000 trips it does billions of copies.

**Flatten with one `for` a layer, and never by adding lists again and again.**
