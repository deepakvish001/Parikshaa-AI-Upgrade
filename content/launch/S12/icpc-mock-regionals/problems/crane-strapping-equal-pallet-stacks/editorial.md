## Problem

**Keep the tower after each batch and print its number of pallets.**

```text
Input   Output
3       2 1 2
1 3
1 1
2 3
```

Batch 1 leaves levels 2 and 1. The level 1 pallet of batch 2 makes a chain up to level 3. Batch 3 ends with levels 4 and 2.

## Understand The Problem

- Pallets arrive one at a time, so an old top pallet can strap with the first pallet of a new batch.
- Only the height is printed after each batch.

> **Note:** Two equal adjacent pallets never remain in the tower.

## Coming Up With The Solution

### Example 1: six small pallets on an old one

The tower holds one level 2 pallet. Six pallets of level 1 arrive. In pairs they make three level 2 pallets. The first of these straps with the old one into level 3. The other two make one level 3 pallet, which straps into level 4. The tower is one pallet of level 4.

**Why this example?** It shows that the pairs of a batch become a batch one level higher.

### Brute force

Place every pallet on its own. With counts up to 10^9 and 60000 batches, this is far too slow.

### Optimal

Keep a stack of levels. For a batch of level x and size c: if the top is x, place one pallet and let it chain, and take 1 from c. Now the top is not x, so the rest pair up among themselves. If c is odd, one level x pallet is left at the very end; remember it. Set c to c / 2 and x to x + 1, and repeat. Finally put the remembered pallets back, highest level first. Each batch takes about 30 rounds and adds at most about 30 pallets.

## Writing The Solution

Read the input, call `towerHeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crane-strapping-equal-pallet-s-run]]

The time complexity is O(n · 30) and the extra space is O(n · 30).

Common mistake: forgetting that the old top can strap with the first pallet of the batch.

**Many equal items behave like half as many items one level up.**
