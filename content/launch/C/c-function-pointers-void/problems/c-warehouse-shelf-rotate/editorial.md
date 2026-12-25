## Problem

**How do you turn part of an array left when the function does not know what the items are?**

```text
Input         Output
4 2           20
10 20 30 40   10
tea 5         20 10 30 40
oil 2         tea:5 oil:2 rice:9 salt:1
rice 9
salt 1
W 1 4 1
W 2 4 2
```

In sample 1 the first turn moves 10 from the front to the back. The second turn touches only places 2 to 4, so place 1 keeps 20 and place 2 gets 10.

## Understand The Problem

- The same two functions must serve a 4 byte weight and a 16 byte crate.
- `k` is up to a billion, so only `k % n` matters.
- A turn changes only the places `l` to `r`.

> **Note:** an item is just a run of `size` bytes.

## Coming Up With The Solution

### Example 1: five items turned by two

Take 1 2 3 4 5 and `k` equal to 2. Reverse the first two: 2 1 3 4 5. Reverse the other three: 2 1 5 4 3. Reverse all five: 3 4 5 1 2. That is the row moved two places left.

**Why this example?** every item moved only twice, and nothing was copied to a second array.

### Brute force

Move the segment one step left by swapping neighbours, and do that `k % n` times. For a segment of 2000 and `k % n` near 2000 that is four million swaps for one turn, and eight billion for all turns.

### Optimal

Change the `void *` into `unsigned char *`, so item `i` starts at `base + i * size`. `swapBytes` exchanges two items one byte at a time, which needs no temporary array of a fixed size. Then reverse the first `k % n` items, reverse the rest, and reverse everything. Each turn costs a number of swaps close to the length of the segment.

## Writing The Solution

Read the input, call `rotateLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: using a temporary variable of a fixed type in the swap; it moves only a part of a larger item.

**With `void *`, the size you are given is all you know, so use all of it.**
