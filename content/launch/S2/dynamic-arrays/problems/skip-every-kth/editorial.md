## Problem

**A row of `n` books lies on a desk. Counting from 1, every `k`-th book goes to repair. Write a function `skipEveryKth(v, k)` that returns a new list with the books that stay, in their order.**

```text
Input                    Output
7 3                      5
41 8 15 23 4 16 42       41 8 23 4 42
```

Positions 3 and 6 are multiples of 3, so the books `15` and `16` go to repair. The other five books go back in the same order.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. One small answer, like "are positions counted from 0 or from 1?", can change a whole line of your code.

Let's break the statement into its **key parts**:

- We get `n` book codes in one row, and a step `k`.
- **Positions start at 1.** The first book is at position 1, not 0. This is important, because our boxes start at 0.
- A book goes to repair when its position is a **multiple of `k`**: `k`, `2k`, `3k`, and so on.
- We **return a new list**. The row `v` itself is not changed.
- We print the size of the new list, then its values.

Here is the shape of the function before any logic:

```cpp
vector<long long> skipEveryKth(const vector<long long>& v, int k) {
    vector<long long> kept;
    // add every book that stays
    return kept;
}
```

We do not know the body yet, but we know what goes in (a list and a number) and what comes out (a new list of unknown size).

### Questions about the row

- Can the row be empty? **No**, `n` is at least 1.
- Can two books have the same code? **Yes.** They are still two books, each with its own position.
- How big can a code be? **Up to 10^6.**

### Questions about k

- Can `k` be 1? **Yes.** Then every position is a multiple of 1, and every book goes.
- Can `k` be bigger than `n`? **Yes.** Then no position reaches `k`, and every book stays.

> **Note:** "How many values will the answer have?" Here the answer is "we don't know until we look". That is the sign for a dynamic list: start empty and push.

### Questions about the output

- The count first, then the codes on one line.
- If nothing stays, the second line is empty.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 3:   41 8 15 23 4 16 42   ->   41 8 23 4 42
```

**Why this example?** It is a normal case with two removals, and the last book stays, so we can check that the loop does not stop early.

```text
k = 1:   9 9 2 9 2   ->   (nothing)
```

**Why this example?** Every book goes. The answer list is empty, so the output has an empty second line.

```text
k = 5:   6 7 8   ->   6 7 8
```

**Why this example?** `k` is bigger than `n`, so nothing is removed. The answer is a copy of the row.

We will use the first example for our hand run. It has removals in the middle and books that stay at both ends.

Some observations:

- Whether a book stays depends **only on its own position**, not on the other books.
- Box `i` holds the book at position `i + 1`.
- So the test for "goes to repair" is `(i + 1) % k == 0`.

### Brute force

A direct idea: first write down the bad positions `k, 2k, 3k, ...` in a set. Then walk all positions from 1 to `n` and copy the ones that are not in the set.

```python
marked = set()
pos = k
while pos <= n:
    marked.add(pos)
    pos += k
kept = [v[p - 1] for p in range(1, n + 1) if p not in marked]
```

It is correct, but it builds a second structure just to answer a question that one `%` can answer at each position.

### Optimal

Let's walk the row once and decide each book on the spot. Start from index 0:

- `i = 0`, position 1. `1 % 3 = 1`, not 0. Keep `41`. kept = `41`.
- `i = 1`, position 2. `2 % 3 = 2`. Keep `8`. kept = `41 8`.
- `i = 2`, position 3. `3 % 3 = 0`. Skip `15`.
- `i = 3`, position 4. Keep `23`. `i = 4`, position 5. Keep `4`.
- `i = 5`, position 6. `6 % 3 = 0`. Skip `16`.
- `i = 6`, position 7. Keep `42`. kept = `41 8 23 4 42`, size 5.

```python
def skip_every_kth(v, k):
    kept = []
    for i in range(len(v)):
        pos = i + 1
        if pos % k == 0:
            continue
        kept.append(v[i])
    return kept
```

A wrong turn worth seeing: "remove the bad books from `v` itself". In C++ that is `v.erase(v.begin() + i)` inside the loop. On our example, `15` is erased at `i = 2`, and then every later book slides one box left: `23` is now in box 2 and `16` in box 4. At `i = 5` the code checks position 6, but box 5 now holds `42`, so `42` is erased and `16` stays. **Lesson: never remove from a list while you walk it with indexes. Build a new list instead.**

> **Note:** A second slip is testing `i % k == 0`. That uses the box number, so it removes boxes 0, 3, 6: the 1st, 4th and 7th books. Always turn the story's position into a box with `i + 1`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks:

- Is the test `(i + 1) % k == 0`, with the `+ 1`? Yes.
- Do we add to a new list and leave `v` alone? Yes, `v` is a `const` reference in C++.
- Does an empty answer still print an empty second line? Yes, the join of an empty list is empty.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each position, the `%` test, and the new list growing.

[[visual:skip-kth-dry-run]]

### What is the time complexity?

We look at each book once and do one `%` and at most one push, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` extra for the new list. In the worst case (`k > n`) it holds every book.

### Interesting observations

- The answer has exactly `n - n / k` books (integer division). With `n = 7, k = 3` that is `7 - 2 = 5`.
- A new list made the problem easy: nothing moves while we walk.
- Erasing in place is also slow: each erase shifts every later value, so many erases cost about `n * n` steps.

### Common mistakes

- Erasing from the same list while walking it. Positions shift.
- Testing `i % k` instead of `(i + 1) % k`.
- Printing nothing at all when the list is empty, instead of an empty line.

### Edge cases our tests check

`k = 1`, `k = n`, `k > n`, `k = 2`, equal codes, one book, and long rows of 100,000 books.

### Interview follow-ups

- "Can you do it in place, with no new list?" Yes: keep a write index `w`, copy `v[i]` to `v[w]` when it stays, and shrink `v` to `w` at the end.
- "What if every k-th book is removed again and again until one book is left?" That is a new problem; the position rule then changes after every round.

**Reflection links a new idea to an old one: filtering by position is the same as filtering by value, only the test looks at `i + 1` instead of `v[i]`.**
