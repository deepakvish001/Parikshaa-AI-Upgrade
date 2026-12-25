## Problem

**Count the trails from box 1 to an end box whose labels can be rearranged into a palindrome.**

```text
Input           Output
7               3
2 3 1 3 2 1 5
1 1 2 2 3 3
```

In 233, 232 and 211 only one digit appears an odd number of times. In 215 all three do, so 3 trails count.

## Understand The Problem

- `up[i]` is the box just before box `i`, so it describes the whole tree.
- Only trails that reach a box with nothing after it are counted.
- The order of the digits does not matter, only how often each appears.

> **Note:** In a palindrome the digits pair up from both ends. Only the middle place can hold a digit without a partner.

## Coming Up With The Solution

### Example 1: flipping switches

Read the labels 6, 4, 6, 4. After 6 the odd set is {6}. After 4 it is {4, 6}. After the next 6 it is {4}. After the last 4 it is empty. So the trail is a mirror trail, for example 4664.

**Why this example?** The set of odd digits grows and shrinks, and we never need the real counts.

### Brute force

For every end box, walk back to box 1 and count the digits. With a line of 50000 boxes and 50000 end boxes below it, that is about 2.5 billion steps.

### Optimal

Keep one number with 10 bits, one for each digit. Entering a box flips the bit of its label with xor. Every trail through that box shares the mask up to there, so compute it once and pass it to the boxes after it. At an end box, `mask & (mask - 1) == 0` says at most one bit is on. Use your own stack, since the tree can be one long line.

## Writing The Solution

Read the input, call `mirrorTrails`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mithai-trail-mirror-bo-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: asking for exactly one odd digit. A trail of even length needs none.

**When only odd or even matters, flip a bit instead of counting.**
