## Problem

**Decide for every pushed file whether it follows the version on the server or was made beside it, and lose nobody's work.**

```text
Input             Output
8                 L1 saved map 1 gave 2
edit L1 map a,b   L1 has map:1:a,b
sync L1           L2 has map:1:a,b
sync L2           L1 saved map 2 gave 1
edit L1 map a,c   L1 has map:2:a,c
edit L2 map d,b   L2 copy map~L2~1 3 gave 1
sync L1           L2 has map:2:a,c map~L2~1:3:d,b
sync L2           L1 has map:2:a,c map~L2~1:3:d,b
sync L1
```

`L1` and `L2` both start from version 1. The push of `L1` makes version 2, so the push of `L2`, still based on 1, comes from the side. It becomes `map~L2~1`, and both laptops end with two files.

## Understand The Problem

- `base` is the whole test for a conflict. No clock is asked, since laptops' clocks are wrong.
- The one counter for the folder lets a laptop ask for its news with a single number.
- A delete is a change like any other: it gets a version and stays in the table.

> **Note:** Blocks are asked for before anything is decided. So a stored file never points to a block that the server lacks.

## Coming Up With The Solution

### Example 1: a lost answer

`L1` has version 4 and edits it to `x`. The push is stored as 5, but the line drops. `L1` syncs again without a new edit: the content is `x` already, so the answer is `same` with 5. Had it edited on to `y`, the push would say base 4 while the file is at 5. Version 5 was stored by `L1` itself, so `y` follows it and becomes 6.

**Why this example?** On a bad line answers get lost every day. A server that takes this for a conflict fills the folder with copies nobody needs.

### Brute force

Keep a diary of all changes and read it backwards for each file. That is right, but after 900 changes each answer may read 900 lines.

### Optimal

Keep one row for each name: version, laptop, blocks. Let one method store a change, so that no change can forget the counter or the author. Then write the rules as `if` lines in the order given. The copy's name is found by its content, and so a repeated push meets the copy it made before.

## Writing The Solution

Make one `Folder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(blocks) per push, O(files) per question for changes and the extra space is O(files + blocks).

Common mistake: Dropping the row of a deleted file. The laptop that has it hears nothing, keeps the file, and the next edit there brings it back to everyone.

**A server that cannot know which edit is right should notice the conflict and keep both.**
