## Problem

**For every pair of messages, compare the counts of their pieces of `k` characters, scaled so that length does not matter.**

```text
Input   Output
1       1.000000 0.816497 0.000000
3 2     0.816497 1.000000 0.000000
ok ok   0.000000 0.000000 0.000000
ok
k
```

`ok ok` and `ok` share the piece `ok`, 2 times 1, and 2 / √6 is 0.816497. The message `k` has no piece of length 2.

## Understand The Problem

- Overlapping pieces all count: `aaaa` holds `aa` three times.
- Spaces and capital letters are characters like any other.
- The diagonal is 1 only for messages with at least `k` characters.

> **Note:** The scaled number is the cosine of the angle between two rows of counts, so it lies between 0 and 1.

## Coming Up With The Solution

### Example 1: two short words

Take k = 2, `baba` and `aba`. The pieces of `baba` are ba, ab, ba: counts ba 2, ab 1. The pieces of `aba` are ab, ba: 1 and 1. The raw value is 2 + 1 = 3. The own values are 5 and 2, so the likeness is 3 / √10 = 0.948683.

**Why this example?** One piece repeats, so counting it once would give 1 and hide the difference.

### Brute force

Compare each piece of one message with each piece of the other. For 150 messages of 300 characters that is about 2 billion comparisons.

### Optimal

Give each different piece a column number with a dictionary and count into a table with one row a message. The product of this table with its transpose holds all raw values at once. The roots of its diagonal are the lengths of the rows. Put 1 in the place of a zero length: that row is all zeros, and it stays so.

## Writing The Solution

Read the input, call `message_likeness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 P) for P different pieces and the extra space is O(n P).

Common mistake: Setting the diagonal to 1 by hand, or dividing by zero for a message that is too short, which prints nan.

**Turn each text into counts, and comparing texts becomes one matrix product.**
