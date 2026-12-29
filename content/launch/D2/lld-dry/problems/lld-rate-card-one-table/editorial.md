## Problem

**Keep the slabs once and work out the fee, the table and the heaviest weight from them.**

```text
Input         Output
6             70
fee 700       55
set 750 55    1-500:40 501-750:55 751-1000:70 1001-2000:120
fee 700       750
table         -1
heaviest 60
fee 2001
```

With the slab `(750, 55)` the pairs are 500, 750, 1000 and 2000. 700 falls under 750 and costs 55, and 750 is the last slab that 60 rupees can pay.

## Understand The Problem

- A slab is two numbers. Its starting weight is not stored, because the slab before it decides that.
- Joining equal rows is a matter of printing. The pairs stay apart, so a later change can split them again.
- A heavier slab may be cheaper, so `heaviest` must look at all of them.

> **Note:** This is a single source of truth: one place is written, everything else is read from it.

## Coming Up With The Solution

### Example 1: a counter with three slabs, 100 at 30, 250 at 30 and 500 at 40

The first two have one fee, so the table is `1-250:30 251-500:40`. Drop 250. Now 200 grams fall under 500 and cost 40, and the table says `1-100:30 101-500:40`. Nobody had to repair a row.

**Why this example?** One removed pair changes a fee, a row and a starting weight at the same time.

### Brute force

Keep the rows in their own list and update them with every change. Setting and dropping both need repairs, equal neighbours need more, and the two lists differ after the first forgotten case.

### Optimal

Hold the pairs in a sorted map, or sort them when asked. `setSlab` and `dropSlab` touch only this map. The three questions read it, and `table()` builds a new list each time. The map belongs to the object, so every card has its own.

```text
   RateCard
    - slabs: upto -> fee, in order      <- the only place
    setSlab(upto, fee)      writes
    dropSlab(upto)          writes
    ------------------------------
    fee(weight)             reads
    table()                 reads, joins equal neighbours
    heaviest(money)         reads

   program 1 -----> 0..* RateCard   (each with its own slabs)
```

## Writing The Solution

Make one `RateCard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s log s) for a question about s slabs and the extra space is O(s).

Common mistake: Storing what can be worked out, such as the printed rows or the starting weights. It looks faster and has to be kept right by hand.

**Store a fact once and derive the rest.**
