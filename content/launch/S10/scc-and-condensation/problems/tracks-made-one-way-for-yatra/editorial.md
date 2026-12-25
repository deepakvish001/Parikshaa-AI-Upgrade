## Problem

**Direct every two-way track so that the villages fall into as few mutual-reach circles as possible.**

```text
Input   Output
4 4     2 3
1 2 2
2 3 2
3 1 2
3 4 1
```

The three two-way tracks can run round in one direction, which keeps villages 1, 2 and 3 together. Village 4 has no way back.

## Understand The Problem

- Directing tracks only removes moves, so circles can never be larger than the groups found with both directions open.
- Several tracks between two villages are different tracks.
- A single two-way track between two sides of a group can be used in one direction only.

> **Note:** The best number of circles and the best largest circle are reached by the same choice of directions.

## Coming Up With The Solution

### Example 1: two triangles and one link

Take triangles 1 2 3 and 4 5 6 of two-way tracks, and one two-way track 3 to 4. All six are one group now. The link 3 to 4 has to point one way, so the answer is 2 circles of 3 villages.

**Why this example?** The link looks useful while it is two-way, and fails once it has a direction.

### Brute force

Try both directions of every two-way track. With 60000 tracks this is hopeless.

### Optimal

Take each two-way track as two arcs and find strong components. Inside one component, a track whose removal cuts it in two must be two-way, and once directed it splits the circle. Cut all such bridges, found on the undirected version of every track inside the component. What is left has no bridge and is still strongly linked, so it can be directed into one circle. A low-link search that skips only the track it came by finds the bridges.

## Writing The Solution

Read the input, call `yatraPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tracks-made-one-way-for-yatra-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: looking for bridges in the whole map, or only among two-way tracks.

**Mixed map: strong components first, then bridges inside each one.**
