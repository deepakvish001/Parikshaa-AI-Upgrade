## Problem

**How do you write an iterator by hand that is told when its reader stops early?**

```text
Input     Output
3 3       open
5 7 9     stopped 2
take 2    got 2 12
all       open
first 1   finished 3
          got 3 21
          open
          stopped 1
          got 1 5
```

The loop breaks after 5 and 7, so `stopped 2` is logged. The spread reads all three and then gets done, so it logs `finished 3`. One name takes only 5.

## Understand The Problem

- `return` is called by the language only while the iterator has not said done.
- A destructuring asks exactly once for each name, and not once more.
- Two iterators of one shelf do not share anything.

> **Note:** by hand, `return` may be called on a closed iterator, and it must stay silent.

## Coming Up With The Solution

### Example 1: as many names as items

Shelf 2 and 3, and `const [a, b] = shelf`. The language opens the shelf, asks twice and gets 2 and 3. No third `next` happens, so the iterator does not know the shelf is empty. It is not done, therefore `return` is called and `stopped 2` is logged.

**Why this example?** the same two items end as `finished 2` with a spread.

### Brute force

Copy the items for every iterator and take them off the front with `shift`. It is correct, but every `shift` may move the whole array, which is wasted work.

### Optimal

`[Symbol.iterator]()` is a factory. Each call creates its own `at` and `closed`, logs `open` and returns an object with `next` and `return`. `next` gives an item while the iterator is open and one is left; otherwise it closes it once and logs `finished`. `return` closes it once and logs `stopped`. A generator would not do: one that never started runs no code when it is closed.

## Writing The Solution

Read the input, call `openShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * q) and the extra space is O(1).

Common mistake: keeping the position outside `[Symbol.iterator]`, so readers disturb each other.

**If your iterator holds something, give it a `return`.**
