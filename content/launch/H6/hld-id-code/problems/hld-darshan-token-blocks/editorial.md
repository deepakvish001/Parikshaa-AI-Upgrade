## Problem

**Give each visitor a new token number, with as few calls to the shared store as possible, and stay right through power cuts and races.**

```text
Input     Output
9         A 1
4 10      B 5
take A    A 2
take B    A 9
take A    A 10
crash A   A none
take A    B 6
take A    saved 10
take A
take B
```

A's crash loses 3 and 4 for good. Nobody can know whether they were given, so the new A must begin after the highest reserved token.

## Understand The Problem

- With blocks of `size`, only one token in `size` needs the store. The desk works on when the store is slow.
- Token numbers do not follow the time: B gives 6 after A has given 10.
- Larger blocks mean fewer calls, but more tokens lost in a crash.

> **Note:** `None` is no error of the desk. Other desks may still have tokens in hand.

## Coming Up With The Solution

### Example 1: a race that is lost once

Take `size` 2, `limit` 9, and 4 in the store. The desk reads 4 and wants 5 and 6. The website reserves 3 tokens first, so the store holds 7 and `swap(4, 6)` says `False`. The desk reads 7, saves 9 and gives 8.

**Why this example?** Everything worked out from the 4 was worthless after the `False`, the start of the block too.

### Brute force

Keep a list of all tokens in every hand. The numbers are the same, but each block costs `size` steps and as much memory.

### Optimal

Remember the last token given and the end of the block. When they are equal, loop: read, stop at the limit, work out the new end, `swap`. Only a `True` moves the block into the desk. A power cut before the save has changed nothing; one after it leaves a gap.

## Writing The Solution

Make one `TokenDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per token, and one round for each lost race and the extra space is O(1) for each desk.

Common mistake: Giving the token first and saving later. It looks faster, but a cut in between makes the next desk give the same number, and two families stand in the queue with one token.

**Reserve first, use after: a gap costs a number, a repeat costs trust.**
