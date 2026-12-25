## Problem

**How do you hand out a list that follows the shelf, and another one that never moves?**

```text
Input          Output
7              2 globe
add atlas      1 -
photo          yes
add globe      1 atlas
now 2
old 1 2
remove atlas
old 1 1
```

The window is read after `globe` arrived, so it has two titles. Photo 1 was taken before that, so it has one title, even after `atlas` is removed.

## Understand The Problem

- `window()` is called once, so what it returns must keep working for the whole run.
- Both lists must throw when somebody tries to add to them.

> **Note:** Read-only is not the same as unchanging.

## Coming Up With The Solution

### Example 1: one book leaves

Put `pen` and `ink` on the shelf and take a photo. The window and the photo both read `pen, ink`. Now remove `pen`. The window reads `ink`, because it looks into the shelf's own list. The photo still reads `pen, ink`, because it has its own storage. Trying to add through either of them throws.

**Why this example?** the two lists were equal at first and differ after one change.

### Brute force

Keep a separate list just for the window and repeat every add and remove on it. It works, but it doubles the storage and the code, and one method that forgets the second list makes the window lie.

### Optimal

`Collections.unmodifiableList(books)` creates a small wrapper. Reading goes straight to `books`, writing throws. It costs O(1) and stays up to date by itself. `List.copyOf(books)` copies the elements into a new unchangeable list, which costs O(n) once and is then independent. Give the wrapper to people who must see the present, and the copy to people who must remember the past.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(q * n).

Common mistake: returning the wrapper from `photo()`, so old photos change with the shelf.

**A view looks, a copy remembers.**
