## Problem

**Which container lets you find, add, remove and also give the next name in dictionary order?**

```text
Input        Output
7            meena
1 meena 40   0
1 arun 30    2
4 arun       yes
2 ravi       meena
5
3 arun
4 a
```

`meena` is the first name after `arun`. Asking about `ravi` gives `0` and writes nothing, so `people` says `2`. Once `arun` is gone, the name after `a` is `meena`.

## Understand The Problem

- `after` wants a name strictly larger than the word.
- The word may be absent from the book.
- Dues can grow past what an `int` holds.

> **Note:** the request for the next name decides the container, not the lookups.

## Coming Up With The Solution

### Example 1: walking the book

Put `bala`, `dev` and `chitra` in a `map`; it keeps them as `bala`, `chitra`, `dev`. `upper_bound("bala")` points at `chitra`. `upper_bound("c")` also points at `chitra`, and `upper_bound("dev")` is `end()`, so the answer is `none`.

**Why this example?** `lower_bound("bala")` would have answered `bala` itself.

### Brute force

Use `unordered_map` and, for `after`, read all names and keep the smallest larger one. Each such call costs the size of the book, so `30000` names and `30000` calls make about nine hundred million comparisons.

### Optimal

A `map` is a balanced tree, sorted by key. `eat` is `book[name] += rupees` with a `long long` value. `dues` uses `find` so that nothing is inserted. `pay` uses `erase`, which returns how many keys it removed. `after` is `upper_bound(word)`, the first key greater than the word. Every call costs a logarithm. An `unordered_map` plus a `set` of names also works; one `map` is simpler.

## Writing The Solution

Make one `MessBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: picking `unordered_map` because it is "faster", and then scanning it.

**Choose the container by the hardest question you must answer.**
