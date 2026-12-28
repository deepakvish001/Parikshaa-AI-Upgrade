## Problem

**How often would a random handing out of the maps give a gap at least as large as the real one?**

```text
Input         Output
1             -8.000000000 0.750000000
4 3
20 30 26 40
1100
1010
0101
0110
```

The real gap is 25 - 33 = -8. The three shuffles give -12, 12 and -2; two reach a distance of 8. With the real draw added, 3 draws out of 4 are that extreme.

## Understand The Problem

- The minutes belong to the riders and stay; only the maps move.
- Both signs count, and so does an equal distance.
- p is never 0: the real draw is always one of the counted draws.

> **Note:** No bell curve is assumed here. The test works because the maps really were given by a random draw.

## Coming Up With The Solution

### Example 1: three riders

Minutes 4, 6, 11 and only the rider with 11 has the new map. The gap is 11 - 5 = 6. Giving it to the rider with 4 makes 4 - 8.5 = -4.5, to the one with 6 makes -1.5. Neither reaches 6, so p is 1 / 3.

**Why this example?** It shows that few shuffles can never give a small p.

### Brute force

Split the riders into two lists for each shuffle and take two means. That is one Python step per rider and shuffle, up to 600,000 list steps.

### Optimal

The total $T$ is fixed, so the group sum $S$ alone decides the gap. `shuffles @ minutes` gives every $S$ in one product. The gap times $k(n-k)$ is $nS - kT$, a whole number, so compare its size with the real one and count.

## Writing The Solution

Read the input, call `lucky_draw`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n B) and the extra space is O(B).

Common mistake: Comparing two rounded means with `>=`. The gaps 4.5 and -4.5 may differ in the last bit when the groups have different sizes, and a tie is lost.

**Shuffle the labels, not the data, and count yourself in.**
