## Problem

**Heights of `n` markers are given along a road. A run of markers in a row is steep if its highest and lowest heights differ by at least `d`. Print the length of the shortest steep run, or `-1` if there is none.**

```text
Input              Output
8 5                3
3 4 6 5 9 8 4 7
```

Markers 5 to 7 have heights 9, 8 and 4. The highest is 9, the lowest is 4, and `9 - 4 = 5`, so the run is steep with only 3 markers. No two neighbouring markers differ by 5 or more, so nothing shorter works.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, when a problem asks for the shortest or the longest window with some property, first ask: "if a window has the property, does a bigger window around it have it too?" If yes, two pointers are usually the plan, and the only question left is how to check the property fast.

Let's break the statement into its **key parts**:

- A **run** is a block of markers in a row: `l..r`.
- A run is **steep** when `max(h[l..r]) - min(h[l..r]) >= d`.
- The direction does **not** matter. Up or down, only the highest and the lowest count.
- We want the **fewest markers** in a steep run, `r - l + 1`.
- If no run is steep, print **`-1`**.
- Up to `100000` markers, heights up to `10^6`, and `d` up to `10^9`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int shortestSteep(const vector<long long>& h, long long d);  // shortest length, or -1
```

### Questions about the input

- Can `d` be 0? **Yes.** Then a single marker is steep (`0 >= 0`), and the answer is 1.
- Can `d` be bigger than any possible difference? **Yes.** Heights are at most `10^6`, `d` can be `10^9`. Then the answer is `-1`.
- Can heights repeat? **Yes.** A flat road has no steep run unless `d = 0`.
- Is `n = 1` possible? **Yes.** Then the answer is 1 if `d = 0`, else `-1`.

### Questions about the output

- One number? **Yes.**
- Can it be `n`? **Yes**, when only the whole road is steep.

### Questions about the speed

- How many runs are there? **About `n^2 / 2`, up to `5 · 10^9`.**
- Can we look at every start and grow until steep? **Not when steep runs are long or missing.** Then each start grows to the end of the road.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
d = 5, h = 3 4 6 5 9 8 4 7
shortest steep run: 9 8 4 (markers 5 to 7), length 3
```

**Why this example?** It is the first sample. The steep run of length 3 goes **down**. There is also a steep run going up, `4 6 5 9` from marker 2 to marker 5, but it is longer, 4 markers. A solution that only looks for climbs finds 4 and misses the answer.

```text
d = 5, h = 0 1 2 3 4 9
shortest steep run: 4 9 (markers 5 and 6), length 2
```

**Why this example?** When the 9 arrives, the whole road `0..9` is steep, and so are `1..9`, `2..9`, `3..9` and `4..9`. To find the shortest, the left end has to move **five times** for one new marker. A solution that moves it only once per marker prints 6.

```text
d = 10, h = 5 1 7 3
no steep run  ->  -1
```

**Why this example?** It is the second sample. The highest marker is 7 and the lowest is 1, so even the whole road differs by only 6. The answer is `-1`, and code that starts its best length at 0 and prints it would be wrong.

Some observations:

- **Growing never hurts.** If `l..r` is steep, then any run that contains it is steep too: adding markers can only raise the maximum or lower the minimum. So being steep is **monotone** in the size of the run.
- So for a fixed right end `r`, the steep runs ending at `r` are exactly `l..r` for every `l` up to some point. The shortest of them is the one with the **largest** such `l`.
- When `r` moves right, that largest `l` can only stay or move right. If `l..r` is steep, then `l..r + 1` is steep too. So the left end **never moves back**.
- To check "steep" we need the **max and the min of a sliding window**. That is two deques from the lesson, one for each.

### Brute force

The most direct idea: from every start `l`, grow the run to the right with a running max and min, and stop at the first steep run.

```python
best = -1
for l in range(n):
    top = low = h[l]
    for r in range(l, n):
        top = max(top, h[r])
        low = min(low, h[r])
        if top - low >= d:
            if best == -1 or r - l + 1 < best:
                best = r - l + 1
            break
print(best)
```

The `break` makes it fast when steep runs are short, because each start stops early. But when steep runs are long, or there are none, each start walks to the end of the road. That is about `n^2 / 2`, `5 · 10^9` steps for `n = 100000`. Our anti tests are exactly like that: a gentle random walk where the shortest steep run is tens of thousands of markers long, a flat road with no steep run, and a slow steady climb. On them the C++ version runs for many seconds.

### Optimal

We use **two pointers** `l` and `r`, and two deques of indices:

- `hi` keeps indices whose heights **fall** from front to back. Its front is the **highest** marker in the window.
- `lo` keeps indices whose heights **rise** from front to back. Its front is the **lowest** marker in the window.

For each new right end `r`:

1. Add `r` to both deques, popping from the back as in the lesson: `hi` pops while `h[back] <= h[r]`, `lo` pops while `h[back] >= h[r]`.
2. **While** `l <= r` and the window `l..r` is steep (`h[hi front] - h[lo front] >= d`):
   - record `r - l + 1` if it is shorter than the best so far;
   - if the front of `hi` is `l`, pop it; if the front of `lo` is `l`, pop it;
   - move `l` one step right.

When the inner loop stops, either the window `l..r` is not steep, or `l = r + 1` (only possible when `d = 0`). In both cases the shortest steep run ending at `r` has been recorded: it was the last window before `l` moved past its start.

```python
def shortest_steep(h, d):
    hi = deque()
    lo = deque()
    best = -1
    l = 0
    for r in range(len(h)):
        while hi and h[hi[-1]] <= h[r]:
            hi.pop()
        hi.append(r)
        while lo and h[lo[-1]] >= h[r]:
            lo.pop()
        lo.append(r)
        while l <= r and h[hi[0]] - h[lo[0]] >= d:
            if best == -1 or r - l + 1 < best:
                best = r - l + 1
            if hi[0] == l:
                hi.popleft()
            if lo[0] == l:
                lo.popleft()
            l += 1
    return best
```

Why is it safe to drop only the fronts when `l` moves? Every index in the deques is between `l` and `r`. The smallest index in each deque is its front, because indices are pushed in increasing order. So if index `l` is in a deque at all, it is the front. If it is not the front, it was already popped from the back earlier, and nothing needs to be done.

Why do we check `l <= r`? When `d = 0`, a single marker is steep. After we record it and move `l` past `r`, both deques are empty, and reading their fronts would fail. The check stops the loop first. For `d >= 1` a single marker is never steep, so the loop stops before `l` passes `r` anyway.

Let's run it by hand on the first sample, from index 0, with `d = 5`. Heights `3 4 6 5 9 8 4 7`, indices 0 to 7:

```text
r  h[r]  hi (indices)  lo (indices)   spread       inner loop
0  3     [0]           [0]            3-3 = 0      -
1  4     [1]           [0, 1]         4-3 = 1      -
2  6     [2]           [0, 1, 2]      6-3 = 3      -
3  5     [2, 3]        [0, 1, 3]      6-3 = 3      -
4  9     [4]           [0, 1, 3, 4]   9-3 = 6      record 5 (l=0), drop lo 0, l=1
                       [1, 3, 4]      9-4 = 5      record 4 (l=1), drop lo 1, l=2
                       [3, 4]         9-5 = 4      stop
5  8     [4, 5]        [3, 5]         9-5 = 4      -
6  4     [4, 5, 6]     [6]            9-4 = 5      l=2: length 5, not better; l=3
                                      9-4 = 5      l=3: length 4, not better; l=4
                                      9-4 = 5      record 3 (l=4), drop hi 4, l=5
                       hi [5, 6]      8-4 = 4      stop
7  7     [5, 7]        [6, 7]         8-4 = 4      -
```

The answer is 3. Look at row `r = 6`. The new height 4 pops 8 and 5 from `lo`, so `lo` is just `[6]`: the 4 is the lowest of the window. The window `2..6` is steep, and the left end walks three steps in one go: to 3, to 4, and to 5. Only the window `4..6`, heights `9 8 4`, gives a new best.

> **Note:** The left end moves at most `n` times **in total**, not per `r`. That is the heart of two pointers. Some single steps are long, like the three moves at `r = 6`, but they are paid for by the steps where `l` did not move at all.

### Wrong turns

A first wrong turn is to think only about climbs: "the lowest marker comes first, then the highest". It finds `4 6 5 9` on the first sample and prints 4, missing the downhill `9 8 4`. **Lesson: read the definition again. "Highest minus lowest" has no direction. If you add a direction, you solve a different problem.**

A second wrong turn is `if` instead of `while` for the left end. It feels like "one new marker, one step for the left end". On `0 1 2 3 4 9` with `d = 5`, the 9 makes five windows steep at once, but `if` records only the first, length 6, moves `l` once, and the road ends. It prints 6 instead of 2. On the first sample it prints 5 instead of 3. **Lesson: in two pointers, the slow pointer moves with a `while`. One step of the fast pointer can unlock many steps of the slow one.**

A third wrong turn is the order inside the inner loop. If you move `l` first and record `r - l + 1` after, every length is one too short: you record the window that starts **after** the steep one. On the first sample it prints 2. With `d = 0` it can even print 0. **Lesson: record the window while it is still the window you checked.**

A fourth wrong turn is the speed: the brute force with `break` passes all small tests and many random ones, because random roads have short steep runs. It fails only when steep runs are long, so test that case on purpose. **Lesson: a `break` that makes the average fast does not fix the worst case.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `hi` pop with `<=` and `lo` with `>=`? Yes. Either strict or not works, as long as the fronts stay correct.
- Is the inner loop a `while`, guarded by `l <= r`? Yes.
- Is the length recorded **before** `l` moves? Yes.
- When `l` moves, do we pop a front only if it **equals** `l`? Yes.
- Does `best` start at `-1`, and is a length recorded only if `best == -1` or it is shorter? Yes, so `-1` stays when nothing is steep.

A few notes on the languages:

- **C++**: two `deque<int>`. Heights fit in `int`, but `d` can be `10^9`; `long long` for both keeps the comparison simple.
- **Java**: two `int[]` deques with their own `head` and `tail`.
- **Python**: two `collections.deque`.
- **C and JavaScript**: the same array deques. In JavaScript, numbers up to `10^9` are exact.

[[code-tabs]]

The code has two copies of the lesson's deque, one for each side, and a `while` that moves the left end. That is the whole idea.

## Testing / Reflection

Let's watch the code on the first sample, step by step: when the 9 arrives, the left end moves while the run stays steep; when the 4 arrives, it moves again and finds the run `9 8 4`.

[[visual:ghat-steep-dry-run]]

### What is the time complexity?

Each index is pushed once into `hi` and once into `lo`, and popped at most once from each. The left end `l` moves at most `n` times over the whole run, and each move is `O(1)`. Each pass of the inner loop either moves `l` or stops, so the inner loop runs at most `n + n` times in total. The time complexity is **O(n)**.

| version | work | worst test |
|---|---|---|
| grow from every start | `O(n^2)` | about `5 · 10^9` steps |
| two pointers, rescan max and min | `O(n · w)` | slow when windows are long |
| two pointers, two deques | `O(n)` | about `4 · 10^5` deque steps |

The middle row is a common half-step: two pointers are right, but the max and min of the window are found with a loop each time. When the steep runs are long, the window is long, and the rescan is as slow as the brute force.

Let's count the anti tests. On a flat road with no steep run, the brute force grows every start to the end of the road: `n + (n - 1) + ... + 1`, about `5 · 10^9` steps for `n = 100000`. On the gentle random walk, the steps between markers are at most 3 metres, and `d` is set to the spread of the first half of the road, so every steep run is tens of thousands of markers long. Each start then walks tens of thousands of markers before it stops, again billions of steps in total. The two-pointer version does the same small amount of work on all of them: every marker enters and leaves each deque once, and the left end crosses the road once.

### What is the space complexity?

Two deques, each with at most `n` indices: **O(n)**.

### Why the left end never needs to go back

Suppose the loop has moved the left end past some start `s`. That happened at some right end `r`, and at that moment the run `s..r` was steep and its length was recorded. Any later run that starts at `s`, say `s..r'` with `r' > r`, is longer than `s..r`. So it can never be the shortest steep run: a shorter one is already on record. Starts that the left end has passed are never needed again.

And nothing is missed for the current right end either. For a fixed `r`, the steep runs ending at `r` are the starts `0, 1, ..., t` for some `t`, because steepness is monotone. When the loop for `r` begins, the left end `l` is at most `t + 1`: the run `(l - 1)..(r - 1)` was steep, so `(l - 1)..r` is steep too. If `l <= t`, the loop walks through the steep starts `l, ..., t` and records each one, the last being `t..r`, the shortest. If `l = t + 1`, the shortest steep run ending at `r` is `t..r`, which is one longer than `t..(r - 1)`, already on record. Either way the best is right.

### Ties in the two deques

`hi` pops while `h[back] <= h[r]`, so of two equal heights only the newer one stays. Is that safe? Yes. Both have the same height, and the newer one stays in the window at least as long, so the front still shows the true maximum. With `<` instead, both equal heights stay; the front is still right, the deque is only longer. The same holds for `lo` with `>=` and `>`. What is **not** safe is popping a front that is not equal to `l` "because it is old": the front may be the only copy of the maximum still in the window.

### Reading the code once more

Read the loop in three sentences. "The new marker joins both deques, throwing out the markers it makes useless." "While the window is steep, write down its length and let the oldest marker go." "When it is calm again, wait for the next marker." The first sentence is the lesson's deque, twice. The second is the lesson's calm-stretch loop, turned around: there we shrank while the window was **too wild** and recorded when it was calm; here we record while it is **wild enough** and shrink as long as it stays so. Many window problems are one of these two shapes, so it pays to see which one you have before you write the loop.

### Interesting observations

- The shortest steep run always has its highest and lowest marker at its **two ends**. If the highest were inside, we could cut the end beyond it and still be steep, with fewer markers. So the answer is also "the closest pair `i < j` with `|h[i] - h[j]| >= d`, counted as `j - i + 1`". This gives another way to check your answer by hand.
- With `d = 0`, every marker alone is steep, and the answer is 1. With `d` above the total spread, it is `-1`.
- The longer the answer, the slower the brute force. Our anti tests are built so that the answer is about half the road, or `-1`.
- The two deques do not need each other. They only share the left end `l`. This is why the lesson called it "two deques side by side".

### A second check: the closest pair

The observation above, that the shortest steep run has its highest and lowest marker at its two ends, gives a quick hand check. On the first sample, list the pairs of markers whose heights differ by at least 5: `(3, 9)` at markers 1 and 5, `(4, 9)` at markers 2 and 5, `(9, 4)` at markers 5 and 7, `(3, 8)` at markers 1 and 6, and a few more that are farther apart. The closest pair is markers 5 and 7, two apart, which is a run of 3 markers. It matches the answer. This check is `O(n^2)` too, so it is only for small cases, but it is a different idea from the brute force above, and two different ideas that agree are good evidence.

### How to test your own code

Before you submit, try these small cases by hand:

- `5 4` with `10 8 6 4 2`: must print `3`. A downhill run.
- `6 5` with `0 1 2 3 4 9`: must print `2`. The left end must jump.
- `5 0` with `3 3 3 3 3`: must print `1`.
- `5 1` with `3 3 3 3 3`: must print `-1`.
- `3 5` with `0 2 5`: must print `3`, the whole road.

Then compare with the brute force on a few hundred random roads with `n` up to 15, heights from 0 to 20 and `d` from 0 to 20. Small heights make many equal values, which tests the pops.

### Where this shows up for real

Road and rail engineers mark "ruling gradients": short stretches where the climb or the drop is too much for a loaded vehicle. Weather stations look for the shortest time in which the temperature swung by more than some amount, which is a sign of a storm front. Stock dashboards flag the shortest window in which a price moved by more than 5 percent. Heart monitors look for the shortest time in which the pulse jumped by more than a safe amount. In each case, "highest minus lowest at least `d`, as short as possible" is this problem.

### What if `d = 0`?

It is worth one hand run, because it is the only case where the left end can pass the right end. Take `3 0` with heights `5 5 5`. At `r = 0`, the window `0..0` has spread 0, which is `>= 0`, so we record 1, pop index 0 from both deques, and move `l` to 1. Now `l > r`, both deques are empty, and the guard `l <= r` stops the loop before it reads an empty front. At `r = 1` the same happens. The answer is 1, as it should be. Without the guard, C++ reads the front of an empty deque, which is undefined behaviour, and Python raises an error.

### Common mistakes

- Looking only for climbs, or only for drops.
- Moving the left end with `if` instead of `while`.
- Recording the length after moving `l`.
- Forgetting the `l <= r` guard when `d = 0`, and reading an empty deque.
- Starting `best` at 0 and printing 0 when nothing is steep.
- Popping a front that is not equal to `l`: that removes a marker that is still in the window.
- Using the brute force with `break` and trusting random tests.

### Edge cases our tests check

One marker with `d = 0` and with `d = 1`, two markers exactly `d` apart, the largest `d` (no answer), a flat road, a steady climb and a steady descent, a hill where up and down give the same length, many steep neighbours, a left end that must jump five steps at once, a run that is the whole road, and large anti tests (a gentle random walk, a flat road, a slow climb) where growing from every start is far too slow.

### Interview follow-ups

- "Print the **longest** run that is **not** steep." That is the lesson's calm stretch: the longest run with spread `<= d - 1`. Same two deques, but you record when the window is calm, and shrink while it is not.
- "Also print where the shortest steep run starts, the earliest one on ties." Store `l` together with the length, and replace it only on a strictly shorter length. Two runs of the same length that end at different markers also start at different markers, in the same order, and the loop meets the earlier one first. So the stored start is the earliest.
- "Count the steep runs." For each `r`, the steep runs ending at `r` are `0..r`, `1..r`, ..., `(l - 1)..r`, where `l` is where the loop stopped. So add `l` for each `r`. It is the same loop, one extra line, and the count can reach about `5 · 10^9`: use 64 bits.
- "The department wants every steep run of the shortest length, not only one." Keep a list: when a strictly shorter length is found, clear it; when an equal length is found, add its start. Each run is found once, so the list stays small in total work.
- "Heights arrive one by one, live." The algorithm already reads left to right and never looks back, so it works on a stream. Print the best after each marker.

**Reflection: being steep only gets easier as a run grows, so the left end never goes back, and two pointers fit. The only thing two pointers need from us is the max and min of the window, and two monotonic deques give both in amortized O(1).**
