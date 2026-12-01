## Problem

**`n` diyas stand on a circle. For every diya `s`, take the arc of `k` diyas that starts at `s` and goes clockwise, round the end if needed, and print the brightness of the brightest diya in it.**

```text
Input          Output
5 2            8 8 6 6 3
3 8 1 6 2
```

The arcs are `3 8`, `8 1`, `1 6`, `6 2`, and the last one goes round the circle: `2 3`. Their brightest values are 8, 8, 6, 6 and 3.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, a circle is a hint to ask: "do the windows wrap round?" Here they do. Every diya starts one arc, so there are exactly `n` arcs, not `n - k + 1` as on a straight line.

Let's break the statement into its **key parts**:

- The diyas form a **circle**: after diya `n` comes diya 1.
- An **arc** is `k` diyas in a row, clockwise, starting at some diya `s`.
- There is **one arc for every start**, so `n` answers.
- For each arc we print its **largest** brightness.
- The answers are printed in the order of the start: `s = 1, 2, ..., n`.
- Up to `100000` diyas, brightness from `1` to `10000`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> arcMax(const vector<int>& b, int k);  // n answers, entry s = arc starting at diya s + 1
```

### Questions about the input

- Can `k` be 1? **Yes.** Then every arc is one diya and the answer is the list itself.
- Can `k` be `n`? **Yes.** Then every arc is the whole circle, and every answer is the overall maximum.
- Can two diyas be equally bright? **Yes.** It does not matter: we print only the value.
- Can an arc hold the same diya twice? **No.** `k ≤ n`, so an arc never goes all the way round and back.

### Questions about the output

- How many numbers? **`n`**, on one line.
- In which order? **By the start of the arc**, from diya 1 to diya `n`.

### Questions about the speed

- How many arcs? **`n`, up to `100000`.**
- How long is an arc? **Up to `100000` diyas.**
- Can we walk every arc? **No.** With `n = 100000` and `k = 50000` that is `5 · 10^9` steps.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 2, b = 3 8 1 6 2
arcs: [3 8] [8 1] [1 6] [6 2] [2 3]  ->  8 8 6 6 3
```

**Why this example?** It is the first sample. Four arcs are plain windows of the list. Only the last one, from diya 5, goes round and picks up diya 1. Its answer, 3, comes from that wrapped diya.

```text
k = 3, b = 9 1 1 1
arcs: [9 1 1] [1 1 1] [1 1 9] [1 9 1]  ->  9 1 9 9
```

**Why this example?** The brightest diya is the **first** one. On a straight line, the arcs from diyas 3 and 4 would be cut short to `1 1` and `1`, and their answer would be 1. On the circle they go round and see the 9. A code that forgets the wrap prints `9 1 1 1`.

```text
k = 4, b = 5 1 5 2
every arc is the whole circle  ->  5 5 5 5
```

**Why this example?** With `k = n` every arc holds all diyas. It checks that the code still makes exactly `n` arcs and does not run past the end of its arrays.

Some observations:

- If we write the list **twice**, `3 8 1 6 2 3 8 1 6 2`, every arc is a plain window of `k` items in it. The arc from diya `s` is the window that starts at position `s - 1` (0-based).
- We need only the first `n` windows of the doubled list. The last of them ends at position `n - 1 + k - 1 = n + k - 2`. So we never need the whole doubled list, only positions `0` to `n + k - 2`.
- We do not even have to build the doubled list. Position `i` holds diya `i % n`. We call `i` a **virtual index**.
- On the virtual indices this is the lesson's window maximum, with no change.

### Brute force

The most direct idea: for each start, walk `k` diyas round the circle with `%`.

```python
out = []
for s in range(n):
    out.append(max(b[(s + j) % n] for j in range(k)))
```

It is correct, and it is our brute force for small tests. But it does `k` steps for each of the `n` starts: `n · k`, about `5 · 10^9` steps when `n = 100000` and `k = 50000`. Too slow.

### Optimal

We run the window maximum over the virtual indices `i = 0, 1, ..., n + k - 2`. The deque holds **virtual** indices whose brightness **falls** from front to back.

For each `i`, in this order:

1. **Pop from the back** while `b[back % n] <= b[i % n]`. Those diyas can never be the brightest again.
2. **Push `i`** at the back.
3. **Pop from the front** if the front is `<= i - k`. It is no longer in the arc.
4. If `i >= k - 1`, the window `i - k + 1 .. i` is full. It is the arc that starts at virtual index `i - k + 1`, which is always `< n`. Store `b[front % n]` there.

```python
def arc_max(b, k):
    n = len(b)
    best = [0] * n
    dq = deque()
    for i in range(n + k - 1):
        while dq and b[dq[-1] % n] <= b[i % n]:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            best[i - k + 1] = b[dq[0] % n]
    return best
```

Let's run it by hand on the first sample, from index 0, with `n = 5` and `k = 2`:

```text
i  diya  b   pops at back   deque after push  front old?    stored
0  1     3   -              [0]               no            -
1  2     8   0 (3 <= 8)     [1]               no            best[0] = 8
2  3     1   -              [1, 2]            no            best[1] = 8
3  4     6   2 (1 <= 6)     [1, 3]            1 <= 1: pop   best[2] = 6
4  5     2   -              [3, 4]            no            best[3] = 6
5  1     3   4 (2 <= 3)     [3, 5]            3 <= 3: pop   best[4] = 3
```

The answers are `8 8 6 6 3`. Look at the last row. Virtual index 5 is diya 1 again, with brightness 3. It pops diya 5 (brightness 2), and the old front 3 leaves because `3 <= 5 - 2`. The window `4 .. 5` is diyas 5 and 1: the arc that goes round.

> **Note:** The deque stores the **virtual** index `i`, not `i % n`. The age check `front <= i - k` compares two positions on the same doubled line. If the deque held `i % n`, then after the wrap a small number like 0 would look "very old" even though it just joined.

### Wrong turns

A first wrong turn is to forget the circle and treat the list as a line. Then the last `k - 1` starts have no full window, and a quick fix like "take the max of what is left" cuts the arc short. On `9 1 1 1` with `k = 3` this prints `9 1 1 1` instead of `9 1 9 9`. **Lesson: read the statement for "round", "circle", "after the last comes the first". Then count the windows: on a circle there are `n`.**

A second wrong turn is to push `i % n` into the deque. It looks natural, because `b[i % n]` is what we compare. But the age check then mixes two kinds of numbers. On the second sample, `5 1 5 2` with `k = 4`, the diya 0 is pushed again as `0` at step 4, and `0 <= 4 - 4` throws it out at once, even though it just joined. The deque is now empty, and reading its front is undefined behaviour in C++. **Lesson: keep positions on one straight line inside the deque, and use `%` only when you read a value.**

A third wrong turn is to file each answer under the diya where the arc **ends**: `best[i % n] = ...`. Every answer is then right, but in the wrong place, shifted by `k - 1`. **Lesson: before you store, say in words which arc this window is. Here: "the window ending at `i` is the arc starting at `i - k + 1`".**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop run for `i` from `0` to `n + k - 2`, that is `n + k - 1` steps? Yes, so the last window is the arc starting at `n - 1`.
- Does the deque hold virtual indices? Yes.
- Is every value read with `% n`? Yes: `b[i % n]`, `b[back % n]`, `b[front % n]`.
- Is the answer stored at `i - k + 1`? Yes, and that index is always between `0` and `n - 1`.
- Is the array deque big enough? It can hold at most `n + k - 1` pushes in total, so an array of size `n + k` is safe.

A few notes on the languages:

- **C++**: `deque<int>`, and the output built in one `string`.
- **Java**: an `int[]` deque of size `n + k`, with `head` and `tail`.
- **Python**: `collections.deque`; `" ".join` for the output.
- **C and JavaScript**: the same array deque. The virtual index is at most about `2 · 10^5`, so `int` is enough.

[[code-tabs]]

The circle costs only two things: a loop that runs `k - 1` steps longer, and a `% n` on every read.

## Testing / Reflection

Let's watch the code on the first sample, step by step: virtual indices walk the circle once and a bit more, and each full window gives the arc that starts `k - 1` steps before it.

[[visual:diya-ring-dry-run]]

### What is the time complexity?

The loop runs `n + k - 1` times, at most `2n - 1`. Every virtual index is pushed once and popped at most once. So the time complexity is **O(n + k)**, which is **O(n)** because `k ≤ n`.

| version | work per arc | worst test |
|---|---|---|
| walk each arc | `O(k)` | about `5 · 10^9` steps |
| deque over virtual indices | amortized `O(1)` | about `3 · 10^5` pushes and pops |

### What is the space complexity?

The deque holds at most `k` indices at once, and the answer has `n` values: **O(n)**. We never build the doubled list, so no extra `n` values are copied.

### Interesting observations

- The trick "walk the circle twice" works for **every** sliding window problem on a circle: window sums, window minimums, counts of something in a window. Only the window part changes.
- We need only `k - 1` extra steps, not a full second lap. A full second lap is also correct, but it makes `n` extra windows that we throw away.
- When `k = n`, every answer is the overall maximum. When `k = 1`, every answer is `b[s]`. Both are good quick checks.
- The answers of two neighbouring starts are often equal: a very bright diya is the answer for `k` starts in a row. In the first sample, diya 2 with brightness 8 is the answer for the arcs from diyas 1 and 2.
- The front of the deque can be a virtual index `>= n`, a diya seen on the second lap. That is fine: `% n` turns it into the right diya.

### Why the window on virtual indices is the arc

Take the arc from diya `s`, with `s` from 1 to `n`. Its diyas are `s, s + 1, ..., s + k - 1`, each taken round the circle. In 0-based terms, the start is `s - 1`, and the diyas are `(s - 1 + j) % n` for `j = 0 .. k - 1`. Now look at the virtual window from `s - 1` to `s - 1 + k - 1`. Virtual index `s - 1 + j` stands for diya `(s - 1 + j) % n`. These are the same diyas, in the same order. So the window and the arc are the same thing. The largest virtual index we ever need is `n - 1 + k - 1`, which is `n + k - 2`, the last step of our loop.

Inside one window, two virtual indices never stand for the same diya. They differ by less than `k`, and `k ≤ n`, so their remainders mod `n` are different. That is why each diya is counted at most once in an arc, as the statement wants.

### Another way: blocks of size k

There is a second linear method that needs no deque at all, and it is worth knowing for interviews. Cut the doubled line into blocks of `k`. For every position, store the maximum from the start of its block up to it (a prefix maximum), and the maximum from it to the end of its block (a suffix maximum). Any window of `k` covers the end of one block and the start of the next, so its maximum is `max(suffix[left], prefix[right])`. It is `O(n)` too, but it needs two extra arrays and more care with the last, shorter block. The deque version is shorter and reads the data only once, which is why we use it here.

### Reading the code once more

Compare this code with the lesson's window maximum. The body of the loop is the same four steps. Three small things changed: the loop bound is `n + k - 1`, every read has `% n`, and the answer goes to `i - k + 1`. When a new problem looks different from the lesson, it often is the lesson with a different way of numbering the items. Find that numbering first, then reuse what you know.

### How to test your own code

Before you submit, try these small cases by hand:

- `4 3` with `9 1 1 1`: must print `9 1 9 9`. This catches a missing wrap.
- `4 4` with `5 1 5 2`: must print `5 5 5 5`. This catches `i % n` in the deque and runs past the array end.
- `5 2` with `3 8 1 6 2`: must print `8 8 6 6 3`. If you see `3 8 8 6 6`, your answers are filed under the end of the arc.
- `1 1` with `7`: must print `7`.

### Where this shows up for real

Circles are everywhere in schedules. A ring road with `n` bus stops, the 24 hours of a day, the 7 days of a week, the 12 months of a year: "the busiest 3 hours starting at each hour, where 23:00 wraps to 01:00" is exactly this problem. Round tables, circular buffers in a sound card, and sensors placed round a pipe all give the same shape. The fix is always the same: walk twice, or index with `%`.

### Common mistakes

Most mistakes in this problem are about numbering, not about the deque. Before you debug the deque, print the window bounds and the diyas they stand for, and check them against the arcs you wrote by hand.

- Making only `n - k + 1` windows and forgetting the arcs that go round.
- Pushing `i % n` into the deque, which breaks the age check.
- Storing the answer at the end of the arc instead of the start.
- Running the loop to `2n` and writing answers past `best[n - 1]`.
- Building the doubled list and then using its length `2n` as `n` in the `%`.

### Edge cases our tests check

One diya, `k = 1`, `k = n`, all diyas equal, the brightest diya first (only wrapped arcs see it), the brightest diya last, rising and falling brightness, a long arc where only one start misses the bright diya, and large tests with `k` close to `n`.

### Interview follow-ups

- "Print the dimmest diya of each arc." Flip the comparison: pop while `b[back % n] >= b[i % n]`.
- "Arcs go **anticlockwise**." Reverse the list, solve, and reverse the answers back, taking care to line up the starts.
- "Find the start whose arc has the dimmest brightest diya." Take the minimum of the `n` answers, earliest on ties.
- "The photographer can choose the length too: print the answers for every `k` from 1 to `n`." Running the deque for each `k` is `O(n^2)` in total. For a small `n` that is fine; for a large one, think about how the answer for a fixed start grows with `k`.
- "Each diya can be bright or off, and we want the arc with the most bright diyas." Then a window **sum** on the doubled line is enough: no deque needed, only a running total.

**Reflection: a circle is a line walked twice. Keep the positions on that line inside the deque, use `% n` only to read a value, and the lesson's window maximum works without any other change.**
