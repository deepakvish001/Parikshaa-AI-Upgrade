## Problem

**How do you count, add and locate every amount written in a note?**

```text
Input                  Output
2                      2 520 5
paid Rs500 and Rs 20   0 0 -1
Hrs5 worked, no cash
```

In note 1 the amounts are 500 and 20, so the count is 2 and the sum 520; the first `R` is the sixth character, index 5. Note 2 has no amount.

## Understand The Problem

- At most one space may stand between `Rs` and the digits.
- A letter or digit before `Rs` cancels it.

> **Note:** the position asked for is that of `R`, not of the number.

## Coming Up With The Solution

### Example 1: one true amount among traps

Take `3hrs Rs 90`. At `rs` the letter is small, so nothing happens. The pattern finds `Rs 90` at index 5: a word boundary stands before `R` because a space is there. The group is `90`, so the result is count 1, sum 90, index 5.

**Why this example?** it has a look-alike before the real amount.

### Brute force

Try each position, test the two letters and the character before them, skip one space, and read digits. It works, but you manage every index yourself.

### Optimal

The pattern `Rs ?([0-9]+)` with `\b` in front describes an amount. `\b` demands that no letter or digit comes just before `R`. `re.findall` returns the group of every match, which gives the count and, after `int`, the sum. It gives no positions, so call `re.search` with the same pattern and read `start()`. Check for `None` first.

## Writing The Solution

Read the input, call `read_note`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(number of amounts).

Common mistake: asking `re.match` for the first amount; it only looks at the start of the note.

**`findall` collects the values, `search` tells you where.**
