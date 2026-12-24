## Problem

**Mix k section lists into one feed, one story per turn, and allow a section to be muted.**

```text
Input        Output
3 6          11
3 11 12 13   31
0            12
2 31 32      1
next         32
next         -1
next
mute 1
next
next
```

Turns go to sections 1, 3, 1 because 2 is empty. After the mute only section 3 remains, so it shows 32, and then there is nothing.

## Understand The Problem

- Empty sections lose their turn.
- A muted section is passed over for ever, and `mute` reports its unshown stories.
- `-1` means the feed is finished.

> **Note:** Each section remembers how far it has been read; nothing is removed from its list.

## Coming Up With The Solution

### Example 1: two sections of different length

Sections hold 4 and 7, 8, 9. The feed shows 4, then 7. Section 1 is now finished, so it leaves the line, and the feed shows 8 and 9.

**Why this example?** A list that ends early is where a simple two-way switch goes wrong.

### Brute force

Keep a turn pointer and step over sections until one has a story. With 50000 sections and only the last one full, every call walks the whole row.

### Optimal

Keep a queue of sections that still have stories, in turn order. `next` pops one, reads its story, and pushes it back if more remain. `mute` only sets a flag and counts what is left; a flagged section is discarded when it reaches the front, which happens once.

## Writing The Solution

Make one `HomeFeed`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:news-app-sections-take-turns-run]]

The time complexity is O(1) amortized per operation and the extra space is O(k + total).

Common mistake: removing a muted section from the middle of the queue, which costs a full walk each time.

**Queue the sources that still have something, not all of them.**
