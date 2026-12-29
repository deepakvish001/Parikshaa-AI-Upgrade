## Problem

**Hide the pages of a far, changing catalogue behind a walk that gives one item at a time.**

```text
Input      Output
9          bag
open 2     bag comb lamp end
put comb   1 2
put bag
put pen
put lamp
walk w 3
peek w
next w 4
asked
```

Page 1 is read by `peek` and gives `bag` and `comb`. `lamp` needs page 2. Then three items have been given, so the fourth `next()` returns `end` without a page.

## Understand The Problem

- The caller sees items; only the walk knows that pages exist.
- A page costs time, so the walk needs a reason for each one: nothing left to give, limit open, not the last page.
- Page numbers mean something only inside one version. After a change, page 3 may hold what was on page 2.

> **Note:** An iterator that stops at a change instead of guessing is called fail-fast.

## Coming Up With The Solution

### Example 1: a list of four, two on a page

The items are a, b, c, d and the walk has given a and b. Now a is dropped, so the pages are b c and d. Page 2 shows a new version, and the walk says `changed`. After `resume()` it reads b c, passes over b because it is not after b, and gives c.

**Why this example?** Skipping two items by count would have passed over b and c, and c would be lost.

### Brute force

Read every page when the walk starts and go over the list. With 2000 items and 1 on a page that is 2000 fetches for a caller who wants three items. A change is never seen.

### Optimal

The walk holds one page and its own place. One private method reads pages while there is nothing to give, no last page and no change. `peek()` turns its result into a word, and `next()` only moves on. The first page fixes the version. `resume()` clears all that belongs to the old version and keeps the last name given and the items still allowed.

```text
   Catalogue ------ walk(limit) ------> CatalogueWalk
       |                                peek, next, resume
       |                                  | one page, place
       v                                  | version, last name
   «interface» Source <----- fetch -------+ items still allowed
   fetch(number)
       ^    \
       |     +---- returns ----> Page
   ShopSource                    items, version, last
   (the program's, counts the pages)
```

## Writing The Solution

Make one `Catalogue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a step, one fetch for each page needed and the extra space is O(size) for a walk.

Common mistake: Reading the next page as soon as one is empty, or once more to find out that nothing is left. The names are right, but the page was not needed, and the change is reported too early.

**Fetch when you are asked, and remember your place by name, not by number.**
