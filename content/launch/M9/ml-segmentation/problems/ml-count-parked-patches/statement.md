**Find the bugs** in a function that numbers the connected patches of a 0/1 mask (1 = vehicle).

Two 1-pixels are **neighbours** if they share a side; with `near = 8` also if they only share a corner, with `near = 4` not. Two 1-pixels are in the same patch when you can walk from one to the other over neighbouring 1-pixels.

1. Drop every patch with **fewer than** `least` pixels.
2. Number the rest `1, 2, 3, ...` from **largest to smallest**. On equal size, the patch whose first pixel is earlier in reading order (top row first, left to right) gets the smaller number.

The starter's `number_patches(mask, near, least)` runs without error and simple pictures come out right, but:

- some long, winding patches come out as two or more;
- with `near = 8`, two vehicles touching only at a corner are sometimes joined and sometimes not.

**Repair it, or write your own.** `mask` is an `(H, W)` integer array. Return an `(H, W)` integer array of patch numbers (0 for free ground and dropped patches), and the list of sizes of patch 1, 2, 3 and so on. Do not change the input.
