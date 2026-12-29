## Problem

**Let a pad hand out its state for safe keeping without showing it to anyone.**

```text
Input            Output
6                sun:red kite:blue
draw sun red     sky yes
save sky         sun:red
draw kite blue
show
restore sky
show
```

`sky` holds one shape. The kite was drawn later, so the restore takes it away.

## Understand The Problem

- The program is the keeper: it stores snapshots by title and never needs to know what a picture is made of.
- The pad is the only one that makes a snapshot and the only one that opens it.
- A snapshot is a fixed moment. Nothing done to the pad may reach it.

> **Note:** This is the memento pattern: a pad that saves itself, a sealed snapshot, and a keeper outside.

## Coming Up With The Solution

### Example 1: a hut that is painted twice

Draw a green hut and save `m`. Recolour it blue, restore `m`: green. Recolour it pink, restore `m` again: still green. The first recolour tests the copy made in `save`, the second the copy made in `restore`.

**Why this example?** Most faulty pads pass the first half and fail the second.

### Brute force

Let the program read the list of shapes and put it back later. Then the keeper depends on how shapes are stored. If the pad gets a background tomorrow, every keeper must change too.

### Optimal

Write a small class that implements `Snapshot` and holds the pad that made it, the title and copied shapes. `save` copies the shapes in, `restore` checks the maker and copies them out. The keeper sees only `title()`, so the pad may change its inside freely.

```text
  the program                    «interface»
  keeps snapshots  ----------->   Snapshot
  by title               0..*     title()
       |                          ^      ^
       | save, restore            |      |
       v                          |      |
      Pad  - - - makes, opens - Sealed  Blank (the program's)
  draw, recolor                  owner pad
  picture                        copied shapes
```

## Writing The Solution

Make one `Pad`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) to save or restore n shapes and the extra space is O(n) for a snapshot.

Common mistake: Copying only the list. The new list still holds the same shape objects, and `recolor` changes them in both places. Copy the shapes too, or never change a shape and put a new one in its place.

**A snapshot is safe only if it is copied on the way in and on the way out.**
