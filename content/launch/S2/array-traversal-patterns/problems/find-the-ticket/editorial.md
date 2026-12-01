## Problem

**We get a board of `n` coupon numbers, which can repeat, and `q` called numbers. For each one, a function `findTicket(a, x)` must return the position of the first coupon with that number, or `-1` if there is none.**

```text
Input                       Output
6                           2
402 715 388 715 120 905     1
3                           -1
715
402
999
```

`715` is at positions 2 and 4, so the first is `2`. `402` is at position `1`. Nobody has `999`, so `-1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a search, always ask two things: "which match if there are several?" and "what do I return if there is none?"

Let's break the statement into its **key parts**:

- We get the board `a` once, and then **many** called numbers. Each one is a separate search.
- We must **return a position**, counted from 1. Box `i` is position `i + 1`.
- If a number is on the board **more than once**, we want the **first** one.
- If the number is **not there**, we return **-1**, not 0. This is important: 0 looks like an answer.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int findTicket(const vector<long long>& a, long long x) {
    // walk the boxes; on a match, return its position
    return -1;  // reached only when nothing matched
}
```

We don't know the loop yet. But we know what goes in (the board and one number), what comes out (a position or `-1`), and that `-1` belongs at the very end.

### Questions about the board

- Can the board be empty? **No**. At least 1 coupon.
- How long? **Up to 2000.**
- Can numbers repeat? **Yes**.
- Is it sorted? **No**. Coupons are in the order they were sold.

### Questions about the called numbers

- How many? **Up to 2000.**
- Can a called number be missing from the board? **Yes**.
- Can the same number be called twice? **Yes**. Answer it each time.

> **Note:** "Is it sorted?" matters for every search. Sorted data allows a much faster search that a later chapter teaches; unsorted data means we walk.

### Questions about the output

- One line per called number. Each line is from `1` to `n`, or `-1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
402 715 388 715 120 905,  x = 715   ->  2
```

**Why this example?** The number appears twice. It checks that we stop at the first one.

```text
402 715 388 715 120 905,  x = 999   ->  -1
```

**Why this example?** The number is missing. We must check all six boxes before we say so.

```text
402 715 388 715 120 905,  x = 402   ->  1
```

**Why this example?** The match is in box 0. The loop must start at index 0, and the answer is position 1, not 0.

We will use the first sample for the hand run: three searches on the same board, one in the middle, one at the front, one missing.

Some observations:

- The board is not sorted, so the number can be in any box. In the worst case we look at all `n` boxes.
- Walking from box 0, the **first** box that matches is the first coupon. If we stop right there, repeats later on can never confuse us.
- "Not found" can only be decided **after** the last box.

### Brute force

A direct idea: for every called number, collect all positions that hold it, then print the smallest.

```python
places = [i + 1 for i in range(n) if int(a[i]) == int(x)]
print(min(places) if places else -1)
```

This is correct. But it always walks the whole board, even when the number is in box 0, and it builds a list of matches we mostly throw away.

### Optimal

We use **linear search** from the lesson: walk from box 0, and return the moment we find `x`.

```python
def find_ticket(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i + 1
    return -1
```

Let's run it by hand on the board `402 715 388 715 120 905`, starting from index 0:

- `x = 715`: `i = 0`, `402 == 715`? No. `i = 1`, `715 == 715`, yes: return `1 + 1 = 2`. Box 3 also holds `715`, but we never get there.
- `x = 402`: `i = 0`, `402 == 402`, yes: return `1`.
- `x = 999`: `i = 0` to `i = 5`, no box matches. The loop ends, and only now we return `-1`.

The answers are `2`, `1`, `-1`.

A wrong turn worth seeing: we forget to stop, and write `pos = i + 1` on every match. For `715` the walk goes on to box 3 and we return `4`, the **last** coupon. **Lesson: return at the first match when the problem wants the first one.**

A second wrong turn: we write `else return -1;` inside the loop. For `715`, box 0 does not match, so we return `-1` at once, without looking at box 1. **Lesson: the -1 goes after the loop, because "not there" needs every box checked.**

A third slip is returning `0` for "not found". The harness prints `0`, but the answer must be `-1`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop start at box `0` and run while `i < n`? Yes.
- Do we return `i + 1` immediately on a match? Yes.
- Is `return -1` after the loop, not inside it? Yes.
- Do we compare `a[i] == x`, with two `=`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in deciding where the two `return`s go.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which box each search looks at, and where it stops.

[[visual:find-ticket-dry-run]]

### What is the time complexity?

One search looks at up to `n` boxes, so it is `O(n)`. With `q` searches the time complexity is `O(n · q)`, at most `2000 · 2000 = 4 · 10^6` comparisons, which is fast in every language.

### What is the space complexity?

`O(1)` extra: just the loop index.

### Interesting observations

- An early `return` is a free `break`: it ends the loop and the function together.
- The position of `return -1` is the whole difference between a correct search and a search that gives up after one box.
- To find the **last** match instead, walk from the end, or keep walking and remember the latest `i`.

### Common mistakes

- Keeping the last match instead of the first.
- Returning `0` when the number is missing.
- `else return -1` inside the loop.
- Returning the box `i` instead of the position `i + 1`.

### Edge cases our tests check

One coupon found and not found, two equal coupons, every coupon equal, a match in the first box and in the last box, numbers called many times, every called number missing, and boards of `2000` coupons with `2000` searches.

### Interview follow-ups

- "Now there are 10^5 coupons and 10^5 searches." `O(n · q)` becomes `10^10`, too slow. Sort a copy with positions and use binary search, or store each number's first position in a hash map.
- "Return how many coupons carry the number." Do not stop: count every match instead.

**Reflection links a new idea to an old one: linear search is the plain loop over an array, with one early exit and one answer for "not there".**
