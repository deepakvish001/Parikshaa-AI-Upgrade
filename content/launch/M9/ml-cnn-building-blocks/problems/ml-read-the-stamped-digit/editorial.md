## Problem

**Learn to read a noisy digit that can lie anywhere, and name at least 80 percent of the unseen ones like the judge.**

```text
Input                                                                Output
2 8 8 20 4                                                           1
1 0000000000000000000000000009000000990000000900000009000000999000   1
1 0000000000000900000099000000090000000900000099900000000000000000   0
1 0009000000990000000900000009000000999000000000000000000000000000   0
1 0900000099000000090000000900000099900000000000000000000000000000
1 0000009000000990000000900000009000000999000000000000000000000000
0 0009990000090900000909000009090000099900000000000000000000000000
0 0000000000099900000909000009090000090900000999000000000000000000
1 0000090000009900000009000000090000009990000000000000000000000000
1 0000000000009000000990000000900000009000000999000000000000000000
0 0000000000000000000000000000999000009090000090900000909000009990
0 0000000000999000009090000090900000909000009990000000000000000000
1 0000000000000090000009900000009000000090000009990000000000000000
0 0000000000099900000909000009090000090900000999000000000000000000
0 0000000000000000999000009090000090900000909000009990000000000000
1 0000000000000000000000000000090000009900000009000000090000009990
1 0090000009900000009000000090000009990000000000000000000000000000
0 0000000000000000999000009090000090900000909000009990000000000000
0 0000000000000000000009990000090900000909000009090000099900000000
0 0000000000000000000000000000999000009090000090900000909000009990
0 0000000000999000009090000090900000909000009990000000000000000000
0000000000000000000000000000090000009900000009000000090000009990
0000900000099000000090000000900000099900000000000000000000000000
0000000000000000000000000009990000090900000909000009090000099900
0000000000000000000099900000909000009090000090900000999000000000
```

Drawn as rows of 8, each unseen scan of sample 1 shows a clean ring (0) or a stroke with a foot (1), only in new places.

## Understand The Problem

- Four fifths is enough; the reference agrees with the true digits in about 95 percent of the noisy scans.
- The known scans cover only some places of each digit, so the place must not matter.
- A fixed seed gives the same answer in every run.

> **Note:** More layers are not the point here. Without the last pool over the whole map, the dense layer would again learn each place on its own.

## Coming Up With The Solution

### Example 1: sizes of one scan

Take a 9 by 9 scan with an empty border of 2 pixels: 13 by 13. A 3 by 3 conv leaves 11 by 11, the pool of 2 leaves 5 by 5, the next conv 3 by 3. The last pool takes all 9 places and leaves one number a channel.

**Why this example?** The border lets a digit at the edge be seen as fully as one in the middle.

### Brute force

Cut out the darkest 5 by 3 patch and compare it with average patches. It is fast, but it needs the size of the stamp, which real photos never tell.

### Optimal

Start from small random kernels. In each step take about 24 scans, run them forward, and form softmax minus the true digit. The dense layer passes this back to its 24 numbers, `pool_back` to the places that won, ReLU stops it where it was off, and `conv_back` gives the kernel gradients. About 200 steps of Adam, with a rate that falls to almost zero, take about a second.

## Writing The Solution

Read the input, call `read_stamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · batch · H W) and the extra space is O(batch · H W).

Common mistake: Starting from zeros. Then ReLU is off everywhere, no gradient reaches the kernels, and the network answers with one digit for all.

**Share the kernels, then forget the place: that is what makes a CNN need so few examples.**
