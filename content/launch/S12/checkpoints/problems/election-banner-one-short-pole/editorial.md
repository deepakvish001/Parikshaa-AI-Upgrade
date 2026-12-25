## Problem

**Find the largest width times second smallest height over all groups of two or more neighbouring poles.**

```text
Input       Output
5           20
5 1 6 7 2
```

Poles 1 to 4 have heights 5, 1, 6, 7. The second smallest is 5, and 4 × 5 = 20.

## Understand The Problem

- The extension removes the shortest pole from the height, so the second shortest decides.
- The banner covers at least two poles.
- The area can reach 10^14, so use 64-bit integers.

> **Note:** Equal heights are ordered by index, which makes every pole different.

## Coming Up With The Solution

### Example 1: a dip between tall poles

Take heights 6, 2, 9, 9, 3. Say the first pole, of height 6, is the second smallest. To its right, the pole of height 2 comes before it in the order, so the banner may pass it using the extension. The pole of height 3 also comes before it, so the banner stops there. It covers 4 poles, and the area is 4 × 6 = 24.

**Why this example?** It shows that one short pole does not stop the banner, but a second one does.

### Brute force

Try every segment and keep its two smallest heights. With 100000 poles that is about 5 billion segments.

### Optimal

Ask for each pole j what happens if it is the second smallest. The banner may hold only one pole that comes before j in the (height, index) order. So on one side it runs up to the first such pole, and on the other side up to the second one. Sort the poles and delete them from a linked list starting from the last in order. At that moment the list holds only j and poles before it, so prev and next are the nearest such poles.

## Writing The Solution

Read the input, call `bestBanner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:election-banner-one-short-pole-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: passing one short pole on the left and one on the right. That needs two extensions.

**For a second minimum, look two neighbours away in the list.**
