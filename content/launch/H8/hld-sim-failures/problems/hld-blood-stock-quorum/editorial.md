## Problem

**Place the copies and choose both quorums so that the ledger is fresh, alive in every listed failure, not overloaded, quick to write and within the budget.**

```text
Input
2
{"price": {"a": 30, "b": 20, "c": 25, "d": 40, "e": 45, "f": 60}, "ms": {"a": 3, "b": 8, "c": 9, "d": 15, "e": 20, "f": 30}, "failures": [["a"], ["b"], ["c"], ["d"], ["e"]], "reads": 900, "writes": 100, "copy_rps": 500, "limit_ms": 15, "budget": 165}
{"price": {"a": 30, "b": 20, "c": 25, "d": 40, "e": 45, "f": 60}, "ms": {"a": 3, "b": 8, "c": 9, "d": 15, "e": 20, "f": 30}, "failures": [["a"], ["b"], ["c"], ["d", "e"]], "reads": 900, "writes": 100, "copy_rps": 500, "limit_ms": 15, "budget": 165}

Output
{"a": 1, "b": 1, "c": 1, "d": 1, "e": 1, "f": 0, "write": 4, "read": 2}
fresh:ok live:ok load:ok write_ms:ok cost:ok
null
no design
```

Five copies in five sites with a write quorum of 4 and a read quorum of 2. Any single site may go: 4 copies are left, enough for both.

## Understand The Problem

- A failure takes all copies of its sites, so a second copy in a site helps the load more than it helps to survive.
- Writes go to every copy. More copies do not make them lighter.
- A larger write quorum waits for a slower copy.

> **Note:** Three copies would survive as well, but each would get 700 requests a second instead of 460.

## Coming Up With The Solution

### Example 1: a majority or not

Take 5 copies, 1000 reads and 50 writes a second. With quorums 3 and 3 a copy gets 600 + 50 = 650. With write 4 and read 2 it gets 400 + 50 = 450. Both are fresh, since 3 + 3 and 4 + 2 are above 5.

**Why this example?** The same copies carry much more when the reads touch fewer of them. The write pays by waiting for the 4th copy.

### Brute force

Every spread with every pair of quorums: 729 spreads and up to 144 pairs, each simulated.

### Optimal

Go through the 729 spreads and skip those that cost too much. The worst entry of the list tells how many copies survive, and neither quorum may be larger. Start the write quorum at a majority and count up to the survivors. The read quorum is then copies + 1 - write, since a larger one only adds load. The cheapest spread with a fitting pair wins.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(729 · copies) per case and the extra space is O(1).

Common mistake: Treating a list of failures as a number of sites. Two sites on the same power line go down together, and then three copies with a majority of two are dead.

**The worst failure limits both quorums, and between them you trade load against waiting.**
