## Problem

**Build a stack on top of a list-like class without letting anyone use it as a list.**

```text
Input             Output
9                 yes
new mess 3        yes
push mess 7       no
many mess 2 4 9   9 4 7
push mess 5       9
show mess         4
pop mess          1
top mess          2
room mess
size mess
```

Three plates fill the stack and a fourth is refused. `fromTop` reads the pile from the top: 9, 4, 7.

## Understand The Problem

- `Shelf` can do more than a stack may do, and that is the trouble.
- `pushAll` and `moveTo` do everything or nothing, so they look at the room first.
- `pushed` counts each plate once, however it came.

> **Note:** Extend a class when the child can honestly do everything the parent does. A stack cannot: it must refuse `insertAt`.

## Coming Up With The Solution

### Example 1: a stack of 2 that extends `Shelf`

Push 5, then call `insertAt(0, 8)` and `insertAt(0, 3)`. All are methods of the parent, so they run. Now three plates lie in a stack of 2, and `pushed` says 1.

**Why this example?** The limit and the count were right in `push`, and nobody had to pass through `push`.

### Brute force

Extend `Shelf` and write only what is missing. It is the shortest code, and every rule of the stack now has a side door.

### Optimal

Hold a private `Shelf` and use its last place as the top. `push` is the only door in: it checks the room and counts. `pushAll` and `moveTo` check that all fit and then use `push`, so limit and count are written once. `moveTo` needs only `room` and `push` of the other stack.

```text
   PlateStack ---------------------> Shelf
   push, pushAll, pop, top    has a  add, insertAt
   size, room, pushed                removeAt, get, size
   fromTop, moveTo
        |
        | moveTo(other, count)
        v
   another PlateStack (used only through push and room)

   NOT:  PlateStack extends Shelf
```

## Writing The Solution

Make one `PlateStack`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for push and pop, O(k) to put on or move k plates and the extra space is O(n).

Common mistake: Counting in `pushAll` and again in `push`, which it calls. Count where the plate goes in, and nowhere else.

**Inherit when it is one, hold it when you only need one.**
