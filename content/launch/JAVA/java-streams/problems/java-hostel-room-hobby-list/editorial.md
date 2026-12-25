## Problem

**What are the different hobbies of the floor, in the order they first appear?**

```text
Input              Output
3                  4
2 music chess      music chess yoga art
0
3 yoga music art
```

Reading room by room gives music, chess, then an empty room, then yoga, music and art. The second music is dropped, leaving four hobbies.

## Understand The Problem

- The input is a list inside a list.
- A repeated hobby keeps its first place.

> **Note:** rooms with `c = 0` add nothing.

## Coming Up With The Solution

### Example 1: two rooms with a shared hobby

Take rooms `[kho, art]` and `[art, run]`. `flatMap` gives kho, art, art, run. `distinct` lets kho and art through, blocks the second art, and passes run. The answer is kho art run.

**Why this example?** the repeat is in another room, where a per-room check would miss it.

### Brute force

A loop over the rooms, a loop over each room, and `if (!answer.contains(w))` before adding. It is right, but `contains` walks the answer every time, so thousands of different words cost millions of comparisons.

### Optimal

`rooms.stream()` is a stream of lists. `flatMap(List::stream)` turns each list into a small stream and joins them end to end, so what comes out is a stream of words. With `map` instead, we would get a stream of streams. `distinct()` remembers what it has seen and passes only the first copy, keeping encounter order. `collect` puts them in a list, and its size is the count.

## Writing The Solution

Read the input, call `floorHobbies`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h) and the extra space is O(d).

Common mistake: applying `distinct` inside each room only, so a hobby shared by two rooms shows twice, or sorting when the order of appearance is asked.

**`map` gives one result for one item; `flatMap` gives any number and lays them side by side.**
