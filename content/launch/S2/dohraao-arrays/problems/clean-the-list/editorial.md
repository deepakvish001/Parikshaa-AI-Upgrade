## Problem

**We get `n` water-level readings. We must remove every negative reading in the same array, keep the others in their old order, and print how many are kept and which ones.**

```text
Input                    Output
7                        4
12 -3 0 25 -1 -40 8      12 0 25 8
```

The readings -3, -1 and -40 are junk. The 0 is a real reading (an empty tank), so it stays. Four readings are kept.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In a revision set the pattern is hidden in the words. "Remove some, keep the order, in the same array" is the write-index idea from array modification.

Let's break the statement into its **key parts**:

- We get `n` **readings** in one row.
- A reading is **junk** only when it is **negative**, that is `< 0`.
- A reading of **0 is kept**. This is important.
- The kept readings stay in their **old order**.
- We print **two lines**: the count, then the kept readings.
- If nothing is kept, the second line is **empty**.

We write the whole program ourselves, so let's write its shape first:

```cpp
int cleanList(vector<int>& a, int n) {
    // move every kept reading to the front of a
    // return how many were kept
}

int main() {
    // read n and a
    // w = cleanList(a, n)
    // print w, then a[0] .. a[w - 1]
    return 0;
}
```

The function gets the vector **by reference**, so the changes it makes are seen by `main`.

### Questions about the readings

- Can `n` be 1? **Yes**.
- Can every reading be negative? **Yes**. Then the count is 0.
- Can no reading be negative? **Yes**. Then the list stays as it is.
- Range? **-1000 to 1000.** An `int` is plenty.

### Questions about the output

- First line: one number from 0 to `n`.
- Second line: the kept readings, single spaces, maybe empty.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 -3 0 25 -1 -40 8   ->  4 / 12 0 25 8
```

**Why this example?** It has junk at the start of a run, in the middle and at the end of a run, and a real 0 that must stay.

```text
-6 -1 -30 -2          ->  0 / (empty line)
```

**Why this example?** Nothing is kept. The count is 0 and the second line is empty, but it is still printed.

```text
0 0 -7 0 3            ->  4 / 0 0 0 3
```

**Why this example?** Most of the kept readings are zeros. Code that treats 0 as junk prints `1 / 3`, so this example catches it at once.

Some observations:

- A reading is kept when `a[i] >= 0`, and skipped when `a[i] < 0`.
- The kept readings fill boxes `0, 1, 2, ...` from the front, one after another.
- The number of kept readings so far is also the **next free box** at the front.

### Brute force

Build a second list and copy every reading that is not negative into it:

```python
kept = [x for x in a if x >= 0]
print(len(kept))
print(" ".join(map(str, kept)))
```

This is correct and fast. But it uses a second list of up to `n` boxes, and the club asked for the cleaning to happen in the same array.

### Optimal

Keep a **write index** `w`, the next free box at the front, starting at 0. Walk `i` from 0 to `n - 1`. If `a[i]` is negative, skip it. Otherwise copy it to box `w` and move `w` one step right. At the end, boxes `0 .. w - 1` hold the kept readings, and `w` is their count.

```python
w = 0
for i in range(n):
    if a[i] < 0:
        continue
    a[w] = a[i]
    w += 1
```

Let's run it by hand on the first sample, starting from index 0:

- `i = 0`: 12 is kept. `a[0] = 12`, `w = 1`.
- `i = 1`: -3 is negative. Skip; `w` stays 1.
- `i = 2`: 0 is kept. `a[1] = 0`, `w = 2`.
- `i = 3`: 25 is kept. `a[2] = 25`, `w = 3`.
- `i = 4` and `i = 5`: -1 and -40 are skipped.
- `i = 6`: 8 is kept. `a[3] = 8`, `w = 4`.

The array is now `12 0 25 8 -1 -40 8`. The first `w = 4` boxes are the answer, and the last three boxes are old leftovers.

Can the copy destroy a reading we have not read yet? No. `w` moves only when `i` moves, so `w <= i` always. We only write to a box we have already passed.

A wrong turn worth seeing: we write `if a[i] <= 0: continue`, because "bad reading" sounds like "zero or less". On the first sample it prints `3` and `12 25 8`: the empty tank has vanished. Another slip is to print the whole array at the end, leftovers and all, or to print `n` as the count. **Lesson: read the rule for what is removed word by word, and after a compaction only `w` boxes belong to the answer.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the skip test `a[i] < 0`, strict? Yes, so 0 stays.
- Does `w` start at 0 and grow only for kept readings? Yes.
- Do we print `w`, not `n`? Yes.
- Do we print only `a[0] .. a[w - 1]`? Yes.
- Is the second line printed even when `w = 0`? Yes, as an empty line.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: `i` walks over every box, and `w` moves only when a reading is kept.

[[visual:clean-list-dry-run]]

### What is the time complexity?

Each box is read once and written at most once, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` for the readings themselves, and `O(1)` extra: only `i` and `w`.

### Interesting observations

- Two indexes walk the same array: `i` reads, `w` writes. The writer never passes the reader.
- The boxes after `w` are not cleaned. They still hold old values, and that is fine, because we never print them.
- The same loop removes anything: change the test `a[i] < 0` and it removes zeros, or one value, or odd numbers.

### Common mistakes

- `<= 0` instead of `< 0`, which throws away real zeros.
- Printing `n` instead of `w`.
- Printing all `n` boxes after the compaction.
- Forgetting the empty second line when nothing is kept.

### Edge cases our tests check

One reading (kept, junk or zero), `10^5` readings, every reading negative, no reading negative, only zeros, junk only at the start or only at the end, junk and good readings taking turns, and -1 next to 0.

### Interview follow-ups

- "Also print the junk readings, in order." Collect them in a second pass, or in a second list while walking.
- "Remove the negatives from a vector with a library call." In C++, `remove_if` and then `erase` do exactly this write-index walk.

**Reflection links a new idea to an old one: this is the write-index compaction from array modification, with a rule that keeps the zeros.**
