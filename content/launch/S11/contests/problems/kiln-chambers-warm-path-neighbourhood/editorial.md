## Problem

**Heat is added along tree paths; report the total heat of a chamber and its direct neighbours.**

```text
Input     Output
5 6       0
1 1 2 2   15
2 1       15
1 4 3 5   17
2 1
2 2
1 5 5 2
2 2
```

The first question comes before any heat, so it is 0. After the path 4, 2, 1, 3 gets 5, chamber 1 sees chambers 1, 2 and 3.

## Understand The Problem

- Operation 1 changes every chamber on one path.
- Operation 2 looks at one chamber and its neighbours, which can be thousands.
- Heat only grows.

> **Note:** A neighbour is the parent or a child. There is one parent, but there can be many children.

## Coming Up With The Solution

### Example 1: a hub with many children

Take chamber 1 with children 2, 3, 4, where 2 has a child 5, so chain 1, 2, 5 is heavy. A path from 3 to 4 gives x to 3, 1 and 4. Chambers 3 and 4 are light children, so chamber 1 stores 2x for them. A question on 1 adds its own x, the stored 2x, and the heat of 2, which is 0: 3x in all.

**Why this example?** It shows that only light children need the stored sum.

### Brute force

Change the path one chamber at a time and add all neighbours per question. A long path and a big hub make both slow.

### Optimal

Build heavy chains, so a path is a few chain pieces. A range-add, point-query tree stores the heat. In a chain only its top is a light child. So each piece that includes its top adds x to the light sum of the top's parent, and there are only about log n such pieces. An answer is the chamber, its parent and its heavy child as point values, plus the light sum.

## Writing The Solution

Read the input, call `feltHeat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kiln-chambers-warm-path-neighb-run]]

The time complexity is O((n + q log n) · log n) and the extra space is O(n).

Common mistake: forgetting the last piece of a path, whose highest chamber may also be a chain top.

**When a node has many neighbours, keep a total for the light ones and ask the single heavy one.**
