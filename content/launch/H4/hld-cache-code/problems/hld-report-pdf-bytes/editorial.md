## Problem

**Keep the PDFs people use, inside a number of bytes that is never passed.**

```text
Input             Output
9                 evicted nobody
100               evicted nobody
put asha 40 a1    evicted nobody
put ravi 30 r1    a1
put meena 30 m1   evicted ravi meena
get asha          90
put kabir 50 k1   miss
used              a1
get ravi
get asha
```

40, 30 and 30 fill the shelf. Reading `asha` makes `ravi` the oldest. 50 bytes need two evictions, `ravi` and `meena`, and 90 bytes are used after that.

## Understand The Problem

- One large PDF can cost several small ones, so `put` evicts in a loop, not once.
- Evict before you store. Then the shelf is never over the budget, not even for a moment.
- Keep the sum of bytes as a number and change it only where a PDF comes in or goes out.

> **Note:** A name that is replaced was never evicted. Whoever counts evictions to see if the shelf is too small must not count it.

## Coming Up With The Solution

### Example 1: a copy that grows

Budget 10, with `a`, `b` and `c` of 3 bytes each. `b` comes again with 8. Its 3 bytes are freed first: 6 are used. 6 + 8 is over 10, so `a` goes, then `c`. `b` is alone with 8 bytes.

**Why this example?** If the old copy were still there during the loop, `b` could evict itself and appear in its own list.

### Brute force

Store the number of the last use with each PDF and search for the smallest. Each eviction then reads the whole shelf.

### Optimal

Keep the dictionary itself in the order of use. A read takes the PDF out and puts it in again, so it moves to the end; the first key is always the next to go. Every PDF is evicted at most once for each `put`, so the work per call stays constant on average.

## Writing The Solution

Make one `PdfShelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call, evictions spread over the puts and the extra space is O(n) for n PDFs kept.

Common mistake: Treating a PDF that is too large like all others. The loop then empties the shelf, still finds no room, and every reader goes to the slow storage at the same moment. Ask that question first. And do remove the old copy: a missing report is fetched again, a wrong one is believed.

**Count bytes, not items, and free the old before you judge the new.**
