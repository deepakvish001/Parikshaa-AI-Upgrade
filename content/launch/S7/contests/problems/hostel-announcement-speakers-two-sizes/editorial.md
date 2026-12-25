## Problem

**Buy small and big speakers so that every room of the tree hears one, as cheaply as possible.**

```text
Input       Output
5           6
9 3 9 3 9
9 9 7 9 9
1 2
2 3
3 4
4 5
```

In the row of five rooms, two small speakers in rooms 2 and 4 cost 6, which beats one big speaker for 7.

## Understand The Problem

- A small speaker reaches 1 corridor, a big one reaches 2.
- Prices differ from room to room, so no fixed rule tells where to buy.
- A room may be served from below, from above or from a neighbouring branch.

> **Note:** A speaker in one branch can reach a silent room in another branch through their common parent.

## Coming Up With The Solution

### Example 1: one big speaker on a side

Take a middle room with three neighbours, where only the big speaker of one neighbour is cheap. From there it reaches the middle room in 1 step and both other neighbours in 2 steps. So one speaker is enough, and the middle room buys nothing.

**Why this example?** It shows that help can arrive from a child, go up, and come down again.

### Brute force

Try nothing, small or big in every room and check the whole hostel. That is 3^n choices.

### Optimal

Root the tree at room 1. Below a finished room only five situations matter to the outside. Sound reaches 2 above it, or 1 above it, or all is heard but nothing spills over. Or this room is silent, or a room one level under it is silent. A big speaker accepts any child case. A small one, or a child with a big speaker, gives a reach of 1, and then no child may be in the deepest silent case. All heard needs a child that reaches up by 1 and no silent child. Each "at least one child" rule is kept with two running numbers, without and with such a child. The root must end with nothing silent.

## Writing The Solution

Read the input, call `cheapestSpeakers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-announcement-speakers-t-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: assuming that a silent child can only be served by its own parent.

**In tree covering, the state says how far help spills over or how near it must still come.**
