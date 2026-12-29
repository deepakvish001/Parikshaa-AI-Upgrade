## Problem

**Let the seller change its factory while it runs, and take the open order along.**

```text
Input        Output
8            yes
want chair   yes
want table   wood-chair wood-table
order        yes
steel 10     no
want bed     steel-chair steel-table
order        2250
total        2250
close
```

After the change both pieces are steel: 630 and 1620 make 2250. The word `bed` is no piece, so nothing is added.

## Understand The Problem

- `Collection` makes a whole family. The seller holds one of them and can be given another.
- The pieces are results. What the customer wanted is the list of kinds, and that stays when the family changes.
- A change is all or nothing: no moment shows a wooden chair beside a cane sofa.

> **Note:** The factory comes from outside, through the constructor and `changeTo`. That is why it can be replaced.

## Coming Up With The Solution

### Example 1: a family of four that changes its mind

They want 2 chairs in wood, 1800 rupees. Steel without discount gives 700 and 700, so 1400. A collection without chairs is refused, and the total is still 1400.

**Why this example?** One change goes through and one does not, and the order is whole both times.

### Brute force

Keep the word wood or steel and find labels and prices with an `if`. It works for the 2 collections in the task. The program's collection numbers its pieces, and no `if` in the seller can know that.

### Optimal

Write `_make`, one method that turns a kind into the right call on a collection. `want` uses it with the present collection, `changeTo` with the new one, into a new list. Only after the last piece are the list and the collection put in place together. A closed order keeps its labels as they were.

```text
  Seller ---- present ----> «interface» Collection
  want, changeTo             makeChair, makeTable, makeSofa
  order, total                  ^          ^          ^
  close, closed                 |          |          |
     |                     Wood-      Steel-      the program's
     | 0..*                Collection Collection  own collection
     v                          |          |          |
  «interface» Piece <-----------+----------+----------+  makes
  label, price
```

## Writing The Solution

Make one `Seller`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) for a change, an order of p pieces and the extra space is O(p).

Common mistake: Replacing the pieces one by one in the old list. When the third piece is missing, the first two are already of the other family, and the order is mixed.

**Build the new state beside the old one, and swap only when it is complete.**
