## Problem

**A graph of `k` hours slides over the Wi-Fi log. In every position it marks one peak hour: the hour with the highest usage, the earliest one on a tie. Print how many different hours were ever marked, and list them in increasing order.**

```text
Input                   Output
6 3                     3
99 10 50 50 10 70       1 3 6
```

The graphs cover hours 1-3, 2-4, 3-5 and 4-6. Their peak hours are 1, 3, 3 and 6. Hours 3 and 4 both used 50 MB, and the earlier one, hour 3, is the one that gets marked.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, notice when a problem asks for **where** something is and not only **what** it is. "The highest usage in each window" is a number. "The peak hour of each window" is a position, and a position needs a tie rule. Ask about ties before you code.

Let's break the statement into its **key parts**:

- A **graph** is a window of exactly `k` hours in a row.
- Its **peak hour** is the hour with the **highest** usage in it.
- On a tie inside one graph, the **earliest** hour wins.
- We collect the peak hours of **all** graphs, and count each hour **once**.
- The output is the count, then the hours in **increasing** order, numbered from 1.
- Up to `100000` hours, usage from `0` to `1000`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> windowPeaks(const vector<int>& u, int k);  // 0-based peak index of every window
```

It has `n - k + 1` entries. Entry `j` is the index of the peak hour of the window that starts at index `j`.

### Questions about the input

- Can `k` be 1? **Yes.** Then every hour is its own graph, and every hour is marked.
- Can `k` be `n`? **Yes.** Then there is one graph and exactly one marked hour.
- Can usage repeat? **Yes**, and often. Usage is at most `1000`, so equal hours are common.
- Can usage be 0? **Yes.** A graph of zeros still has a peak hour: its first hour.

### Questions about the output

- Is an hour marked by many graphs printed many times? **No.** Once.
- In what order? **Increasing.**
- Can the count be 0? **No.** There is always at least one graph.

### Questions about the speed

- How many graphs? **Up to `100000`.**
- How long is one graph? **Up to `100000` hours.**
- Can we scan every graph from scratch? **No.** With `n = 100000` and `k = 50000` that is about `2.5 · 10^9` steps.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 3, usage 99 10 50 50 10 70
peaks (1-based): 1 3 3 6  ->  3 hours: 1 3 6
```

**Why this example?** It is the first sample. In the graph of hours 2-4, the hours 3 and 4 both have 50, and hour 3 must be marked. If hour 4 were marked, the answer would be `1 4 6`.

```text
k = 2, usage 99 50 50
peaks (1-based): 1 2  ->  2 hours: 1 2
```

**Why this example?** It is the smallest case where the tie rule changes the answer. The second graph is `50 50`. The earliest hour is hour 2. A code that keeps the latest equal hour prints `1 3`.

```text
k = 2, usage 50 50 10 10
peaks (1-based): 1 2 3  ->  3 hours: 1 2 3
```

**Why this example?** The peak moves from hour 1 to hour 2, and both have usage 50. Then it moves to hour 3, a different usage. If we decided "is this a new peak?" by comparing **usage**, we would miss hour 2. We must compare **hours**.

Some observations:

- This is a **window maximum**, but we keep the **index** of the maximum, not only its value.
- If a newer hour has usage **strictly higher** than an older hour, the older one can never be a peak again: the newer one beats it in every later window.
- If a newer hour has **equal** usage, the older one **can** still be a peak: it wins the tie in every window that holds both. So equal hours must **stay**.
- The marked hour never moves **back**. When the graph slides right, the old peak either stays marked or leaves; anything new is to its right. So the peak indices of the windows come in non-decreasing order, and repeats are always next to each other.

### Brute force

The most direct idea: for every graph, scan its `k` hours and keep the first highest one.

```python
seen = set()
for j in range(n - k + 1):
    best = j
    for i in range(j, j + k):
        if u[i] > u[best]:
            best = i
    seen.add(best + 1)
```

The strict `>` keeps the earliest hour on a tie. Then we print `len(seen)` and the sorted hours. It is correct, and it is our brute force for small tests. But it does about `k` steps per graph, about `2.5 · 10^9` steps for `n = 100000` and `k = 50000`. Too slow.

### Optimal

We keep a **deque of hour indices**. It follows two rules:

1. Every index is inside the current window.
2. Usage **never rises** from the front to the back. Equal usage is allowed, with the **older** hour in front.

So the front holds the highest usage of the window, and among equal ones the earliest. That is exactly the peak hour.

For each new hour `i`, in this order:

1. **Pop from the back** while `u[back] < u[i]`. Only **strictly** lower hours leave.
2. **Push `i`** at the back.
3. **Pop from the front** if the front index is `<= i - k`: it has left the window.
4. If `i >= k - 1`, the window is full: its peak is the front.

```python
def window_peaks(u, k):
    peaks = []
    dq = deque()
    for i in range(len(u)):
        while dq and u[dq[-1]] < u[i]:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            peaks.append(dq[0])
    return peaks
```

Then we turn the list of peaks into the answer. Because the peak index never goes back, we only compare with the **last hour added**:

```python
hours = []
for p in peaks:
    if not hours or hours[-1] != p + 1:
        hours.append(p + 1)
```

No set and no sort are needed. The hours already come in increasing order.

Let's run it by hand on the first sample, from index 0, with `k = 3`:

```text
i  u[i]  pops at back        deque after push  front old?   peak
0  99    -                   [0]               no           -
1  10    -                   [0, 1]            no           -
2  50    1 (10 < 50)         [0, 2]            no           0
3  50    - (50 < 50 false)   [0, 2, 3]         0 <= 0: pop  2
4  10    -                   [2, 3, 4]         no           2
5  70    4, 3, 2             [5]               no           5
```

The peaks are `0 2 2 5`, so the hours are `1 3 3 6`. After dropping the repeat we print `3` and `1 3 6`.

Look at row `i = 3`. The new hour has usage 50, the same as index 2 at the back. The test `50 < 50` is false, so index 2 stays, and index 3 goes behind it. After index 0 leaves, index 2 is the front: hour 3 is marked, as the tie rule says.

> **Note:** The only change from the usual window maximum is one character: `<` instead of `<=` when popping the back. With `<=` the deque is shorter and the **value** at the front is still the maximum, so a problem that asks only for the value would not notice. A problem that asks for the **position** notices at once.

### Wrong turns

A first wrong turn is to copy the window-maximum code with `<=`. On row `i = 3` it pops index 2, so index 3 is marked for hours 2-4 and 3-5, and the answer becomes `1 4 6`. **Lesson: the pop rule decides which of two equal items survives. Choose it from the tie rule of the problem, not from habit.**

A second wrong turn is in the scan: "count a new peak when the usage changes". On `50 50 10 10` with `k = 2`, the peaks are hours 1, 2 and 3 with usage 50, 50 and 10. Comparing usage counts only two. **Lesson: compare the thing you are counting. We count hours, so compare hours.**

A third wrong turn is the first window. Writing `if i >= k` instead of `if i >= k - 1` skips the graph of hours 1 to `k`. On a rising log like `1 2 3 4 5` with `k = 2`, hour 2 is the peak only of the first graph, and it goes missing. **Lesson: the first full window ends at index `k - 1`. Check the first and the last window by hand.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the back pop use a **strict** `<`? Yes, so equal hours stay, older in front.
- Is the front removed when it is `<= i - k`? Yes.
- Is the peak read when `i >= k - 1`, after the front check? Yes.
- Do we add `p + 1` only when it differs from the last hour added? Yes, and that is enough because peaks never go back.
- Do we print the count first and the hours second? Yes.

A few notes on the languages:

- **C++**: `deque<int>` and a `string` for the output. With `k = 1` the second line has `100000` numbers, so build it once and print it once.
- **Java**: an `int[]` deque with `head` and `tail`, and a `StringBuilder` for the list.
- **Python**: `collections.deque`, and `" ".join` for the list.
- **C and JavaScript**: the same array deque with `head` and `tail`.

[[code-tabs]]

The deque part is the lesson's window maximum with one character changed. The rest is the observation that the peaks never move back.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each hour joins at the back, the two hours with 50 both stay, and from hour 3 on, the front is the peak of the graph that ends there.

[[visual:wifi-peak-dry-run]]

### Why the peaks never go back

Take two neighbouring windows, ending at `i` and at `i + 1`. Let `p` be the peak of the first one. If `p` has left, every hour of the second window is to the right of `p`, and we are done. If `p` is still inside, look at any hour `h` of the second window that comes before `p`. That hour was also in the first window, and `p` beat it there. Could they be equal? No: then `h`, being earlier, would have won the tie. So `u[h] < u[p]`, and `h` cannot be the peak of the second window either. Either way, the new peak is at `p` or to its right.

In the deque this is easy to see: the front index only changes by popping the front (the next index is larger) or by popping everything and pushing `i` (the largest index so far).

### What is the time complexity?

Every index is pushed once and popped at most once, so the deque part is **O(n)**. The scan over the `n - k + 1` peaks is **O(n)** too. So the time complexity is **O(n)** in total.

| version | work per graph | worst test |
|---|---|---|
| scan each graph | `O(k)` | about `2.5 · 10^9` steps |
| deque of indices | amortized `O(1)` | about `2 · 10^5` pushes and pops |

With the strict `<`, equal hours stay in the deque, so it can be longer than with `<=`. Is it still `O(n)`? Yes: each index is still pushed once and popped once. A log where every hour is equal is the longest case, with up to `k` indices in the deque, and it is still linear.

### What is the space complexity?

The deque holds at most `k` indices, the peaks list has `n - k + 1` entries, and the answer at most `n`: **O(n)**.

### Interesting observations

- With `k = 1` every hour is marked, and the answer is `n` followed by `1 2 ... n`.
- With `k = n` the answer is one hour: the earliest hour with the largest usage.
- When usage **falls** all the time, every window's first hour is its peak, so hours `1` to `n - k + 1` are marked.
- When usage **rises** all the time, every window's last hour is its peak, so hours `k` to `n` are marked.
- The count is also the number of times the front of the deque **changes** while windows are read, plus one.

### How to test your own code

Before you submit, try these small cases by hand:

- `3 2` with `99 50 50`: must print `2` and `1 2`. This catches `<=` on the back pop.
- `4 2` with `50 50 10 10`: must print `3` and `1 2 3`. This catches a dedup by usage.
- `5 2` with `1 2 3 4 5`: must print `4` and `2 3 4 5`. This catches a missing first window.
- `5 1` with `7 7 7 7 7`: must print `5` and `1 2 3 4 5`.

### Check yourself with a stress test

Ties are easy to get wrong and hard to spot by eye, so a small stress test pays off. Write the brute force from above, generate a few hundred random logs with `n` up to 10 and usage from only 3 values (so ties happen all the time), run both programs and compare. If they differ, print the smallest log that fails. Most bugs in this problem show up on a log of 3 or 4 hours, and a log that short is easy to trace by hand.

### Reading the code once more

Look at the loop body again. It has four lines, and each one maps to one sentence. "Strictly lower hours behind me are useless." "I join at the back." "The oldest one may have left." "The front is the answer." If you can say these four sentences in this order, you can write the window maximum, the window minimum and this tie-aware version without looking anything up. Only the comparison in the first line changes between them.

### Where this shows up for real

Dashboards often mark "the busiest minute of the last hour" on a moving chart. Which minute gets the label matters to the person reading it, so the tie rule is part of the design. The same idea, "the position of the window maximum", is used to pick a leader in each time slot, to find the best frame in a short video clip, and in many contest problems where the answer is an index, not a value.

### Common mistakes

- Popping equal hours from the back, so the latest equal hour wins.
- Reading the first window too late, with `i >= k`.
- Deciding "new peak" by usage, not by hour.
- Using a set and a sort when the hours already come in order: correct, but slower and longer.
- Printing 0-based hours.
- Building the output with many small prints in a slow language when `k = 1`.

### Edge cases our tests check

A single hour, `k = 1`, `k = n`, all hours equal, all hours 0, rising and falling logs, equal peaks that sit inside one graph, equal peaks exactly `k` hours apart, blocks of equal usage, and large tests with many ties and with every hour marked.

### Interview follow-ups

- "Mark the **latest** hour on a tie instead." Use `<=` in the back pop.
- "Mark the **quietest** hour, the lowest usage." Flip the comparison: pop while `u[back] > u[i]`.
- "For each hour, print how many graphs marked it." Each hour is marked by a block of consecutive windows, because the peaks never go back. Count the run length of each repeat in the peaks list.
- "Mark both the busiest and the quietest hour of each graph, and count the hours that were ever either." Run two deques side by side, one for each, and merge the two sorted lists of hours at the end, dropping repeats.
- "The log is live: after each hour, print the peak of the last `k` hours." Run the same loop and print the front each time. Each hour is amortized `O(1)`.

**Reflection: a window maximum that must report a position needs a tie rule, and the tie rule lives in one character of the back pop. Once the earliest peak is at the front, the fronts only move forward, so the distinct peaks fall out in order.**
