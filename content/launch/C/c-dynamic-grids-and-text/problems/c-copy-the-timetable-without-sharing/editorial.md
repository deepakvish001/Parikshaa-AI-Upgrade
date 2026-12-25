## Problem

**How do you copy an array of strings so that the copy and the original never affect each other?**

```text
Input       Output
2 3         old
drama       drama
quiz        yuiz
set 1 1 x   new
old 2 1 y   quiz
swap 1 2    xrama
```

The copy turns `drama` into `xrama` and swaps its two rows, giving `quiz`, `xrama`. The `old` change makes `quiz` into `yuiz` only in the first timetable.

## Understand The Problem

- A timetable is `n + 1` blocks: one of pointers and one for each word.
- `swap` moves pointers, `set` writes letters; both happen in the copy.
- The program frees both timetables, so no block may belong to both.

> **Note:** `copy = rows` copies one address and nothing else.

## Coming Up With The Solution

### Example 1: a shallow copy that looks fine

Take rows `kite` and `drum`. Copy only the two pointers into a new array. Swapping in the new array looks right, because the two arrays are separate. Now change the first letter of the copy's `kite` to `b`: the original says `bite` too, since both pointers lead to the same letters.

**Why this example?** swapping alone would not catch the mistake, writing a letter does.

### Brute force

Allocate a block for every row and copy the letters in a loop up to and including the zero byte. It is correct and does the same work as `strcpy`.

### Optimal

Allocate `n` pointers. For every row allocate `strlen(rows[i]) + 1` bytes, the extra one for the zero byte, and copy the word there. To free, release every row first and the pointer array last, because after freeing the array you can no longer reach the rows.

## Writing The Solution

Read the input, call `copyTimetable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total letters + q) and the extra space is O(total letters).

Common mistake: allocating `sizeof(rows[i])` bytes, which is the size of a pointer and not the length of the word.

**A deep copy makes a new block for every block of the original.**
