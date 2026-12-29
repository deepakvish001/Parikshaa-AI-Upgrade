## Problem

**Take in rates quickly, write them out in sorted runs, and find the latest one with few looks.**

```text
Input           Output
11              18 0
2               35 1
put tomato 30   25 1
put onion 25    none 1
put potato 18   none 2
get potato
put potato 20
put tomato 35
get tomato
get onion
get pea
get rice
```

`tomato` is in both runs, with 30 and 35. The newer run is read first and answers 35 after one look. `rice` fits between the ends of both runs, so both have to be looked at before we know it is not there.

## Understand The Problem

- A run is never changed, so an old rate stays on the disk. The order of reading decides which one counts.
- A put touches only memory, and once in a while one long write goes to the disk.
- The missing crop is the dear one: nothing stops the walk.

> **Note:** The first and last name of a run cost two words of memory and save a slow read each time they do not fit.

## Coming Up With The Solution

### Example 1: a crop that changes often

Take `limit` 2. `dal` is put at 90, then at 92, 94 and 96. The table still holds one crop, so nothing is written. Then `rice` comes: now two crops are there, and one run goes out with `dal` 96 and `rice`.

**Why this example?** The rates 90, 92 and 94 never cost a write. That is a gift of the memory table, and it is lost when you count puts.

### Brute force

Cut the whole history of puts into runs again for each question. At 2000 lines this is fine; for a season of rates it is not.

### Optimal

Keep the table as a dictionary. When it holds `limit` crops, sort it, write it, note its two ends and start with an empty one. `get` asks the table, then walks over the ends backwards; where the crop fits it takes one look, and the first rate it finds is the answer.

## Writing The Solution

Make one `RateStore`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per put besides the flush, O(runs) per get and the extra space is O(limit + runs).

Common mistake: Reading the runs in the order they were written. The first hit is then the oldest rate, and the farmer sees last month's price.

**Never change a file, only write a newer one, and always read the newest first.**
