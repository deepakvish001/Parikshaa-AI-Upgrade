## Problem

**Given `n` ledger entries `a[1..n]` and a window length `k`, print, for every window of `k` entries in a row, the first negative entry in it (reading left to right), or 0 if the window has none.**

```
Input:
8 3
5 -2 7 -4 -1 6 3 8

Output:
-2 -2 -4 -4 -1 0
```

There are 6 windows of 3 entries. The first, `5 -2 7`, has 1 loss, -2. The second, `-2 7 -4`, has 2 losses, and -2 comes first. The last, `6 3 8`, has no loss at all, so it gets 0. We print 1 number per window, on 1 line.

## Understand The Problem

Let's not jump to code. First let's be exact about which windows there are and what "first" means.

A window is **`k` entries in a row**. With 0-based indices, the window that **ends** at index `i` is `i - k + 1 .. i`. The first full window ends at `i = k - 1`, the last at `i = n - 1`. So there are **`n - k + 1` windows**, and we print exactly that many numbers. In the example, `8 - 3 + 1 = 6`.

Inside a window, **"first" means leftmost**, the earliest day. It is not the smallest number and not the last loss. In the window `-1 -5` the answer is -1: it comes first, even though -5 is the bigger loss.

**A loss is a negative entry.** An entry of 0 is a quiet day, not a loss. So a window like `4 0` prints 0 because it has no loss, and that printed 0 has nothing to do with the 0 inside it.

The shape of the solution, before we know it:

```
read a -> for every window: find its leftmost negative entry (or 0) -> print all answers on 1 line
```

> **Note:** When a problem says "first", ask "first by what?". Here it is first by position, left to right. A solution that picks the smallest or the latest value answers a different question and still looks reasonable on many inputs.

### Questions about the input

- How many entries? **From 1 to 2 · 10^5.**
- How long is a window? **From 1 to `n`.** With `k = 1` every entry is its own window. With `k = n` there is 1 window.
- How big is an entry? **From -10^9 to 10^9.** An entry fits in a 32-bit `int`, but we read it as 64-bit to be safe and simple.
- Can there be no losses at all? **Yes.** Then every window prints 0.

### Questions about the output

- How many numbers? **Exactly `n - k + 1`,** on 1 line, separated by spaces.
- What if a window has several losses? **Print the leftmost.**
- How big can the output be? **Up to 2 · 10^5 numbers.** In C++ and Java, build the line in a buffer and print once; printing number by number with `endl` or `System.out.print` is slow.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 8, k = 3`, entries `5 -2 7 -4 -1 6 3 8` → `-2 -2 -4 -4 -1 0`.

**Why this example?** The losses appear and then leave. -2 is the answer for 2 windows and then must stop being the answer. -4 does the same. The last window has no loss at all. A solution that forgets to throw away old losses fails here.

**Example 2:** `n = 5, k = 2`, entries `-1 -5 4 0 -3` → `-1 -5 0 -3`.

**Why this example?** The first window has 2 losses, -1 and -5. The first is -1, the most negative is -5, and the last is -5. Only "first" gives -1. The window `4 0` checks that 0 is not a loss.

**Example 3:** `n = 4, k = 4`, entries `1 2 3 4` → `0`.

**Why this example?** `k = n` gives 1 window, and it has no loss. It checks both the single-window case and the empty answer.

Let's start from index 0 on Example 1 and answer each window by hand:

```
index: 0  1  2  3  4  5  6  7
entry: 5 -2  7 -4 -1  6  3  8
```

- Window `0..2` = `5 -2 7`: walk from the left, 5 no, -2 yes. Answer -2.
- Window `1..3` = `-2 7 -4`: -2 yes at once. Answer -2.
- Window `2..4` = `7 -4 -1`: 7 no, -4 yes. Answer -4.
- Window `3..5` = `-4 -1 6`: -4 yes. Answer -4.
- Window `4..6` = `-1 6 3`: -1 yes. Answer -1.
- Window `5..7` = `6 3 8`: no loss. Answer 0.

That is the brute force in words: for every window, walk from its left end until the first loss.

Observations:

- **Only the losses matter.** Positive and 0 entries never become an answer.
- **The answer of a window is the leftmost loss whose index is still inside it.** The losses at indices 1, 3 and 4 are, in order, the only candidates.
- **When the window moves right, its left edge moves right.** A loss that was first can fall off the left edge, and then the next loss in order becomes first.
- **Losses leave in the same order they came in.** Index 1 leaves before index 3, and index 3 before index 4. First in, first out: that is a **queue**.

### Brute force

The plain way walks each window from its left end.

```
for start = 0 to n - k:
    first = 0
    for j = start to start + k - 1:
        if a[j] < 0: first = a[j], stop
    print first
```

It is clearly correct: it reads each window left to right and stops at the first loss.

How slow is it? When losses are common, the walk stops early and it is fast. But when losses are rare, almost every walk goes all `k` steps. Think of a ledger where only the very last day is a loss. Then each of the `n - k + 1` windows is walked fully, `(n - k + 1) · k` steps in all. At `k = n / 2` that is about `n^2 / 4`, and for `n = 2 · 10^5` it is **10^10 steps**. That is far too slow for a 1 or 2 second limit. Our tests contain exactly such a ledger, and the brute force in Java runs out of time on it. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** A brute force that "usually stops early" is judged by its worst input, not its typical one. Ask: what input makes the early stop never happen? Here it is a ledger with almost no losses.

### Optimal

From the observations: the candidates are the loss indices, in order, and they leave from the front in the same order they arrived. So let's keep them in a **queue of indices**:

- When we reach index `i` and `a[i] < 0`, push `i` at the **back**.
- When we answer the window `i - k + 1 .. i`, the front of the queue is the oldest loss we still remember. If its index is **less than `i - k + 1`**, it is left of the window: pop it, and look at the new front. Repeat.
- Now the front, if any, is inside the window, and it is the leftmost loss there, because the queue is in index order. Print `a[front]`. If the queue is empty, print 0.

Why do we store **indices** and not the values? Because to know if a loss has left the window, we need to know **where** it was. The value -2 alone does not tell us if it is still inside. With the index, the test is 1 comparison: `front < i - k + 1`.

Let's check the bound on the drop. The window that ends at `i` starts at `i - k + 1`. An index equal to `i - k + 1` is the **first entry of the window**, still inside, so it must stay. Only indices strictly less than `i - k + 1` leave. Writing `<=` would throw away a loss that is still in the window.

Let's walk Example 1 with the queue. Indices are 0-based; the queue holds indices.

- `i = 0`: `a[0] = 5`, not a loss. The first window is not full yet.
- `i = 1`: `a[1] = -2`, push 1. Queue: `[1]`. Not full yet.
- `i = 2`: `a[2] = 7`. Window `0..2`. Front 1 is not less than 0, it stays. Answer `a[1] = -2`.
- `i = 3`: `a[3] = -4`, push 3. Queue: `[1, 3]`. Window `1..3`. Front 1 is not less than 1, it stays. Answer -2.
- `i = 4`: `a[4] = -1`, push 4. Queue: `[1, 3, 4]`. Window `2..4`. Front 1 is less than 2: pop. Queue `[3, 4]`. Front 3 stays. Answer -4.
- `i = 5`: `a[5] = 6`. Window `3..5`. Front 3 stays. Answer -4.
- `i = 6`: `a[6] = 3`. Window `4..6`. Front 3 is less than 4: pop. Queue `[4]`. Answer -1.
- `i = 7`: `a[7] = 8`. Window `5..7`. Front 4 is less than 5: pop. Queue empty. Answer 0.

We print `-2 -2 -4 -4 -1 0`, the same as by hand.

How fast is this? The inner `while` can pop several times for 1 window, so it can look slow. But **every index is pushed at most once and popped at most once** over the whole run. So all the pops together are at most `n`. Add the `n` steps of the outer loop, and the total is O(n). This "count the total pops, not the pops per step" argument is worth remembering; it comes back with every queue and stack trick.

**Why is it correct?** At the moment we answer window `i - k + 1 .. i`, the queue holds, in increasing order, every loss index up to `i` that has not been popped. We pop only indices less than `i - k + 1`, which are outside this window and every later one, since windows only move right. So after the pops, the queue holds exactly the loss indices inside the window, in order, and the front is the leftmost one.

Now the tempting wrong turns.

The first is to **remember only the latest loss**. It feels efficient: 1 variable, `last`, updated whenever `a[i] < 0`. It handles windows with 1 loss perfectly. **But this gives the wrong answer!** On Example 1, the window `-2 7 -4` has 2 losses, and `last` holds index 3, so it prints -4 instead of -2. The lesson: 1 variable can only answer "latest"; for "earliest still inside" you need all the candidates in order.

The second is to **push but never pop**. The code keeps a queue, prints `a[front]`, and is right for the first few windows. On Example 1 it prints -2 for every window, because index 1 never leaves the front. The window `6 3 8` gets -2 instead of 0. The drop step is the whole point of the window: what goes out must go out.

The third is to **print the smallest entry** of the window. "The first negative" and "the most negative" sound close, and on Example 1 they agree on 5 of 6 windows. On Example 2, the window `-1 -5` gives -5 instead of -1. Read the statement for the exact rule, and test with a window that has 2 losses in increasing size.

> **Note:** The drop test is `front < i - k + 1`, strictly less. Check it on the window's own first index: `front = i - k + 1` is inside and must stay.

**C++: a `deque<int>` of loss indices, and 1 output string.**

```cpp
deque<int> neg;
string out;
for (int i = 0; i < n; i++) {
    if (a[i] < 0) neg.push_back(i);
    if (i >= k - 1) {
        while (!neg.empty() && neg.front() < i - k + 1) neg.pop_front();
        long long first = neg.empty() ? 0 : a[neg.front()];
        if (i > k - 1) out += ' ';
        out += to_string(first);
    }
}
cout << out << "\n";
```

The line is built once and printed once. With 2 · 10^5 numbers this matters: many small writes with `endl` would flush each time.

**Java: an `ArrayDeque<Integer>` and a `StringBuilder`.**

```java
ArrayDeque<Integer> neg = new ArrayDeque<>();
StringBuilder out = new StringBuilder();
for (int i = 0; i < n; i++) {
    if (a[i] < 0) neg.addLast(i);
    if (i >= k - 1) {
        while (!neg.isEmpty() && neg.peekFirst() < i - k + 1) neg.pollFirst();
        long first = neg.isEmpty() ? 0 : a[neg.peekFirst()];
        if (i > k - 1) out.append(' ');
        out.append(first);
    }
}
System.out.println(out);
```

`peekFirst()` returns an `Integer`, and comparing it with `<` to an `int` unboxes it, which is fine. Comparing 2 `Integer` objects with `==` would not be: always compare with `<`, `>` or `.equals`.

## Writing The Solution

If the queue picture is clear, the code is short. Sanity checks first:

- Does the queue hold **indices**, not values?
- Is a loss pushed at the back only when `a[i] < 0`, so 0 is not a loss?
- Is the first answer given at `i = k - 1`, and the last at `i = n - 1`?
- Is the drop test `front < i - k + 1`, strictly less?
- Is an empty queue answered with 0?
- Is the whole line built in a buffer and printed once?

[[code-tabs]]

All 5 programs push every loss index at the back, pop the front indices that are left of the window before each answer, and print `a[front]` or 0. C and JavaScript use a plain array with a `head` pointer instead of a deque: popping the front is just `head++`, and since every index is pushed once, the array never needs more than `n` boxes.

## Testing / Reflection

Let's run the code on Example 1 and watch the queue grow at the back and shrink at the front.

[[visual:first-loss-dry-run]]

Indices 1, 3 and 4 join the queue as their losses appear. Index 1 leaves when the window starts at 2, index 3 when it starts at 4, and index 4 when it starts at 5. The fronts give -2, -2, -4, -4, -1, and the empty queue gives 0.

**Time complexity:** O(n). Each index is pushed at most once and popped at most once, and each window does 1 extra check. For `n = 2 · 10^5` that is under 10^6 steps, against 10^10 for the brute force on a ledger with almost no losses.

**Space complexity:** O(n) for the queue in the worst case, when every entry is a loss. The output line is also O(n).

Interesting observations:

- **Store positions, not values, when you must know if something left.** The window edge is a position.
- **Things that leave in arrival order belong in a queue.** The oldest loss leaves first.
- **A `while` inside a `for` can still be O(n) in total.** Count how many times each item can be popped.
- **"First", "smallest" and "last" are 3 different rules.** Tests need a window where they differ.
- **0 is printed for "none", and 0 is also a possible entry.** Here that is safe, because 0 is never a loss, so a printed 0 always means "no loss".

How we tested it:

- The brute force, walking every window, checked every small test.
- Windows with 2 or more losses of different sizes catch "last loss" and "most negative".
- A ledger whose only loss is the first entry catches a queue that never pops.
- A ledger whose only loss is the last entry makes the brute force walk about 10^10 steps.
- Ledgers full of 0 check that 0 is not a loss.
- `k = 1`, `k = n` and entries of size 10^9 check the bounds and the number format.

Common mistakes:

- Keeping only the latest loss.
- Never popping old indices.
- Printing the most negative entry.
- Popping with `<=`, which throws out the window's own first entry.
- Storing values in the queue, so the drop test is impossible.
- Treating 0 as a loss.
- Printing number by number with a flush each time.

Related problems in this chapter: `min-recolor-k-run` (a window count kept with one in, one out), `window-all-distinct-count` (a window that needs a frequency table instead of a count), and `window-sums-printout` (another problem that prints 1 answer per window).

Interview follow-ups:

- **What if we want the last loss of each window?** Then 1 variable is enough: the latest loss index, valid if it is at least `i - k + 1`.
- **What if we want the most negative entry of each window?** Then a plain queue is not enough; keep a deque in increasing value order, which is the sliding minimum.
- **What if queries come as arbitrary ranges `l..r`, not windows that slide?** Precompute `nextNeg[i]`, the first loss at or after `i`, from right to left. Then the answer is `a[nextNeg[l]]` if `nextNeg[l] ≤ r`, else 0. This even solves our problem with no queue at all.
- **What if memory is tight?** The `nextNeg` idea or a single pointer that walks forward to the next loss also works in O(n) with O(1) extra space besides the input.
- **What if the entries arrive as a stream and you cannot store them all?** The queue needs only the losses inside the current window, at most `k` of them.

**Revision card:** queue of loss indices, oldest at the front; push `i` when `a[i] < 0`; for the window ending at `i`, pop while `front < i - k + 1`; answer `a[front]` or 0; each index in and out once, O(n).

**When the oldest candidate is the answer and candidates expire from the left, keep their positions in a queue, pop what has fallen out, and read the front.**
