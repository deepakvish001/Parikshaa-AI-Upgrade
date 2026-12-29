Cut a list into editions so that as many shops as possible appear exactly twice in an edition.

- `n` advertisements wait in a fixed order. Advertisement `i` belongs to shop `a[i]`.
- Each edition takes a group of neighbouring advertisements, and every advertisement is in exactly one edition.
- A shop is **happy in an edition** if **exactly two** of its advertisements are in it. Each such (edition, shop) pair gives one bonus point.

**Find the largest total number of bonus points over all ways to cut.**

Write the function `maxPairs(n, a)` (in Python and C: `max_pairs`) that returns this number.
