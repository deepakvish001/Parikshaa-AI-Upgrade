## Problem

**Decide whether the smudges can be read so that the brackets balance.**

```text
Input   Output
2       YES
(*))    NO
(*(
```

Reading the smudge of `(*))` as `(` gives `(())`; no reading of `(*(` closes the last bracket.

## Understand The Problem

- A smudge is `(`, `)` or nothing, chosen separately.
- Order matters: a `)` needs an earlier `(`.
- The lengths of all slips add up to at most 100000.

> **Note:** Counting brackets alone is not enough, because a smudge before a `(` cannot close it.

## Coming Up With The Solution

### Example 1: smudges before an opener

Take `**(`. The range is 0 to 1, then 0 to 2, then 1 to 3. Zero is not inside at the end, so the answer is NO.

**Why this example?** Without the floor at zero the lowest count would look negative and wrongly accept it.

### Brute force

Try all three readings of every smudge. With 40 smudges that is already more than 10^18 strings.

### Optimal

The possible open counts after any prefix form one range `lo..hi`. `(` raises both, `)` lowers both, `*` lowers `lo` and raises `hi`. If `hi` falls below 0, every reading has failed. A negative count is not allowed, so raise `lo` to 0. The answer is YES when `lo` is 0 at the end.

## Writing The Solution

Read the input, call `canBalance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-slip-joker-bra-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: Letting `lo` stay negative, which lets later openers hide inside it.

**When a character has choices, carry the whole range of states.**
