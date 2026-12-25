## Problem

**Which context manager keeps a take's changes on success and takes them all back on an exception?**

```text
Input           Output
7               undo night
put lamp red    see lamp 1 red
soft night      lamp red
put lamp blue   total 1
put cape silk
cut
end
see lamp
```

In sample 1 the soft take `night` is cut, so the lamp list goes back to only `red` and the new cape box is removed.

## Understand The Problem

- A failed take restores the state from its own start, not from the start of the scene.
- A soft take stops the exception; a hard one passes it to the take around it.

> **Note:** the values are lists, and lists can change in place.

## Coming Up With The Solution

### Example 1: a kept inner take that is later undone

Box `sword` holds `x`. Open hard `a`, then soft `b`, put `y`, end `b`: it is kept, so the box is `x y`. Then `cut` inside `a`. Take `a` restores its own copy, which is `x`. The kept `y` is gone and the exception goes out, so the program logs `lost`.

**Why this example?** keeping is only as safe as the takes around it.

### Brute force

Keep a list of the changes that still count and replay it from the start whenever the props are needed. It is correct, but every look costs as much as all the changes before it.

### Optimal

`__enter__` copies the dict and each list. Each `Take` object has its own copy, so nesting works by itself: Python calls `__exit__` from the innermost outwards. On an exception, `clear` and `update` the original object, log `undo`, and return `soft`. On success return False and log `keep`.

## Writing The Solution

Make one `Take`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * size of the props) and the extra space is O(depth * size of the props).

Common mistake: `dict(props)` copies the boxes but not the lists, so an added item survives the undo.

**A snapshot is only as good as the depth of its copy.**
