## Problem

**Ruchi's scores are given match by match. Look at every stretch of `k` matches in a row, take the lowest score in it (the floor), and find the stretch with the highest floor. Print the floor and the first match of the earliest such stretch.**

```text
Input              Output
6 3                38 3
45 12 60 38 70 55
```

The stretches of 3 matches are `45 12 60`, `12 60 38`, `60 38 70` and `38 70 55`. Their floors are 12, 12, 38 and 38. The best floor is 38. Two stretches have it, and the earlier one starts at match 3.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, say the problem back in your own words before you code. Here: "for every window of size `k`, take its minimum; then take the maximum of those minimums, and report the first window that reaches it." Saying it like this shows two separate jobs: a window minimum, and a scan for the best.

Let's break the statement into its **key parts**:

- A **stretch** is exactly `k` matches in a row. Not fewer, not more.
- The **floor** of a stretch is its **lowest** score.
- We want the **highest** floor over all stretches.
- On a tie, the **earliest** stretch wins.
- Matches are numbered from **1**, but our arrays start at 0.
- Up to `100000` matches, scores from `0` to `400`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> windowMins(const vector<int>& s, int k);  // floor of every stretch, left to right
```

The list has `n - k + 1` entries. Entry `j` (0-based) is the floor of the stretch that starts at match `j + 1`. Once we have the list, the answer is a simple scan.

### Questions about the input

- Can `k` be 1? **Yes.** Then each stretch is one match, and the floor is the score itself.
- Can `k` be equal to `n`? **Yes.** Then there is exactly one stretch: the whole list.
- Can a score be 0? **Yes.** A duck is a real score, and a floor of 0 is a real answer.
- Can scores repeat? **Yes.** Many matches can have the same score, so ties are common.

### Questions about the output

- How many numbers do we print? **Two**: the floor and the first match.
- Is the match number 0-based? **No.** It starts at 1.
- Which stretch on a tie? **The earliest.**

### Questions about the speed

- How many stretches can there be? **Up to `100000`.**
- How long can one stretch be? **Up to `100000` matches.**
- So can we find each floor with a fresh loop over `k` matches? **No.** With `n = 100000` and `k = 50000` that is about `2.5 · 10^9` steps.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 3, scores 45 12 60 38 70 55
floors: 12 12 38 38  ->  best 38, first at match 3
```

**Why this example?** It is the first sample. The low 12 stays the floor for two stretches, until it leaves. The best floor 38 is reached twice, so the tie rule decides the answer.

```text
k = 3, scores 1 2 3 4 5
floors: 1 2 3  ->  best 3, first at match 3
```

**Why this example?** Every new score is higher than the old ones. So the floor of each stretch is the score that is **about to leave**. If we forget to remove a match when it leaves, or remove it one step late, the old low score stays and we print a floor that is too small.

```text
k = 2, scores 9 1 9 1 9
floors: 1 1 1 1  ->  best 1, first at match 1
```

**Why this example?** Every stretch has the same floor. The answer must be match 1. A scan that uses `>=` would move to match 4, the last stretch, and print `1 4`.

Some observations:

- Two neighbouring stretches share `k - 1` matches. When we slide by one, **one match leaves on the left and one joins on the right**. Most of the work of the old stretch can be reused.
- If a newer match has a score **lower than or equal to** an older match, the older one can **never be the floor again**: the newer one is just as low and stays in the window longer.
- So the matches that still matter, from old to new, have **rising** scores. The oldest of them is the floor.
- The tie rule is about the second job, the scan. It has nothing to do with the deque.

### Brute force

The most direct idea: for every start `j`, loop over the `k` matches and take the minimum.

```python
best, start = -1, 0
for j in range(n - k + 1):
    low = min(s[j:j + k])
    if low > best:
        best, start = low, j
print(best, start + 1)
```

It is correct, and it is our brute force for small tests. But it does `k` steps for each of the `n - k + 1` stretches. For `n = 100000` and `k = 50000` that is `50001 · 50000`, about `2.5 · 10^9` steps. Even in C++ that is several seconds. We need to reuse work between stretches.

### Optimal

We keep a **deque of match indices**. It follows two rules:

1. The indices are in the window: none is older than `i - k + 1`.
2. Their scores **rise** from the front to the back. So the front is the lowest score in the window.

For each new match `i`, we do four things, in this order:

1. **Pop from the back** while the score at the back is `>= s[i]`. Those matches can never be the floor again.
2. **Push `i`** at the back.
3. **Pop from the front** if the front index is `<= i - k`. That match has left the window.
4. If `i >= k - 1`, the window is full: its floor is `s[front]`.

```python
def window_mins(s, k):
    mins = []
    dq = deque()
    for i in range(len(s)):
        while dq and s[dq[-1]] >= s[i]:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            mins.append(s[dq[0]])
    return mins
```

Then we scan the floors with a **strict** `>`. The first time we meet the best value, we keep it. A later equal value does not replace it.

Let's run it by hand on the first sample, from index 0, with `k = 3`:

```text
i  s[i]  pops at back      deque after push  front old?   floor
0  45    -                 [0]               no           -
1  12    0 (45 >= 12)      [1]               no           -
2  60    -                 [1, 2]            no           12
3  38    2 (60 >= 38)      [1, 3]            no           12
4  70    -                 [1, 3, 4]         1 <= 1: pop  38
5  55    4 (70 >= 55)      [3, 5]            no           38
```

The floors are `12 12 38 38`. The scan meets 12 at `j = 0`, then 38 at `j = 2`. At `j = 3` the floor is 38 again, but `38 > 38` is false, so we keep `j = 2`. We print `38 3`.

Look at row `i = 4`. Index 1 (the score 12) was still at the front, but the window ending at 4 is matches 2 to 4. So `1 <= 4 - 3` and it leaves. Only then do we read the floor. If we read the floor first, we would print 12 for that window, which is wrong.

> **Note:** The deque stores **indices**, not scores. A score alone cannot tell us when it left the window. The index can, and it also gives the score for free: `s[dq[0]]`.

### Wrong turns

A first wrong turn is the tie rule. Using `>=` in the scan feels harmless, because the floor printed is still right. But the start printed is the **last** best stretch. On the first sample that prints `38 4`. **Lesson: when a statement has a tie rule, test a case where the tie really happens.**

A second wrong turn is the window edge. Writing `dq[0] < i - k` instead of `dq[0] <= i - k` keeps one extra match. Each window is then `k + 1` long. On `1 2 3 4 5` with `k = 3`, the window ending at match 4 still holds match 1 with score 1, so its floor comes out as 1 and the final answer is wrong. **Lesson: write the window as a range, `i - k + 1` to `i`, and remove exactly the indices outside it.**

A third wrong turn is the order of the steps. If you read `s[dq[0]]` before you drop the old front, the floor of that window can be a score that already left. **Lesson: first make the deque describe the window, then read from it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the deque pop from the back with `>=`? Yes. With `>` it also works, but the deque gets longer.
- Is the front removed when it is `<= i - k`? Yes, and an `if` is enough, because only one index leaves per step.
- Is the floor read only when `i >= k - 1`? Yes. Before that the window is not full.
- Does the scan start with `best = -1`, below every possible score? Yes, so the first floor always becomes the best, even if it is 0.
- Do we print `start + 1`? Yes, because matches are numbered from 1.

A few notes on the languages:

- **C++**: `deque<int>` works well. Scores fit in `int`.
- **Java**: we use an `int[]` deque with `head` and `tail`, as in the lesson. `ArrayDeque<Integer>` would also work, but boxing every index is slower.
- **Python**: `collections.deque` gives `pop`, `append` and `popleft` in `O(1)`. Never use `list.pop(0)` here: it is `O(n)`.
- **C and JavaScript**: the same array deque with `head` and `tail`.

[[code-tabs]]

The function only builds the list of floors. The tie rule lives in the short scan after it. Keeping the two jobs apart makes each one easy to check.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each match joins at the back, and from match 3 on, the front of the deque gives the floor of the stretch that ends there.

[[visual:steady-batter-dry-run]]

### Why the deque is always right

It helps to say exactly what the deque holds, and check that each step keeps it true. After step 3 for match `i`, the deque holds, from front to back, every index `j` in the window `i - k + 1 .. i` such that **no later index in the window has a score `<=` s[j]**. Let's call these the **candidates**: each one could still be the floor of some future window.

- Step 1 removes the back indices whose score is `>= s[i]`. Now `i` is a later index with a score `<=` theirs, so they are no longer candidates. Indices further in front have scores `< s[i]` (the scores rise), so they stay candidates.
- Step 2 adds `i`. Nothing is later than `i`, so it is a candidate.
- Step 3 removes the front if it is outside the window. Only the oldest index can be outside, because the window moves by one.

The candidates have rising scores by this definition: if a front one had a score `>=` a later one, it would not be a candidate. So the front has the lowest score among the candidates. And every index in the window that is not a candidate has some later index with a score `<=` its own, so the true minimum is always a candidate too. That is why `s[dq[0]]` is the floor.

### What is the time complexity?

Follow one index. It is pushed once. It is popped at most once, from the back or from the front. So over the whole run there are at most `n` pushes and `n` pops. The time complexity is **O(n)** for the floors and **O(n)** for the scan.

| version | work for one stretch | worst test |
|---|---|---|
| min over `k` scores | `O(k)` | about `2.5 · 10^9` steps |
| deque of indices | amortized `O(1)` | about `2 · 10^5` pushes and pops |

One single step can pop many indices from the back. That is fine. Those indices were each pushed once, so the total is still at most `n`.

### What is the space complexity?

The deque holds at most `k` indices, and the list of floors has `n - k + 1` entries: **O(n)**. We could even skip the list and scan while we build it, which needs only `O(k)` extra space.

### Interesting observations

- The answer is a **max of mins**. The inner min needs the deque. The outer max is a plain running maximum, because the floors arrive one by one and we never remove any of them.
- When the scores **fall**, nothing is ever popped from the back, and the deque can grow to `k` entries. When they **rise**, every new match pops everything, and the deque has one entry. Both cases are `O(n)` in total.
- With `k = 1` the deque always holds one index, and the answer is the earliest largest score.
- With `k = n` there is one stretch, and the answer is the smallest score with start 1.
- The scores are small, at most `400`, so many ties happen on purpose in our tests.

### How to test your own code

Before you submit, try these small cases by hand:

- `5 3` with `1 2 3 4 5`: must print `3 3`. This catches a window that is one too long.
- `5 2` with `9 1 9 1 9`: must print `1 1`. This catches the tie rule.
- `1 1` with `0`: must print `0 1`. This checks a floor of 0. If your `best` starts at 0 and the comparison is strict, the start is never updated, so it must already point at the first stretch.
- `6 4` with `100 7 100 100 100 100`: must print `100 3`.

### Where this shows up for real

Selectors, coaches and analysts often prefer **consistency** to peaks. "The worst score in the last 10 innings" or "the slowest lap in the last 5 laps" are window minimums. Servers do the same with response times: "the best guaranteed speed over any 60 seconds" is a max of window minimums. The same deque appears in signal processing, where a running minimum filter removes short spikes from a sensor, and in trading tools that show the lowest price of the last `k` days.

### Common mistakes

- Using `>=` in the final scan, so ties pick the last stretch.
- Removing the front with `< i - k`, which makes every window `k + 1` long.
- Reading the floor before removing the old front.
- Storing scores in the deque instead of indices, and then not knowing when a score left.
- Printing the 0-based start instead of `start + 1`.
- Using `list.pop(0)` in Python, which turns the solution into `O(n · k)` again.

### Edge cases our tests check

A single match, `k = 1`, `k = n`, all scores equal, all scores 0, rising scores, falling scores, a single low score in the middle of high ones, long runs of equal scores, and large tests with `100000` matches where the best stretch appears many times.

### Interview follow-ups

- "Print the floor of every stretch, not only the best." The function already returns that list.
- "Find the stretch with the **lowest ceiling**, the smallest maximum." Flip both comparisons: a deque with falling scores for the maximum, and a scan for the smallest value.
- "Let the selectors choose `k` too: the best floor over all lengths from `a` to `b`." Running the deque for every length is `O(n · (b - a + 1))`. There is a faster way with a monotonic stack, which you met in the previous chapter.
- "What if two batters are compared?" Run the same function on both score lists and compare the two best floors. The deque is reused, nothing new is needed.
- "Use less memory: the scores do not fit in memory, they come from a file." The deque needs only the last `k` indices and their scores, so store pairs `(index, score)` in it and never keep the full list.
- "Scores arrive live, one per match. After each match, print the best floor so far." Keep the deque and the running best. Each match is `O(1)` amortized.

**Reflection: a window minimum is a deque of indices with rising values, cleaned at the back by each new match and at the front by the window's edge. The tie rule is a separate, tiny job: a strict `>` keeps the first best.**
