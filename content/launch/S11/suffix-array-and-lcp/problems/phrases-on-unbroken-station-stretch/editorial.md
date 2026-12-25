## Problem

**Count the different blocks whose set of stations is two or more neighbours with no gap.**

```text
Input   Output
3       4
dha
dhin
na
```

`d`, `h`, `dh` and `n` sit on neighbouring stations. `a` skips station 2, and every longer block is on one station only.

## Understand The Problem

- A phrase is judged by which stations have it, not by how often.
- Stations are in road order, so "no gap" means consecutive numbers.
- A phrase on one station never counts.

> **Note:** With one separator letter larger than `z`, every LCP must be cut at the end of its log.

## Coming Up With The Solution

### Example 1: three short logs

Take `ab`, `cab`, `ab`. The blocks `a`, `b` and `ab` are on stations 1, 2 and 3, so all three travel. `c` and `ca` are on station 2 only. The answer is 3.

**Why this example?** The same ending appears in every log, so it shows why the separator must stop the common part.

### Brute force

Keep a set of stations for every block. Two logs of 30000 letters already have about 900 million blocks.

### Optimal

Sort all suffixes of the joined logs. Blocks with exactly the same occurrences form one LCP interval: its length range is from the parent depth plus 1 up to its own depth. Find the intervals with a stack, and carry the smallest and largest station of each. There is no gap if every station from `lo` to `hi` was last seen at or after the start of the interval. A min segment tree over stations answers that, because intervals close from left to right. Add `depth - parent` for every good interval.

## Writing The Solution

Read the input, call `countPhrases`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:phrases-on-unbroken-station-st-run]]

The time complexity is O(N log N), N is the total length and the extra space is O(N log N).

Common mistake: comparing the number of occurrences with `hi - lo + 1`. One station can supply many occurrences.

**One suffix interval is a whole family of substrings with one owner set.**
