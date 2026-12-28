## Problem

**Match the script with the heard words at the smallest cost and give every script word a time.**

```text
Input                    Output
1                        2
5 4 9.00                 1.000000 1.500000
raja aaj nadi par gaya   1.500000 2.000000
raja 1.00 1.50           2.000000 4.000000
aaj 1.50 2.00            4.000000 4.400000
bhar 4.00 4.40           5.000000 5.600000
gaya 5.00 5.60
```

The total cost is 2: one wrongly heard word and one missed word. The missed `nadi` fills the silence between `aaj` and `bhar`.

## Understand The Problem

- A wrongly heard word still tells when something was said, so its time is used.
- A heard word without a partner lends nothing.
- Lonely words share a gap; a gap may have length 0.

> **Note:** The tie order matters. Several alignments can have the same smallest cost, and they give different times.

## Coming Up With The Solution

### Example 1: a tie

Script `a b`, heard `x` from 2 to 3, film length 6. The cost is 2. From (2, 1), pairing `b` with `x` costs 1 and leaves `a` alone: 1 + 1 = 2, so the pair is taken. Then `a` gets 0 to 2 and `b` gets 2 to 3.

**Why this example?** Pairing `a` with `x` costs the same, and only the stated order decides.

### Brute force

Trying every alignment grows without limit, so even the plain way keeps the costs of all prefix pairs in memory.

### Optimal

Each cell needs only its three neighbours. The part that comes from the left can be done for a whole row at once: take the column number away, keep a running minimum, and add it back. The walk back has at most m + n steps. One pass over the partners then fills the gaps.

## Writing The Solution

Read the input, call `lend_clock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n) and the extra space is O(m · n).

Common mistake: Taking the end of the last heard word as the end of the film for the last lonely words.

**The table finds the cost, the walk back finds the partners, and the partners carry the clock.**
