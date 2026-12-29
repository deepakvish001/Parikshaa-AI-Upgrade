Measure the share of wasted **padding** slots in batches, before and after sorting requests by length.

A model reads several requests together as one **batch**: a table with one row per request. All rows must be equally long, so shorter ones are filled with empty slots until they match the longest request **of that batch**. The work on empty slots is lost.

The requests are cut into batches of `b` in the order given: the first `b`, the next `b`, and so on. The last batch may have fewer requests; then its table simply has **fewer rows**.

$$\text{share} = \frac{\text{empty slots in all batches}}{\text{all slots in all batches}}$$

**Write `empty_share(lengths, b)`.** `lengths` is a 1-D array of whole numbers, the tokens in each request. Return two numbers:

1. the share when batches are taken in the given order;
2. the share when the requests are first sorted from **shortest to longest** and then cut in the same way.

Do not change `lengths`. The program around your function reads the cases and prints the results.
