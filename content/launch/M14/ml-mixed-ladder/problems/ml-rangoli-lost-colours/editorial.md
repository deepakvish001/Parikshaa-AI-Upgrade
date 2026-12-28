## Problem

**Give a colour to every asked dot of a round pattern of an unknown kind, from few known dots.**

```text
Input             Output
1                 0 1 0 1
6 4 0.000 0.000
1.000 0.000 0
0.000 -2.000 0
-1.500 0.000 0
5.000 0.000 1
0.000 -6.000 1
-6.500 0.000 1
0.000 1.500
5.500 0.000
-1.000 -1.000
4.000 4.000
```

The colour changes once when the dots are ordered by distance, so distance decides: 1.5 and 1.41 lie in the inner ring, 5.5 and 5.66 in the outer one.

## Understand The Problem

- The peg is given and is different in every case.
- A colour is not one place: the same colour comes back in other rings or petals.
- The bar counts all asked dots of a file together.

> **Note:** The same known dots choose the view and give the colours. That is safe here, because there are only two views to choose from.

## Coming Up With The Solution

### Example 1: six dots

Distances 1, 2, 3, 4, 5, 6 with colours 0, 0, 1, 1, 0, 0. Hide each dot in turn: with the lower one on a tie, only the dots at 3 and 5 copy a wrong neighbour, 2 mistakes. If the directions give 4 mistakes, distance is used.

**Why this example?** It shows that a good view may still make mistakes at the borders, so the views are compared, not tested for being perfect.

### Brute force

Order the known dots by distance, then by direction, and count the colour changes. The calmer order is the right view.

### Optimal

On the floor, 100 dots must fill an area, so gaps are wide. Along one number they stand close together. Compute distance and direction from the peg, find the closest neighbour of each known dot in each view with itself left out, and keep the view with fewer mistakes. A gap of directions is the smaller of the gap and the full turn minus it.

## Writing The Solution

Read the input, call `lost_colours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) n) and the extra space is O((n + m) n).

Common mistake: Putting distance and direction into one nearest neighbour search. The one that does not matter then pushes good neighbours away.

**With few labels, the right coordinates are worth more than a stronger model.**
