## Problem

**Choose the fewest places for a frame of k planks on a ring so that all planks end polished side up.**

```text
Input    Output
1        2 2 5
6 4
101101
```

The turns at places 2 and 5 change exactly the four rough planks. A single turn covers four neighbours in a row, which does not fit.

## Understand The Problem

- Each place is used at most once, and order does not matter.
- Plank j is turned by the places `j−k+1..j` around the ring.
- The number of turns is what must be smallest, not the planks moved.

> **Note:** A straight line can be swept from the left, but a ring has no left end.

## Coming Up With The Solution

### Example 1: five planks

Take n = 5, k = 3, row 11100. Since gcd is 1, all places form one cycle, with one bit free. One choice of the bit gives one turn at place 1. The other choice gives a set that does not obey the plank equation, so it is not allowed.

**Why this example?** It shows that the free bit is not really free here.

### Brute force

Try all sets of places, 2^n of them.

### Optimal

Let `x_j` say whether place j is used. Comparing planks j and j−1 gives `x_j xor x_{j−k} = s_j xor s_{j−1}`. Walking j, j+k, j+2k splits the places into `g = gcd(n,k)` cycles of length n/g. A cycle that does not close means -1. Otherwise each cycle is fixed up to complementing. The equation of plank 1 then matters: its window meets every cycle k/g times. If k/g is even, the equation is a plain check. If it is odd, the number of complemented cycles has a fixed parity. Take the cheaper side everywhere, and if the parity is wrong, change the cycle with the smallest difference.

## Writing The Solution

Read the input, call `frameTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rack-frame-turns-k-planks-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: solving it as a line, or forgetting the one parity condition that the differences lost.

**Differences simplify the equations but lose one of them; put it back.**
