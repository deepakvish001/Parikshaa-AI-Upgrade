## Problem

**Which single class can serve as a pile of plate numbers and as a pile of name chits?**

```text
Input    Output
6        7
P 7      12
P 12     asha
W asha   1 0
LP 2
TP
TW
```

The plates are `7` then `12`, so `12` is on top and depth 2 is `7`. The two takes remove `12` and `asha`, each from its own pile. One plate is left.

## Understand The Problem

- `T` stands for `Integer` in one object and for `String` in the other.
- `pop` changes the pile, `look` does not.
- Every object needs its own list, so the list is not `static`.

> **Note:** depth counts from the top, not from the floor of the pile.

## Coming Up With The Solution

### Example 1: a small chit pile

Push `om`, `jai`, `sia` in this order. The list is `om, jai, sia`, with `sia` on top. `look(1)` is at index `3 - 1 = 2`, so `sia`. `look(3)` is at index `0`, so `om`. `look(4)` asks for more than there is, so `null`. `pop` removes `sia`, and now `look(1)` is `jai`.

**Why this example?** it shows the top, the bottom and a depth that is too large.

### Brute force

Keep the top at index `0`. It is correct, but every push and pop moves all other items, which can cost two hundred million moves in the worst case.

### Optimal

An `ArrayList<T>` adds and removes at its end in one step and grows by itself. The top is the last index. For depth `d` in a list of `n` items the index is `n - d`. Return `null` before touching the list when it is empty or too short. The compiler now checks that only names go into the chit pile, and `pop` gives a `String` without any cast.

## Writing The Solution

Make one `Pile`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: writing the list as a `static` field, which makes all piles share one list and mixes plates with chits.

**A type parameter lets you write the pile once and use it for every kind of item.**
