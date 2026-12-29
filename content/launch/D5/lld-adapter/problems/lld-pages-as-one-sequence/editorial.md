## Problem

**Read pages as one sequence, in a class that is still the old reader, and load as little as possible.**

```text
Input                            Output
6                                6
open bus 2 6 b1 b2 b3 b4 b5 b6   b1
size bus                         b2 b3 b4 b5
get bus 0                        none
take bus 1 4                     b3 b4
get bus 6
page bus 2
```

Six items lie on three pages of two. Place 1 is the second item of page 1, and four items from there reach page 3.

## Understand The Problem

- Place `p` is on page `p / size + 1` at position `p % size`.
- `size()` needs one page only, because all the others are full.
- The old program gets the same object and must notice nothing.

> **Note:** This is a class adapter: it is an old reader by inheritance, where an object adapter would hold one.

## Coming Up With The Solution

### Example 1: a library list

Pages of 3 and 5 books: `r s t`, then `u v`. `get(4)` loads page 2 and gives `v`. `size()` finds page 2 kept and gives 3 + 2 = 5. `take(2, 2)` needs places 2 and 3, loads only page 1 and gives `t u`.

**Why this example?** Each step uses a page that the step before has kept.

### Brute force

Load all pages in the constructor into one list. The answers are right, and a person who wanted the first item has waited for every page.

### Optimal

One private method gives a page and loads it only the first time. `take` walks over its places, cut at the end of the last page, and copies items to a new list. `get` is a `take` of one. The inherited methods stay untouched, so the old program sees what it always saw.

```text
   the old program          the new program
         |                        |
         v                        v
    PageReader               «interface» Rows
    pageSize, pageCount      size, get, take
    loadPage                      ^
         ^                        |
         |  inherits              |  implements
         +------- PagedRows ------+
                  kept: page number -> items
```

## Writing The Solution

Make one `PagedRows`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(count) for a take and the extra space is O(k) at most.

Common mistake: Overriding `loadPage` so that it keeps pages. It saves a method, and it changes the class for people who never asked for it.

**Inherit to be the old thing, add methods to be the new one, and change nothing in between.**
