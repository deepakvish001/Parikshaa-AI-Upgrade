## Problem

**Find the k-th cheapest price over m sorted racks with at most 2500 reads.**

```text
Input           Output
3 7             35
4 10 20 30 40
3 15 25 35
3 5 50 60
```

The ten prices in order are 5, 10, 15, 20, 25, 30, 35, 40, 50, 60, so the 7th is 35.

## Understand The Problem

- Each rack is sorted, so a tag tells something about all saris before it.
- `ask` calls are counted, repeats too.
- `k` can be far larger than the limit.

> **Note:** Binary searching the price over all racks needs tens of thousands of reads, and one-by-one merging needs `k`.

## Coming Up With The Solution

### Example 1: three short racks

Racks 2 9 9, 4 6 7 and 1 8 8 with k = 4. Three racks give step 1. The heads are 2, 4, 1: drop the 1, k = 3. Heads 2, 4, 8: drop the 2, k = 2. Heads 9, 4, 8: drop the 4, k = 1. Heads 9, 6, 8: the smallest is 6, and it is the answer.

**Why this example?** It shows that after a drop only one new tag has to be read.

### Brute force

Read all prices, sort them and take the k-th. That needs up to 60000 reads.

### Optimal

Let a racks still have saris and s be a power of two not above k/a. Read the s-th remaining tag of each (or the last, on a short rack). Take the rack with the smallest of these. Any sari cheaper than that tag on another rack is among its first s − 1, so the whole block has rank at most a·s ≤ k. Drop it and reduce k. Only that rack needs a new read. s only shrinks, at most about 16 times, and each size costs at most about 2m reads.

## Writing The Solution

Read the input, call `findPrice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sari-racks-kth-cheapest-few-ta-run]]

The time complexity is O(m^2 log(k/m)) work, O(m log(k/m)) reads and the extra space is O(m).

Common mistake: using a step of k/2 as in the two-rack puzzle. With many racks the blocks then overshoot the k-th sari.

**Cut what is surely below the answer in big blocks, and keep reads you can use again.**
