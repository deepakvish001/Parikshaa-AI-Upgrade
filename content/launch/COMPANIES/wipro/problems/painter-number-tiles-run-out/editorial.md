## Problem

**Find the last house that gets all its digits from the stock of tiles.**

```text
Input   Output
8 12    14
```

Houses 8 and 9 cost 1 tile each, so 2 tiles are used. Then each house costs 2 tiles. The 10 tiles left cover houses 10 to 14.

## Understand The Problem

- `first` is where the painter starts, not always house 1.
- One tile is one digit.
- A half numbered house does not count. Spare tiles are simply left over.

> **Note:** Both values are far beyond 32 bits, and the run can have trillions of houses.

## Coming Up With The Solution

### Example 1: crossing into three digits

Take `first = 97` and 14 tiles. Houses 97, 98 and 99 cost 6 tiles, and 8 are left. Each next house costs 3, so 2 more fit: 100 and 101. 2 tiles stay unused. The answer is 101.

**Why this example?** The cost of a house changes in the middle of the run, and some tiles are left at the end.

### Brute force

Visit every house, count its digits and pay. With `10^15` tiles that is tens of trillions of houses, far too slow.

### Optimal

Houses with the same number of digits `d` form a range that ends at `10^d - 1`. In that range, the number of houses you can finish is the smaller of the houses left there and `tiles // d`. Pay for them in one multiplication. If the range was finished, move to `d + 1`. Otherwise stop. There are only about 15 ranges.

## Writing The Solution

Read the input, call `lastPainted`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:painter-number-tiles-run-out-run]]

The time complexity is O(number of digits), about 15 steps and the extra space is O(1).

Common mistake: answering `first - 1` when nothing was finished. The statement asks for `0` then.

**When neighbours cost the same, pay for the whole group at once.**
