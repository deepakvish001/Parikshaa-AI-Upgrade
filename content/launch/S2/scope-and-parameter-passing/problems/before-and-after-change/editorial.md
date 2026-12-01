## Problem

**A row of `n` points gets `q` changes "add `x` to positions `l..r`". A function `addRange` must change the caller's array; a second function `minAndMax` must give back two answers. Print the final row, then its smallest and biggest value.**

```text
Input              Output
5 2                8 0 5 -4 -2
3 -1 4 0 2         -4 8
1 3 5
2 5 -4
```

The change `1 3 5` gives `5` points to positions 1, 2 and 3: `8 4 9 0 2`. The change `2 5 -4` takes `4` points from positions 2 to 5, **including position 5**: `8 0 5 -4 -2`. The smallest is `-4` and the biggest is `8`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Are the positions 0-based or 1-based?" and "Is `r` included?" take five seconds to ask, and they decide every loop bound in this problem.

Let's break the statement into its **key parts**:

- We get **one row** `a` of `n` starting points.
- We get **`q` changes**. Each change has three numbers `l r x`: **every** position from `l` to `r`, **both ends included**, gets `x`.
- Positions are **1-based**: the first student is position `1`. Our arrays are 0-based, so position `p` lives in index `p - 1`.
- A change can be **negative** (a penalty) or `0`.
- After **all** the changes we print **two lines**: the whole row, then the smallest and the biggest value.
- There are **two functions**, and each one practises one idea of this chapter:
  - `addRange` **changes the caller's array in place** and returns nothing;
  - `minAndMax` **returns two answers** from one call, and only reads the array.

Before any logic, let's write the shape of the code:

```cpp
void addRange(vector<long long>& a, int l, int r, long long x) {
    // add x to positions l..r of the caller's vector
}

void minAndMax(const vector<long long>& a, long long& lo, long long& hi) {
    // write the smallest value into lo and the biggest into hi
}
```

Look at the three different parameter shapes:

- `vector<long long>& a` in `addRange`: a **reference**. The function works on `main`'s own vector, so its changes stay after the call.
- `const vector<long long>& a` in `minAndMax`: a reference that **cannot be changed**. No copy, and no accident.
- `long long& lo, long long& hi`: two **reference parameters** for the two answers.

In Java the shapes are `static void addRange(long[] a, int l, int r, long x)` and `static long[] minAndMax(long[] a)`. A Java array parameter is a copy of the **reference**, so `a[i] += x` reaches the caller's boxes. The two answers come back as a small array `{lo, hi}`.

We don't know the bodies yet. But we know what each function receives, what it changes and what it gives back.

### Questions about the row

- How many students at least? **1.** Then the smallest and the biggest are the same number.
- Can points be negative? **Yes**, at the start and after penalties.
- Can points be zero? **Yes**.
- How big can points get? **A start of up to `10^9`, plus up to `2000` changes of up to `10^9`.** That is about `2·10^12`, far beyond 2^31 − 1. So `long long` (C++) and `long` (Java), for the array, for `x`, and for `lo` and `hi`.

### Questions about the changes

- Is `l ≤ r` always? **Yes**.
- Can `l` equal `r`? **Yes**. Then exactly **one** student changes.
- Can `x` be `0`? **Yes**. Nothing changes, but the code must not break.
- Can there be no changes at all? **Yes**, `q` can be `0`. Then we print the starting row.
- Do the changes overlap? **Yes**, a student can be in many changes, and all of them add up.

> **Note:** Each answer here is one word, but each one kills a bug. "`l` can equal `r`" tests the loop bound. "`q` can be `0`" tests that the code does not expect a change. "Overlap" tells us we must not reset anything between changes.

### Questions about the output

- Line 1: `n` numbers, single spaces.
- Line 2: the smallest value, a space, the biggest value. A value is printed once even if many students share it.
- Is there always an answer? **Yes**, the row is never empty.

Now we have a basic understanding. Let's move to the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 1
-7
1 1 3            ->  -4 / -4 -4
```

**Why this example?** It is the smallest case: one student and one change with `l = r`. It checks that a one-position change works and that `lo` and `hi` are both that value.

```text
4 2
1 2 3 4
4 4 10
1 1 -10          ->  -9 2 3 14 / -9 14
```

**Why this example?** Each change touches only **one end** of the row: position `4`, the last, and position `1`, the first. A loop that leaves out `r`, or that starts one box late, changes nothing here.

```text
3 3
10 20 30
1 3 1000000000
2 3 1000000000
3 3 1000000000   ->  1000000010 2000000020 3000000030 / 1000000010 3000000030
```

**Why this example?** Every value is positive and the last one passes 2^31 − 1. It catches two mistakes: `int` instead of `long long`, and starting the minimum at `0` (it would print `0`, which is not in the row).

```text
5 2
3 -1 4 0 2
1 3 5
2 5 -4           ->  8 0 5 -4 -2 / -4 8
```

**Why this example?** Two overlapping changes, one positive and one negative, a range that ends at the last position, and negative and zero values in the result. It is small enough to follow in our head, so we use it for the hand run.

Some observations:

- A change touches only positions `l` to `r`. The rest of the row stays the same.
- Changes **add up**. The order of the changes does not matter for the final row, because addition does not care about order.
- The smallest and the biggest value can only be known **after** the last change, so `minAndMax` runs once, at the end.
- With `n ≤ 2000` and `q ≤ 2000`, even touching every position for every change is at most `2000 × 2000 = 4·10^6` steps. That is fast.

### Brute force

The most direct idea: for every change, build a **new** row. Walk all `n` positions; if a position is inside `l..r`, write the old value plus `x`, else the old value. At the end, use the built-in `min` and `max`.

```python
for each change (l, r, x):
    a = [a[i] + x if l <= i + 1 <= r else a[i] for i in range(n)]
print(min(a), max(a))
```

Let's run it on the last example, starting from index 0. The first change is `1 3 5`:

- index 0 (position 1): inside, `3 + 5 = 8`.
- index 1 (position 2): inside, `-1 + 5 = 4`.
- index 2 (position 3): inside, `4 + 5 = 9`.
- index 3 (position 4): outside, `0`.
- index 4 (position 5): outside, `2`.

New row: `8 4 9 0 2`. The second change `2 5 -4` gives `8 0 5 -4 -2`. Then `min` is `-4` and `max` is `8`. Correct.

What does it cost? Every change walks **all** `n` positions and builds a whole new list, so it is `O(n·q)` time and it makes a fresh list of `n` values `q` times. For our limits that is still fast. But it does not do what the problem asks: it **never changes the caller's array**; it keeps replacing it with new lists. And it checks positions that cannot possibly be inside the range.

### Optimal

Let's do exactly the work a change needs, and do it **in the caller's boxes**.

A change `l r x` touches positions `l..r`. Those are indexes `l - 1` to `r - 1`. So the loop is:

```python
def add_range(a, l, r, x):
    for i in range(l - 1, r):
        a[i] += x
```

In Python, `range(l - 1, r)` stops **before** `r`, so the last index it gives is `r - 1`. That is exactly position `r`. In C++ and Java we write the same bounds with `<=`: `for (int i = l - 1; i <= r - 1; i++)`.

Let's check the bounds on the change `2 5 -4` with `n = 5`, starting from the first index it touches:

- `l - 1 = 1`, `r - 1 = 4`. So `i` takes `1, 2, 3, 4`: four students.
- Position 2 to position 5 is also four students: `5 - 2 + 1 = 4`. The count matches.

> **Note:** A quick way to check any range loop: count the steps it makes and compare with `r - l + 1`. If the loop makes `r - l` steps, one end is left out.

Now the second function. To find the smallest and the biggest value we walk the row once and keep two running answers. The key question is **where they start**. They must start from a value that is **really in the row**, so we start both from `a[0]`:

```python
def min_and_max(a):
    lo = a[0]
    hi = a[0]
    for v in a:
        if v < lo:
            lo = v
        if v > hi:
            hi = v
    return lo, hi
```

Let's run the whole plan by hand on the last example. Start: `3 -1 4 0 2`.

- Change `1 3 5`: `i = 0`: `a[0] = 8`. `i = 1`: `a[1] = 4`. `i = 2`: `a[2] = 9`. Row: `8 4 9 0 2`.
- Change `2 5 -4`: `i = 1`: `a[1] = 0`. `i = 2`: `a[2] = 5`. `i = 3`: `a[3] = -4`. `i = 4`: `a[4] = -2`. Row: `8 0 5 -4 -2`.
- `min_and_max`: start `lo = hi = 8`. `0`: `lo = 0`. `5`: nothing. `-4`: `lo = -4`. `-2`: nothing. So `lo = -4`, `hi = 8`.

We print `8 0 5 -4 -2` and `-4 8`. Correct.

Let's recap what makes this work:

1. `addRange` changes **the caller's array**, so the effect of every change is still there for the next change and for `minAndMax`.
2. The loop goes from index `l - 1` **up to and including** index `r - 1`.
3. `minAndMax` starts from `a[0]` and gives back **two answers** at once.
4. Everything that can grow is 64-bit.

A wrong turn worth seeing: in C++ a first try often writes `void addRange(vector<long long> a, int l, int r, long long x)`, without `&`. The loop is perfect, and inside the function the points really change. But `a` is a **full copy** of `main`'s vector. When the call ends the copy is thrown away. After all `q` changes, `main` still holds the starting points, and the program prints them as if no judge had said a word. **Lesson: a `void` function that "changes an array" only works if it gets the array by reference. Ask yourself: whose boxes is this loop writing into?**

A second wrong turn: starting `lo` and `hi` at `0`, because "`0` is a neutral start". On the third example every value is positive, so `v < 0` is never true and `lo` stays `0`. The program prints `0` as the smallest value, but nobody in the row has `0` points. **Lesson: start a running minimum or maximum from a real element. `0` is a value like any other, not a neutral one.**

Is there a faster way? For these limits we don't need one: the worst case is `4·10^6` simple additions. If `n` and `q` were `10^5`, touching every position of every change could need `10^10` steps, and we would need a smarter idea that records each change in `O(1)` and builds the row once at the end. That idea is called a **difference array**, and it comes later in the course. Today the point is the shape of the functions, and the direct loop is the right tool.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `addRange` take the array **by reference** in C++ (`vector<long long>&`)? Yes.
- Does the loop start at `l - 1` and **include** `r - 1`? Yes: `i <= r - 1` in C++ and Java, `range(l - 1, r)` in Python.
- Does `minAndMax` take `const vector<long long>&`, since it only reads? Yes.
- Do `lo` and `hi` start from `a[0]`? Yes.
- Are the points, `x`, `lo` and `hi` 64-bit? Yes.
- Does `q = 0` work? Yes: the change loop does not run, and `minAndMax` still sees the starting row.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

> **Note:** When a function changes an array and the final answer is wrong, print the whole array after every call while you debug. You will see at once whether the change happened, whether it reached the caller, and which box was left out.

## Testing / Reflection

Let's watch the caller's row on the first sample: every box that a change touches, and then the two answers of `minAndMax`.

[[visual:range-change-dry-run]]

### What is the time complexity?

A change `l r x` costs `r - l + 1` steps, at most `n`. So all changes together cost at most `O(n·q)`, which is `4·10^6` for our limits. `minAndMax` adds one pass, `O(n)`. Printing is `O(n)`. The time complexity is `O(n·q)` in the worst case.

### What is the space complexity?

`O(1)` extra. The row is changed in place, and `minAndMax` keeps two variables. The brute force, by contrast, built a new list for every change.

### Interesting observations

- The two functions show the two directions of data in this chapter. `addRange` sends a change **into** the caller's array; `minAndMax` sends two answers **out** to the caller.
- The `const` in `minAndMax` is not decoration. It documents that the function only reads, and the compiler enforces it.
- The changes commute: their order does not change the final row. That is what makes the later "record now, build at the end" trick of difference arrays possible.
- Converting between 1-based positions and 0-based indexes happens in **one** place, the loop bounds. Keeping that conversion in one place keeps the bugs in one place too.
- Python lists behave like Java arrays here. Inside `add_range`, `a[i] += x` changes the caller's list, but `a = [...]` would only point the local name at a new list. The brute force could write `a = [...]` only because it ran in the main code, not inside a function.

### Common mistakes

- `vector<long long> a` without `&` in `addRange`. The changes vanish.
- `i < r - 1` (or `range(l - 1, r - 1)`). Position `r` is left out, and a change with `l == r` does nothing.
- Starting at index `l` instead of `l - 1`. Position `l` is left out, and the loop can run past the end when `r = n`.
- `lo = hi = 0` in `minAndMax`. Wrong when every value is positive, or every value is negative.
- `int` for the points. A few large changes overflow.
- In Java, building a new array inside `addRange` and assigning it to `a`. The caller keeps the old array.
- Reading three numbers for a change when `q` is `0`. There are no change lines, so the reading loop must run exactly `q` times.

### Edge cases our tests check

One student, no changes at all, changes of `0` points, changes of one position at the first and at the last index, changes that cover the whole row, ranges that always end at `n`, all-positive and all-negative rows, rows where the smallest and the biggest become equal, values far beyond 2^31 − 1 in both directions, and `2000` changes on `2000` students.

### Related problems

- `add-bonus-in-place`: one change on the whole array, in place.
- `min-and-max-together`: the `minAndMax` function on its own.
- `split-total-in-two`: another function with two answers, where a running sum replaces repeated work.

### Interview follow-ups

- "Now `n` and `q` are `10^5`." The direct loop is too slow in the worst case. Record each change at its two ends and build the row once at the end: the difference-array idea.
- "Also print **which** student has the smallest points." Keep the index next to `lo`, and decide what to do on a tie (for example, the first one).
- "Answer `minAndMax` after **every** change." Calling it each time costs `O(n)` per change, which is fine here and too slow for big inputs; faster structures come much later.

**Reflection links a new idea to an old one: `addRange` is the familiar loop over an array, and the only new thing is the `&` that decides whose boxes the loop writes into.**
