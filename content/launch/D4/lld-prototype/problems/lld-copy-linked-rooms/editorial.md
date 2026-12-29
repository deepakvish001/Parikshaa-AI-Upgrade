## Problem

**Copy a part with all it leads to, and keep the shape of the links.**

```text
Input          Output
7              hall:2 kitchen:1
room hall      no
room kitchen
link 1 2
link 2 1
copy 1 1
walk 3
same 1 3
```

The hall and the kitchen point to each other. So do their copies, and neither copy points to an old room.

## Understand The Problem

- What a part is and what it points to are two things: `blank()` gives the first, the copier adds the second.
- Two parts are the same only if they are the same object. A label says nothing about that.
- The memory lives as long as the copier, so two calls can share parts.

> **Note:** Such a memory from old to new is also called an identity map.

## Coming Up With The Solution

### Example 1: a shop with one shared lift

`shop` and `cellar` both point to the lift `goods`, and the lift points to `shop`. The copier writes down a blank for `shop`, then takes its link: a blank for `goods`. From `goods` it comes to `shop` again and finds the copy, so the circle closes. When `cellar` is copied later, the lift's copy is found too.

**Why this example?** It has a circle and a shared part, and a second call.

### Brute force

Let each part clone all parts behind its links. That is fine for a tree. A shared part is copied once for each way to it, and a circle calls itself for ever.

### Optimal

`Copier` holds a map from old object to copy. If a part is unknown, it makes a blank, stores it at once and puts the old part on a list. The loop takes parts off the list and links copy to copy. Each part is made once and each link followed once. The copier knows only `Part`, so the lift needs no extra line, and the memory is not spread over the rooms.

```text
   Copier ----------------------> «interface» Part <--.
   copy(part)                     label, rename       | links
   memory: old part -> its copy   links, link(part) --'
                                  blank()
                                    ^        ^
                                    |        |
                                  Room      Lift (the program's)
                                  0..* links  0..1 link

   hall <--> kitchen     copy     hall' <--> kitchen'
      \      /          ----->        \      /
       store                           store'
```

## Writing The Solution

Make one `Copier`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + l) for p parts and l links and the extra space is O(p).

Common mistake: Storing the copy only when it is complete. In a circle it is needed before that, and the copier comes back to the same part without end.

**First remember the copy, then follow the links.**
