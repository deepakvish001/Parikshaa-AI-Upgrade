## Problem

**How do you call a list of listeners correctly while they are changing that very list?**

```text
Input           Output
2 6             yes
0               yes
0               1 1 poha
on 1 1 1        1 2 poha
once 1 1 2      done 2
emit 1 1 poha   1 1 dal
emit 1 1 dal    done 1
off 1 1 2       no
off 2 1 1       no
```

In sample 1 both students hear `poha`. Student 2 subscribed with `once`, so it is gone before `dal`, and only student 1 is called.

## Understand The Problem

- The copy taken at the start decides who can be called by this emit.
- The live list decides who of them is still allowed.

> **Note:** a listener added again is a new subscription.

## Coming Up With The Solution

### Example 1: leaving in the middle

A list holds `p`, `q`, `r`. While `p` runs it removes `q` and adds `z`. The copy is `p, q, r`. `q` is no longer in the live list, so it is skipped; `r` runs; `z` is not in the copy and waits.

**Why this example?** one call shows both rules at once.

### Brute force

Copy an array on every emit and search the live array before each call. It works for small lists, but a search by function alone cannot tell an old subscription from a new one.

### Optimal

Keep a `Map` per event from the function to a fresh record. The map keeps the order of adding and refuses duplicates. `emit` copies the entries, and before each call compares the record now in the map with the copied one. A `once` entry is deleted before its call, so a nested `emit` cannot run it again.

## Writing The Solution

Make one `NoticeBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * s) and the extra space is O(s).

Common mistake: walking the live list, or removing a `once` listener after its call.

**Copy first, check the record, and remove `once` before calling.**
