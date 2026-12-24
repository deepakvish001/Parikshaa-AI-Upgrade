## Problem

**Say which house gets a card right after each house.**

```text
Input   Output
5       2 4 0 5 3
2 3
4 5
0 0
0 0
0 0
```

The order is 1, 2, 4, 5, 3. After house 4, the barber goes to house 5, and then back to house 3, the right house of house 1.

## Understand The Problem

- `left[h]` and `right[h]` are the houses ahead of `h`, and `0` means no house.
- A house comes before both of its sides, and the whole left side comes before the right side.
- The answer has one number for every house, in the order of house numbers.

> **Note:** The next house is often not a neighbour. After a dead end, the route jumps back to a waiting right house.

## Coming Up With The Solution

### Example 1: a right house that waits

House 1 has left 2 and right 3, and house 2 has only a right house 4. Cards go 1, 2, 4, 3. So the answers for houses 1 to 4 are 2, 4, 0, 3.

**Why this example?** House 4 has no lane ahead but it is not the last. Its next house is house 3, far away in the tree.

### Brute force

Walk the tree with recursion, store the order in a list, and read the neighbours from it. It is right, but a single lane of 100000 houses makes the recursion too deep.

### Optimal

Keep waiting houses on a stack, starting with house 1. Pop a house and set it as the next of the previous one. Then push its right house and then its left house. The left one is now on top, so the whole left side comes out before the right house.

## Writing The Solution

Read the input, call `nextHouses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-card-next-house-to-vis-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: pushing the left house first. A stack gives back the last item first, so the sides get swapped.

**In a stack, push what must come later first.**
