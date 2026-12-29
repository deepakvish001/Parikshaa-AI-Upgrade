## Problem

**Give every reader of one shelf a place that nobody else can move.**

```text
Input            Output
9                gita
add hall gita    atlas
add hall atlas   no
walk asha hall   none
next asha        gita
next asha
more asha
next asha
restart asha
next asha
```

Asha goes past both books, so `more` is `no` and `next` is `none`. `restart` sets her place to 0, and `gita` comes again.

## Understand The Problem

- A shelf has one list of books, but there are as many places as readers.
- `fork()` must make a new object. Two names for one walk are still one place.
- A walk looks at the living list, so new books need no message to the readers.

> **Note:** This is the reason the iterator pattern keeps the position outside the collection.

## Coming Up With The Solution

### Example 1: two friends at one shelf

The shelf holds a, b, c. The first reader takes a and b, the second takes a. Their places are 2 and 1. A fork of the first starts at 2 and takes c, so its place is 3. The first is still at 2 and also gets c.

**Why this example?** Three places on one list show that a single number in the shelf can never be enough.

### Brute force

Copy the list for every reader. The readers are apart, but each start costs up to 30 steps here and far more on a long shelf, and a book added later is missed.

### Optimal

`BookWalk` holds a reference to the shelf's list and one number. `next()` reads at that number and adds one. `fork()` passes the same list and the number of this moment to a new object. `Bookshelf` has no idea how many readers there are, and it needs none.

```text
     Bookshelf ------- makes ------> BookWalk
     add(title)                      hasNext, next
     walk()                          restart, fork
         |                            |  place (its own)
         | owns                       |
         v                            |
     list of titles <--- looks at ----+

     reader asha: place 3      reader ravi: place 0
```

## Writing The Solution

Make one `Bookshelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for each call and the extra space is O(1) for a walk.

Common mistake: Keeping the current place as a field of `Bookshelf`. One reader works well. With two, or with a loop inside a loop, they push each other along and books are skipped.

**One collection may have many walks, so the place belongs to the walk.**
