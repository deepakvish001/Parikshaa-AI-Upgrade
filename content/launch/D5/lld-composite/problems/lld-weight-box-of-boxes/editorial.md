## Problem

**Let a box tell its weight, whatever is in it and however deep.**

```text
Input            Output
7                440
box big 100      340
box small 40
item book 300
put book small
put small big
weight big
weight small
```

The small box answers 40 + 300 = 340. The big box adds that answer to its own 100 and gets 440.

## Understand The Problem

- `Packable` is a promise: whoever has `weight()` can be packed.
- A box is a `Packable` too, so it fits into another box with no special case.
- Things may arrive or grow heavier later, so the weight is worked out when it is asked.

> **Note:** This is the Composite pattern: a single thing and a group of things answer the same question.

## Coming Up With The Solution

### Example 1: a parcel for the hostel

A box of 50 grams holds a tiffin of 200 and a second box of 30. It weighs 280. Now a pen of 10 goes into the second box. That box answers 40, and the outer one 50 + 200 + 40 = 290.

**Why this example?** The outer box was not told about the pen. It only asked again.

### Brute force

Keep one list of items and one list of boxes, with a loop for each. It works for two kinds. The bottle fits into neither list, and every new kind opens `Box` again.

### Optimal

Keep one list of `Packable`. `weight()` starts with the box's own grams and adds the answer of each thing. An inner box does the same work for its own part, so the depth takes care of itself. No class is named anywhere in `Box`.

```text
       «interface»
        Packable <-----------+
        weight()             | 0..*
       ^    ^    ^           |
       |    |    |           |
    Item   Box  Bottle (the program's)
            |                |
            +-- put(thing) --+
```

## Writing The Solution

Make one `Box`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a question and the extra space is O(n).

Common mistake: Adding the weight to a sum inside `put`. It is right only as long as nothing changes afterwards. An inner box that is filled later, or a bottle that gets water, makes the sum old.

**If the group answers like its parts, a group inside a group costs nothing extra.**
