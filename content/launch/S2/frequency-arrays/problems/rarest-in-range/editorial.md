## Problem

**We get `n` book codes, each from `1` to `100000`, and a shelf `L` to `R`. Among the codes from `L` to `R` that appear at least once, we must return the one that appears the fewest times, the smaller code on a tie, or `-1` if none appears, inside a function `rarestInRange(a, lo, hi)`.**

```text
Input                Output
8 3 8                4
5 3 9 5 4 3 5 2
```

On the shelf `3` to `8`: book `3` has `2` slips, book `4` has `1`, book `5` has `3`, and books `6`, `7`, `8` have none. The rarest issued book is `4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three small words, "at least once", decide which boxes we may even look at.

Let's break the statement into its **key parts**:

- We get `n` **codes**, one per slip. Codes repeat: a popular book has many slips.
- Only codes from **`L` to `R`** matter. Both ends are on the shelf.
- A code with **no slip** is not a candidate. Its count is `0`, the smallest possible, but it was never issued.
- Among the rest, we want the **smallest count**. On a tie, the **smaller code**.
- If nothing from `L` to `R` has a slip, the answer is **`-1`**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int rarestInRange(const vector<int>& a, int lo, int hi) {
    // count the codes
    // walk the shelf and keep the rarest issued code
    return best;
}
```

### Questions about the array

- Can it be empty? **No**. There is at least 1 slip.
- How long can it be? **Up to 10^5 slips.**
- What are the codes? **From 1 to 100000.** Small enough for one box per code.

### Questions about the shelf

- Can `L` equal `R`? **Yes**. Then the shelf has one book.
- Are `L` and `R` on the shelf? **Yes**, both ends count.
- Can a slip be outside the shelf? **Yes**. Those slips belong to other shelves.

> **Note:** "At least once", "smallest count" and "smaller code on a tie" are three separate rules. Write each one as its own part of the `if`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
shelf 3..8, codes 5 3 9 5 4 3 5 2
answer 4
```

**Why this example?** It has every trap. Books `6`, `7`, `8` have count `0`, and they must not win. Books `9` and `2` each have `1` slip, but they are outside the shelf. Inside the shelf, book `4` has the fewest slips.

```text
shelf 1..9, codes 4 8 4 8 6 6
answer 4
```

**Why this example?** Books `4`, `6` and `8` all have `2` slips. It is a tie, and the smallest code, `4`, wins.

```text
shelf 10..20, codes 1 2 3 25
answer -1
```

**Why this example?** No slip is on the shelf, so there is no answer, and we print `-1`.

Some observations:

- Only **how many slips each code has** matters, not the order of the slips.
- Walking the codes from `L` up to `R` visits them in increasing order. So if we replace the best only on a **strictly** smaller count, the first code with that count, the smallest one, stays.

### Brute force

Let's start from index 0 with the most direct idea: for every different code on the slips that lies from `L` to `R`, count it again over the whole list, and keep the one with the smallest count.

```python
best, best_count = -1, 0
for v in sorted(set(a)):
    if lo <= v <= hi:
        c = a.count(v)
        if best == -1 or c < best_count:
            best, best_count = v, c
```

It is correct, and it never looks at a code with no slip, because it only takes codes from the list. But each `a.count(v)` walks all `n` slips. With `10^5` different codes that is about `10^10` steps. Far too slow.

### Optimal

A **count array** does all the counting in one pass. Codes from `L` to `R` are at most `R`, so `R + 1` boxes are enough, and we skip any slip with a code above `R`. For every slip `x <= R`, do `cnt[x] += 1`.

Then walk `v` from `L` to `R` with `best = -1`:

- If `cnt[v] == 0`, skip it: the book was never issued.
- If `best` is `-1`, or `cnt[v] < cnt[best]`, then `v` is the rarest so far: `best = v`.

Let's run it by hand, from index `0`, on `5 3 9 5 4 3 5 2` with the shelf `3` to `8`. The slip `9` is above `8`, so it is skipped. After counting:

```text
v:    0 1 2 3 4 5 6 7 8
cnt:  0 0 1 2 1 3 0 0 0
```

- `v = 3`: `cnt = 2`, and `best` is `-1`. Take it: `best = 3`.
- `v = 4`: `cnt = 1`, and `1 < 2`. Take it: `best = 4`.
- `v = 5`: `cnt = 3`, and `3 < 1` is false. Keep `4`.
- `v = 6`, `7`, `8`: `cnt = 0`. Skip.

The answer is `4`. Box `2` has `1` slip too, but the walk starts at `3`, so it is never looked at.

**Wrong turn: forgetting the empty boxes.** A quick version starts with `best = lo` and takes every `cnt[v] < cnt[best]`. On our example box `6` has `0`, and `0 < 1`, so it answers `6`. **But that is the wrong answer!** Book `6` was never issued. It also can never print `-1`. **Lesson: when the smallest count is wanted, an empty box is a trap, so test `cnt[v] > 0` first.**

## Writing The Solution

Some sanity checks before we write:

- Is the count array size `R + 1`? Yes, so book `R` has a box.
- Does the walk go from `L` to `R`, both included? Yes.
- Are empty boxes skipped? Yes, with `cnt[v] > 0`.
- Is the test strict, `<`? Yes, so the smaller code wins a tie.
- Does `best` start at `-1`? Yes, so an empty shelf prints `-1`.

[[code-tabs]]

## Testing / Reflection

Let's watch the first sample: the slips fill the boxes, then the walk from `3` to `8` keeps the rarest issued book.

[[visual:rarest-range-dry-run]]

### What is the time complexity?

Counting is `O(n)`. The walk is at most `R - L + 1` boxes. In all, the time complexity is `O(n + R)`, about `2 * 10^5` steps at most.

### What is the space complexity?

`O(R)` extra for the count array.

### Interesting observations

- The same walk with `>` finds the most common book. The only new parts are the shelf limits and skipping empty boxes.
- The tie rule comes free from the walk order: going up and using strict `<` keeps the first, smallest code.

### Common mistakes

- Letting a box with count `0` win, so a book that was never issued is printed, and `-1` never is.
- Walking all codes instead of `L` to `R`, so a rare book from another shelf wins.
- Using `<=`, so on a tie the bigger code replaces the smaller one.
- Making `R` boxes instead of `R + 1`, so book `R` has no box.

### Edge cases our tests check

One slip; a shelf of one book (`L = R`); the codes `1` and `100000`; no slip on the shelf; a rarer book just outside the shelf; ties where the bigger codes come first in the input; and shelves where every box is full.

### Interview follow-ups

- "Many shelves, one after another." Count once, then walk each shelf; the counts never change.
- "Print the most common book on the shelf instead." Flip the test to `>`; empty boxes can no longer win, because `0` is never the biggest unless the shelf is empty.

**Reflection: the smallest count is a trap when empty boxes are allowed, so decide first which boxes are real candidates, then compare only those.**
