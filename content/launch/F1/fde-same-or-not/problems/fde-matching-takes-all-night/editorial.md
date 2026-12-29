## Problem

**Find the pairs worth a slow comparison without looking at all pairs.**

```text
Input
1
{"cap": 3, "records": [{"id": 1, "name": "asha rao", "phone": "9820012345", "born": 1974, "person": 1}, {"id": 2, "name": "usha rao", "phone": "9111112345", "born": 1951, "person": 2}, {"id": 3, "name": "ashaa rao", "phone": "9000000001", "born": 1974, "person": 1}, {"id": 4, "name": "ravi kale", "phone": "9000000002", "born": 1974, "person": 3}]}

Output
{"asked": 2, "pairs": [[1, 3]]}
```

Six pairs are possible. Only two share a block, and one of them is the same person.

## Understand The Problem

- Two kinds of blocks forgive two kinds of mistakes: a new phone, or a name typed differently.
- A missing value makes no block.
- A skipped block takes nothing away from the other blocks.

> **Note:** Blocking can miss a real pair. Take a hundred pairs that people have confirmed, count how many share a block, and tell the customer that number before you call the job done.

## Coming Up With The Solution

### Example 1: the camp's own phone

Forty records carry the volunteer's phone, and `cap` is 10. That block alone would cost 780 comparisons, so it is skipped. Two of the forty are Asha, born 1974; their name block has only two records, and they are compared.

**Why this example?** The large block tells you nothing, but its records are still real patients.

### Brute force

Take every pair, check cheaply whether they share a small block, and then ask. The number of slow calls is right, but 60,000 records still mean 1.8 billion cheap checks.

### Optimal

Walk once and put each record's place into a dict under its keys, with the kind of key in front. Then go through the blocks of at most `cap` records and take all pairs inside. A set of asked pairs removes the repeats. The work grows with the size of the blocks, not with the square of the list.

## Writing The Solution

Read the input, call `find_same`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · cap) per case and the extra space is O(n · cap).

Common mistake: Using `None` as a key. All patients without a phone then stand in one block, which is either huge or skipped together with real pairs.

**First find cheaply who could be the same, then compare carefully.**
