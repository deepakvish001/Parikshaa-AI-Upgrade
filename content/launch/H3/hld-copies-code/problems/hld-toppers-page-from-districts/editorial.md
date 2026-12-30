## Problem

**Join sorted lists from many servers into pages, and count every row that crosses the network.**

```text
Input                      Output
7                          Asha:91 Dev:88
3                          moved 4
Asha:91 Binu:84 Charu:80   Ela:87 Binu:84
Dev:88 Ela:87 Farhan:60    moved 6
Gita:79                    Charu:80 Gita:79 Farhan:60
page 2                     moved 7
page 2
page 5
```

3 first rows and `Binu` are needed before `Dev` is surely second: 4 rows for a page of 2.

## Understand The Problem

- The best row of a shard not asked could be better than all you hold, so each shard must show one row.
- After a row is given out, only its own shard is unknown.
- What was moved and not shown stays with you for the next page.

> **Note:** A `None` costs no row, but the shard had to be asked to know it.

## Coming Up With The Solution

### Example 1: two pages of 1

Shard one has 9, 7, 5 and shard two has 8, 6. Page 1: both first rows move, 9 is given out, moved 2. Shard one now owes a row, but nobody has asked. Page 2: now 7 moves and loses against 8, moved 3.

**Why this example?** With a refill at once, page 1 would show 3. A reader who leaves after the first page would have paid for it.

### Brute force

Take `k` rows from every shard and sort. For 200 shards and pages of 20 that moves up to 4000 rows for the first page; the lazy way moves at most 219.

### Optimal

Keep a heap with at most one row a shard and a list of shards that owe one. Before each row is given out, collect what is owed; then pop the best and note its shard as owing. The end of a page needs no special case, since the debt simply waits. The heap entry holds the shard's place after the marks, which settles ties.

## Writing The Solution

Make one `Toppers`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log s) per row given out and the extra space is O(s).

Common mistake: Refilling right after the pop. The rows are the same, so no reader notices; only the count shows it, and on many small pages it adds up.

**In a scatter-gather the network is the price, so fetch a row at the moment it can change the answer.**
