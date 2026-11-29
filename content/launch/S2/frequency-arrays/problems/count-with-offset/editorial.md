## Problem

**`n` readings are whole numbers from `-1000` to `1000`. Print every different reading and how many times it appears, from the smallest reading to the largest. Write `countWithOffset(a)`, a count array that uses box `x + 1000` for reading `x`.**

```text
Input                    Output
6                        -35 3
-35 12 -35 0 12 -35      0 1
                         12 2
```

`-35` appears three times, `0` once and `12` twice, and they are printed in increasing order.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** "Can a value be negative?" is the first question to ask before you use a value as an index. An index must be `0` or more.

Let's break the statement into its **key parts**:

- We get `n` **readings**, each from **`-1000` to `1000`**.
- We print **only the readings that appear**, each once, with its **count**.
- The lines go **from the smallest reading to the largest**.
- Readings can be **negative**, but array boxes start at `0`. This is important: it is the whole problem.

Before any logic, let's write the shape of the code we will fill in:

```cpp
const int OFFSET = 1000;

vector<int> countWithOffset(const vector<int>& a) {
    // return cnt with 2001 boxes, cnt[x + OFFSET] = how many times x appears
}
```

We don't know the body yet. But we know what goes in (the readings), what comes out (a count array), and the rule that links them: **reading `x` lives in box `x + 1000`**.

### Questions about the readings

- Can a reading be negative? **Yes**, down to `-1000`.
- Can a reading be `0`? **Yes**.
- How many different readings are possible? **`2001`**: `1000` negative ones, `0`, and `1000` positive ones.
- Are the readings in order? **No**.

### Questions about the output

- How many lines at most? **`2001`**, one per possible reading.
- Is there always at least one line? **Yes**, `n ≥ 1`.

> **Note:** The output must be sorted, but we will not sort anything. A count array walked from box `0` up gives the values in order for free.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
0                  ->  0 1
```

**Why this example?** One reading, and it is `0`, the middle of the range. It checks that `0` lands in box `1000`, not box `0`.

```text
1000 -1000 1000 7  ->  -1000 1 / 7 1 / 1000 2
```

**Why this example?** Both extremes. `-1000` must go to box `0` and `1000` to box `2000`, the first and last boxes.

```text
-35 12 -35 0 12 -35   ->  -35 3 / 0 1 / 12 2
```

**Why this example?** A mix of negative, zero and positive readings, with repeats, out of order. We will use it for the hand run.

Some observations:

- The values are small: only `2001` possible readings, so one box per reading is cheap.
- The smallest reading is `-1000`. If we **add `1000`** to every reading, the smallest becomes `0` and the largest `2000`.
- Adding the same number to every value **keeps their order**. So box order is still reading order.

### Brute force

For every value `v` from `-1000` to `1000`, walk all the readings and count `v`. Print `v` if the count is not `0`.

```python
for v in range(-1000, 1001):
    c = 0
    for x in a:
        if x == v:
            c += 1
    if c > 0:
        print(v, c)
```

This is correct, and it even prints in order. But it reads the list `2001` times: about `2·10^8` steps for `10^5` readings. Too slow in Python.

### Optimal

A count array would be perfect, except that `cnt[-35]` is not a box. So we **shift**: reading `x` goes in box **`x + OFFSET`**, with `OFFSET = 1000`.

- `-1000 + 1000 = 0`, the first box.
- `0 + 1000 = 1000`, the middle box.
- `1000 + 1000 = 2000`, the last box.

So we need boxes `0` to `2000`: **`2001` boxes**. When we print, we go the other way: **box `b` is the reading `b - 1000`**.

```python
def count_with_offset(a):
    cnt = [0] * (2 * OFFSET + 1)
    for i in range(len(a)):
        x = a[i]
        cnt[x + OFFSET] += 1
    return cnt
```

Let's run it by hand on `-35 12 -35 0 12 -35`, starting from index 0:

- `i = 0`: `x = -35`, box `965` becomes `1`.
- `i = 1`: `x = 12`, box `1012` becomes `1`.
- `i = 2`: `x = -35`, box `965` becomes `2`.
- `i = 3`: `x = 0`, box `1000` becomes `1`.
- `i = 4`: `x = 12`, box `1012` becomes `2`.
- `i = 5`: `x = -35`, box `965` becomes `3`.

The print walk goes `b = 0, 1, 2, ...`. The first non-empty box is `965`: print `965 - 1000 = -35` and `3`. Then box `1000`: `0 1`. Then box `1012`: `12 2`.

A wrong turn worth seeing: add the offset when counting, but forget to take it off when printing. The output becomes `965 3`, `1000 1`, `1012 2`. The counts are right and the order is right, so it looks almost correct, but every reading is `1000` too big. **Lesson: an offset is a pair of operations, `+1000` going in and `-1000` coming out. Write both at the same time.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are there `2001` boxes, so that box `2000` exists? Yes: `2 * OFFSET + 1`.
- Does every reading use `x + OFFSET`, never `x`? Yes.
- Does printing use `b - OFFSET`? Yes, the harness does it.
- Do we skip empty boxes? Yes: `if cnt[b] > 0`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each reading going to its shifted box, then the walk that prints the non-empty boxes.

[[visual:count-with-offset-dry-run]]

### What is the time complexity?

Counting is `O(n)`. The print walk always looks at `2001` boxes. The time complexity is `O(n + 2001)`.

### What is the space complexity?

`O(2001)` for the count array.

### Interesting observations

- The offset turns "values from `-1000` to `1000`" into "indexes from `0` to `2000`" without changing the order.
- Walking a count array in box order is a sort: this is **counting sort**, and it needed no comparisons.
- The same trick works for any small range `L..R`: box `x - L`, and `R - L + 1` boxes.

### Common mistakes

- No offset: `cnt[x]` with a negative `x`. Java throws an exception; C++ writes outside the array.
- Printing `b` instead of `b - 1000`.
- Making `2000` boxes, so `1000` lands outside.
- Printing empty boxes as `value 0`.

### Edge cases our tests check

One reading of `0`, one reading of `-1000`, only negative readings, only positive readings, only the two extremes, a value with its negative, `10^5` copies of `-1000`, and a test where all `2001` readings appear.

### Interview follow-ups

- "Values from `-10^9` to `10^9`?" Too many boxes; use a hash map, or sort in a later stage.
- "Print each reading as many times as it appears, sorted." Same walk, print `value` `cnt[b]` times.

**Reflection links a new idea to an old one: the offset is the "story number vs box number" shift from the arrays chapter, now used to make negative values fit.**
