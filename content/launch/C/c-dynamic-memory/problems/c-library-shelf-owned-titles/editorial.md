## Problem

**Which functions keep a shelf of titles and a backup that share no memory?**

```text
Input      Output
6          maps gita 4
1 gita     atlas atlas 4
1 atlas    held 0
4
2 0 maps
5 0
5 1
```

After the copy there are four title blocks, two for each list. Renaming title 0 on the shelf swaps one block for another, so the backup still reads `gita` and the count stays 4.

## Understand The Problem

- `main` reuses its input buffer, so a stored pointer to it would change later.
- Each title block has exactly one owner and is freed exactly once.
- The backup is replaced, not extended, on every copy.

> **Note:** the pointer list and the titles are different blocks; freeing the list does not free the titles.

## Coming Up With The Solution

### Example 1: rename after a backup

Add `pen`: the shelf owns one block. Copy: the backup owns a second block with the same letters. Rename to `ink`: make the new block, free the old `pen` of the shelf. The backup's `pen` is untouched. Two title blocks are held.

**Why this example?** it shows that equal text can live in two blocks with two owners.

### Brute force

Rebuilding every title after each change is safe, but with 60000 adds it makes billions of blocks.

### Optimal

Write one helper that copies a string into a new block. Add and rename use it; remove frees one title and moves the last pointer into the hole, which moves ownership without copying. Copy first frees the old backup, then adds a fresh copy of every title.

## Writing The Solution

Read the input, call `shelf_copy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) plus the copies and the extra space is O(n).

Common mistake: forgetting to free the old title on rename or remove, or adding to a backup that still holds old titles; the held count shows it.

**Copy the text when two owners are needed, move the pointer when only the place changes.**
