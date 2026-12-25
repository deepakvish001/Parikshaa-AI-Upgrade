## Problem

**Colour every route red or white so that the fewest keepers with two or more routes see a single colour.**

```text
Input   Output
5 6     WRWRWR
1 2
2 3
3 1
1 4
4 5
5 1
```

Lighthouse 1 has four routes and the others have two. One closed tour of six routes starting at 1 changes colour at every other lighthouse, and the length is even, so it also changes at the start.

## Understand The Problem

- Only lighthouses with at least two routes count.
- The routes may fall into several separate parts, and each part is coloured on its own.
- Many colourings are optimal; the checker accepts all of them.

> **Note:** A part that is a single ring with an odd number of routes forces one unhappy keeper. Every other part can be made fully happy.

## Coming Up With The Solution

### Example 1: a ring with a tail

Take routes 1–2, 2–3, 3–1 and 1–4. Lighthouses 1 and 4 have odd counts, so both are joined to an extra point 0. One tour is 0, 1, 2, 3, 1, 4, 0. Colouring its steps alternately, lighthouse 1 gets both colours, and so do 2 and 3.

**Why this example?** The extra point gives the tour a safe place to begin and end.

### Brute force

Try all `2^m` colourings and count the unhappy keepers. With fifty thousand routes this is hopeless.

### Optimal

A closed tour through every route once enters and leaves each lighthouse in pairs of steps. If colours alternate, each pair has both colours. Only the pair formed by the last and the first step may repeat a colour. Join all odd lighthouses to an extra point, so every degree is even. Start the first tour at the extra point, whose colours do not matter. For a part without odd lighthouses, start at a lighthouse with four or more routes: it has another pair of steps that already shows both colours. If all have two routes, the part is a ring, and an odd ring must lose one keeper.

## Writing The Solution

Read the input, call `paintFlags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-flag-colours-every-lightho-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: starting a tour at any lighthouse, so the repeated colour lands on one that had no other chance.

**Alternate along an Euler tour, and put its seam where it cannot hurt.**
