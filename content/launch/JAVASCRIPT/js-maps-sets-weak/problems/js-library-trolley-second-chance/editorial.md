## Problem

**Which books fall off a trolley of limited width when the oldest goes first, but a star saves a book once?**

```text
Input     Output
5 7       none
put 1 2   none
put 2 2   yes
star 1    2
put 3 2   -1
read 2    2
read 3    1 3
put 4 5   4
```

When book 3 arrives the front book 1 has a star, so it is saved and book 2 falls. The line is then 1, 3, and the wide book 4 pushes off both.

## Understand The Problem

- Books have different widths, so one `put` may drop many.
- `read` and `put` move a book to the end; `star` does not.
- A book wider than `limit` changes nothing.

> **Note:** each star is removed when it saves its book, so the loop always ends.

## Coming Up With The Solution

### Example 1: everyone has a star

Width 2, books 1 and 2 of width 1, both starred. Putting book 3 takes book 1: star off, to the end. Then book 2: star off, to the end. Then book 1 again, now plain, and it falls. The line is 2, 3.

**Why this example?** stars delay a fall, they do not stop it.

### Brute force

Keep an array, front first. Search it for every code, remove from the middle and add the widths again each time. Right, but each command costs as much as the number of books.

### Optimal

Keep a `Map` from code to width and star, plus the used width. The order of the Map is the line. Moving a book means `delete` then `set`. The front is the first entry. Lift off an old copy before making room, but only after you know the new width fits the trolley.

## Writing The Solution

Make one `Trolley`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) on average and the extra space is O(n).

Common mistake: calling `set` on an old key and thinking it moved; it stays in the same place.

**In a Map, to move something to the end, delete it first.**
