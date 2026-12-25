## Problem

**List the dishes that appear at least `k` times, most demanded first.**

```text
Input                         Output
6 1                           dal 3
dal roti dal dal roti kheer   roti 2
                              kheer 1
```

`dal` has three tokens, `roti` two and `kheer` one. Since `k` is `1`, all three are shown, from the largest count down.

## Understand The Problem

- A token is one serving of one dish, so the same name repeats many times.
- The board is ordered by count first; the name matters only between equal counts.
- A dish with exactly `k` tokens belongs on the board.

> **Note:** the map that a stream builds here promises no useful order, so the order must come from your sort.

## Coming Up With The Solution

### Example 1: a tie at the top

Take `tea bun tea bun jam` with `k` = `2`. Grouping gives `tea` 2, `bun` 2 and `jam` 1. The filter drops `jam`. The other two have equal counts, so names decide: `bun` comes before `tea`.

**Why this example?** both the filter and the tie rule act in it.

### Brute force

Take each different dish and count it by walking all tokens again. With 60000 different names that is billions of comparisons.

### Optimal

`Collectors.groupingBy` puts equal names together, and the downstream collector `Collectors.counting()` keeps only the size of each group, as a `Long`. So one pass gives the whole table. Then stream `entrySet()`, filter by `k`, sort with a comparator that looks at the count going down and then at the key, and turn each entry into a line. If the list is empty, return `none`.

## Writing The Solution

Read the input, call `dishBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + d log d) and the extra space is O(d).

Common mistake: calling `reversed()` on the whole comparator, which also turns the names backwards.

**Group and count in one collector, then decide the order yourself.**
