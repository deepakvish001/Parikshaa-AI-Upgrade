## Problem

**Let a counter use its stock directly, with the same answers as before and as few calls as possible.**

```text
Input           Output
6               sold
put a soap 8    6
put b soap 3    3
sell 1 soap 2
left 1 soap
use 1 b
left 1 soap
```

Eight pieces minus two are six. Then the counter gets stock `b`, and the next question goes there, so the answer is 3.

## Understand The Problem

- What the callers see must stay: the words, their order, and 0 for an unknown item.
- What they do not see may change: how many classes a call goes through.
- The stock is shared, so a count is only true at the moment it is asked.

> **Note:** A layer earns its place when it decides or hides something. These two hid only that nothing happened in them.

## Coming Up With The Solution

### Example 1: a school shop with two rooms

Room `a` has 12 pens. Selling 12 answers `limit` without a call. Selling 10 asks once and changes once, and 2 are left. Selling 3 asks once and answers `short`. That makes 2 counts and 1 change.

**Why this example?** Each way through `sell` costs a different number of calls.

### Brute force

Leave the layers and teach each one the new needs: `useStock` in three classes, and a question that answers "known" and "enough" together, passed on twice.

### Optimal

Look for the lines in the middle that decide something. There are two, the limit and the 0. Move them into `Counter`, let it call the stock, and delete the layers. Now one field holds the stock, so changing it is one assignment. One local variable holds the count, so one question is enough.

```text
  before:  Counter --> StockService --> StockGateway --> Stock
             |                                             ^
             +---------------------------------------------+

  after:   Counter ----------------> «interface» Stock
           left, sell, restock       count(item)
           useStock                  change(item, by)
                                           ^
                                           |
                                    Shelf (the program's)
```

## Writing The Solution

Make one `Counter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1).

Common mistake: Deleting the layers without reading them. The limit of 10 disappears, and nobody notices until somebody buys fifty.

**Before you remove a layer, find the one line in it that does something.**
