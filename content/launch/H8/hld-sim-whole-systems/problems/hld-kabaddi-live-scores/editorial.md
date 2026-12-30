## Problem

**Choose poll or push, the seconds, the edges and the origins so that all phones see the last raid in time, within the budget.**

```text
Input
2
{"viewers": 500000, "joiners": 300000, "late_s": 10, "burst": 2, "answers": 600, "edge_ops": 20000, "edge_conns": 100000, "origin_ops": 2000, "edge_price": 20, "origin_price": 30, "budget": 225}
{"viewers": 500000, "joiners": 300000, "late_s": 10, "burst": 2, "answers": 600, "edge_ops": 20000, "edge_conns": 100000, "origin_ops": 2000, "edge_price": 20, "origin_price": 30, "budget": 215}

Output
{"push": 0, "every": 7, "keep": 3, "edges": 8, "origins": 2}
edge:ok origin:ok fresh:ok cost:ok
null
no design
```

scores may be 10 s old, so a slow poll does, and 3 of these seconds given to the edge save an origin.

## Understand The Problem

- Phones load the edges, edges load the origins. More edges mean more work behind them.
- In a poll the age of a score has two parts, `every` and `keep`, and each saves another kind of server.
- In a push the number of updates counts, in a poll it does not.

> **Note:** The judge does not compare your design with ours. It plays the same raid on yours.

## Coming Up With The Solution

### Example 1: the same crowd, two answers

Say 100000 phones may see a score 5 s late. A push of 1 update is 100000 operations in 5 s, or 20000 a second. A poll every 4 s makes 25000 a second, so the push is lighter. If the raid makes 3 updates, the push needs 60000 a second and the poll still 25000.

**Why this example?** Neither way is better in general. The age allowed and the number of updates decide.

### Brute force

The ranges hold 2 × 60 × 61 × 500 × 49 designs, over 179 million.

### Optimal

Price the best push and the best poll. For a push the burst and the connections each ask for a number of edges; take the larger. For a poll go through every value of `every` and give all seconds left to `keep`, since a longer `keep` never hurts anything else. Then take the fewest edges, because an extra one costs money and also asks the origins for more. Their number gives the origins, plus one to spare.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(late_s) and the extra space is O(1).

Common mistake: Giving all the seconds to the phones, so that the edge keeps nothing. Each poll then goes through to the origins, just when the crowd is largest.

**Split the seconds you are allowed between the phone and the edge, and ask first how many updates a raid really makes.**
