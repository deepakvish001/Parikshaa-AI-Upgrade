## Problem

**Count every place where a phrase begins in a script, and report the first and last of those places.**

```text
Input         Output
oh ha ha ha   2 4 7
3             1 1 1
ha ha         0 0 0
oh
no
```

In `oh ha ha ha` the phrase `ha ha` begins at places `4` and `7`. The second copy starts with the last `ha` of the first one.

## Understand The Problem

- `strstr(script, phrase)` returns a pointer to the first match, or `NULL`.
- A place is that pointer minus `script`, plus 1.

> **Note:** matches may share characters.

## Coming Up With The Solution

### Example 1: three letters that overlap

Search `aa` in `baaab`. The first call returns index 1, so place 2 is recorded as first and last. Searching again from index 2 returns index 2, place 3: the count becomes 2 and last becomes 3. A search from index 3 sees only `ab` and returns `NULL`. The answer is `2 2 3`.

**Why this example?** jumping over the whole match would have started at index 3 and lost the second copy.

### Brute force

Compare the phrase at every starting place of the script. That is about four million character checks in the worst case, so it is fine here.

### Optimal

Call `strstr` on the script. While the result is not `NULL`, turn it into a place, save it as `first` if it is the first one, always save it as `last`, add one to the count, and call `strstr` again on `p + 1`. Every start is found once, because each search begins just past the previous start.

## Writing The Solution

Read the input, call `hunt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * 1000 * 20) and the extra space is O(1).

Common mistake: continuing from `p + strlen(phrase)`, which counts only copies that do not overlap.

**To keep overlaps, move on by one character.**
