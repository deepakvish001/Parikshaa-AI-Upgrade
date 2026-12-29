## Problem

**Keep a tree of sections and paragraphs whose numbers are right after every change.**

```text
Input               Output
9                   yes
section intro -     yes
section plan -      yes
para why plan       yes
section cost plan   yes
section team -      1:intro 2:plan 2p1:why 2.1:cost 3:team
outline             yes
move team plan 2    2.2
number team         2p1
number why
```

The outline shows `2p1` before `2.1`, because paragraphs come first. After the move, `team` is the second section in `plan` and has the number `2.2`.

## Understand The Problem

- A section owns its inner parts: when it moves or goes, they go with it.
- Sections and paragraphs are counted apart, so each section has two lists.
- A refused `move` must leave no trace. All checks come before the first change.

> **Note:** A number is no property of a section. It says where the section stands.

## Coming Up With The Solution

### Example 1: a small report

The top holds `x` and `y`, and `y` holds `z`, so `z` is `2.1`. We move `y` to place 1. Nobody touches `z`, and it now answers `1.1`.

**Why this example?** The part that changed its number is not the part that was moved.

### Brute force

Store the number as text and write all of them again after each change. It works if you never forget it, but every new method must remember it as well.

### Optimal

Each part knows its `parent`. A section answers with the parent's number, a dot and its place; a paragraph with the parent's number, a `p` and its place. `home_in` tells in which list a part of its sort lives, so `add`, `move` and `remove` need no `if` on the sort. For the last check of `move`, climb from the target to the top: if you meet the moved section, refuse.

```text
   Document <*>----> Section (the top, without a number)
   parts by name        |
                        |   Part: name, parent, number()
                        |     ^            ^
   Section <*>----> Section   |            |
           <*>----> Paragraph-+    Section-+

   number of a section   = number of its parent + "." + place
   number of a paragraph = number of its parent + "p" + place
```

## Writing The Solution

Make one `Document`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a question and the extra space is O(n).

Common mistake: Counting `place` while the part still stands in the list. A move down inside one section then lands one place too early.

**Do not store what the structure already tells you.**
