## Problem

**Make all non-empty trays hold different numbers while losing the least value.**

```text
Input   Output
3       8
3 3 3
2 5 4
```

The numbers 3, 2 and 1 go to the trays with price 5, 4 and 2. The last two lose 1 and 2 pieces, worth 4 and 4, for a total of 8.

## Understand The Problem

- A tray may be cut down to any smaller number, including 0.
- Only non-empty trays must differ.
- Lost value is pieces removed times that tray's price.

> **Note:** The counts are huge, so you cannot walk every number; jump when nobody is waiting.

## Coming Up With The Solution

### Example 1: a dear tray below two cheap ones

Take counts 6, 6, 5 with prices 2, 1, 9. Number 6 can go to the first two trays, so the price 2 tray keeps 6. Number 5 can now go to the second or third tray: the price 9 tray keeps 5. Number 4 goes to the price 1 tray, which loses 2 pieces. The loss is 2.

**Why this example?** It shows that the tray with more pieces does not always deserve the higher number.

### Brute force

Try every final count for every tray. That grows like a huge power and works only for tiny cases.

### Optimal

Think of each number as one seat. A tray can use seats up to its count. Walk the seats from high to low and keep in a max-heap, by price, every tray whose count is at least the seat. Give the seat to the dearest one. Swapping it with any other choice can never lose less, because a dearer tray gains more from a higher number. When the heap is empty, jump to the next count.

## Writing The Solution

Read the input, call `leastLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweet-trays-all-different-coun-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: handling the trays from most pieces to fewest and ignoring the price.

**Give each value, from the top, to whoever is eligible and loses most without it.**
