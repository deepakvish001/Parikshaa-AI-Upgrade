A drone looks down on a parking lot. Its model gives a mask: 1 where a vehicle stands, 0 where the ground is free. Vehicles that touch form one **patch**. The team wants every patch numbered.

Two 1-pixels are **neighbours** if they share a side. With `near = 8` they are also neighbours if they only share a corner; with `near = 4` they are not. Two 1-pixels are in the same patch when you can walk from one to the other over 1-pixels, always from neighbour to neighbour.

1. Drop every patch with **fewer than** `least` pixels.
2. Number the patches that are left `1, 2, 3, ...` from the **largest to the smallest**. Of two patches with equal size, the one whose first pixel comes earlier in reading order (top row first, each row from left to right) gets the smaller number.

**Your starter holds a finished `number_patches(mask, near, least)`, but it is broken.** It runs without an error, and simple pictures come out right. The team noticed two things:

- some long, winding queues of vehicles come out as two or more patches, though they are one;
- with `near = 8`, two vehicles that touch only at a corner are sometimes joined and sometimes not.

**Repair it, or write your own.** `mask` is an integer array of shape `(H, W)`. Return two things: an integer array of shape `(H, W)` with the patch number of each pixel (0 for free ground and for dropped patches), and the list of the sizes of patch 1, 2, 3 and so on. Do not change the input.
