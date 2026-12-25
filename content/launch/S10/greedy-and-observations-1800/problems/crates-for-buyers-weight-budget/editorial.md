## Problem

**Give crates to as many buyers as possible, where each buyer has a least weight and a highest price.**

```text
Input   Output
3 3     3
10 8
10 3
6 5
9 9
5 4
2 5
```

The strictest buyer on weight is served first with the 8 rupee crate, and the other two get the 3 and 5 rupee crates.

## Understand The Problem

- A buyer checks two things: weight and price.
- Heavier is never a problem, and cheaper is never a problem.
- The trader chooses the pairs to serve the most buyers.

> **Note:** Two limits at once are the difficulty. Sorting fixes one of them.

## Coming Up With The Solution

### Example 1: why the dearest

Take crates of weight 9 priced 2 and 8, and buyers who both need 5 kg with 9 and 3 rupees. If the first takes the cheap crate, the second gets nothing. If the first takes the 8 rupee crate, both are served.

**Why this example?** It shows that keeping cheap crates matters.

### Brute force

Try every crate or nothing for every buyer. The choices multiply buyer by buyer, so only a few buyers can be checked.

### Optimal

Take buyers from the largest need down. A crate heavy enough for the current buyer is heavy enough for every later one, so add such crates to a store once and never remove them for weight. From now on only price matters. Give the current buyer the most expensive crate he can pay: any later buyer who could use a cheaper crate is better off with it left behind, and swapping never loses a pair. If he can pay for none, skip him. A multiset, or a count tree over sorted prices, does this in `O(log n)`.

## Writing The Solution

Read the input, call `maxServed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crates-for-buyers-weight-budge-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: giving the cheapest crate, or serving the easiest buyers first.

**With two limits, sort by one so that it stops mattering, then be greedy on the other.**
