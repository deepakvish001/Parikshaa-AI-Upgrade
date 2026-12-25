## Problem

**Count the villages from which some round trip takes an odd number of rides.**

```text
Input   Output
6 7     3
1 2
2 3
3 1
3 4
4 5
5 4
6 1
```

The groups are {1,2,3}, {4,5} and {6}. The first has a loop of length 3, so its three villages are lucky. The second only allows even returns, and the third allows none.

## Understand The Problem

- A blue pass at home means exactly that the number of rides is odd.
- The walk may repeat villages and ropeways, so it need not be a simple loop.
- Ropeways that run between two groups never appear on a round trip.

> **Note:** A shape that looks like a triangle may not be rideable as a loop. Split into groups before colouring.

## Coming Up With The Solution

### Example 1: a square with one shortcut

Villages 1, 2, 3, 4 form a loop of four rides, and there is also a ropeway 1 to 3. Colours along the loop are red, blue, red, blue. The shortcut joins red to red. So 1, 3, 4, 1 is a walk of three rides. From village 2, ride to 3, 4, 1 and 3, 4, 1, 2, which is seven rides.

**Why this example?** Village 2 is not on the odd loop, yet it is lucky, because it can go and pick up the odd loop on the way.

### Brute force

Search (village, colour) states from every village. That is about 50000 times 100000 steps, far too slow.

### Optimal

A round trip stays inside one strongly connected group. Colour the group by walking along its ropeways, giving the next village the other colour. If every inner ropeway joins different colours, each ride flips the colour in step with the map, so every return is even. If one inner ropeway `u v` joins equal colours, then the two walks from the start to `v`, one directly and one through `u`, differ in parity. Both can be closed by the same way back, so one of the two round trips is odd. Any village of the group can walk to that loop and back, choosing the odd one, so the whole group is lucky.

## Writing The Solution

Read the input, call `oddHomes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ride-home-in-the-other-colour-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: counting only the villages on the odd loop itself, or colouring the map as if ropeways ran both ways.

**In a strongly connected group, one bad edge for two-colouring makes every vertex odd.**
