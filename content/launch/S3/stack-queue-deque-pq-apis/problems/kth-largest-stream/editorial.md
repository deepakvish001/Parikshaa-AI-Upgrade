## Problem

**Scores arrive one at a time. After each one, print the `k`-th largest score so far, or `-1` while fewer than `k` scores have arrived.**

```
Input:
7 3
50 20 80 80 10 90 60

Output:
-1
-1
20
50
50
80
80
```

With `k = 3`, the first 2 lines have no cutoff yet. After 50, 20 and 80, the top 3 are 80, 50 and 20, so the cutoff is 20. The 2nd 80 pushes 20 out of the top 3, and the cutoff becomes 50. The 10 is too small to matter. 90 pushes 50 out, so the top 3 are 90, 80 and 80, and the cutoff is 80. Finally 60 is below 80 and changes nothing.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The `k`-th largest counts copies.** If the scores are 80, 80 and 50, the 1st largest is 80 and the 2nd largest is also 80. Sort the scores from high to low, and take the `k`-th one.
- **`k` is fixed for the whole input.** It never changes between lines.
- **Before `k` scores have arrived, print `-1`.** So lines 1 to `k − 1` are always `-1`, and line `k` is the first real cutoff.
- **Every score stays forever.** No score is ever removed. Scores only arrive.
- **Every score prints 1 line.** So the output has exactly `n` lines.

The shape of the solution, before we know it:

```
read n and k -> for each score: update what we remember -> print the k-th largest or -1
```

> **Note:** "The `k`-th largest of everything so far" sounds like it needs everything so far. It does not. A score that is not among the top `k` now can never come back into the top `k`, because scores only arrive and never leave. So we only need to remember `k` scores. This is the idea the whole solution rests on.

### Questions about the input

- How many scores? **From 1 to 10^5.**
- How big is `k`? **From 1 to `n`.** Both ends are interesting. With `k = 1` the cutoff is the best score so far. With `k = n` there is only 1 real line, the last one, and it is the smallest score of all.
- How big is a score? **From 1 to 10^6.** We only compare scores, never add them, so a plain `int` is safe and nothing overflows.

### Questions about the output

- How many lines? **Exactly `n`**, 1 per score.
- What is on a line? `-1`, or 1 of the scores that has arrived.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `k = 3`, scores `50 20 80 80 10 90 60` → `-1 -1 20 50 50 80 80`.

**Why this example?** It has a repeated score, 80, that enters the top 3 2 times. It has a score, 10, that is too small to enter at all, and a score, 90, that enters at the very top. The cutoff changes on some lines and stays the same on others. A program that loses copies, or that keeps the wrong end of the scores, fails here.

**Example 2:** `k = 1`, scores `4 9 2 9 7` → `4 9 9 9 9`.

**Why this example?** With `k = 1` the answer is simply the best score so far. That makes the wrong kind of heap easy to see: a program that keeps the smallest scores instead of the largest prints 4, 4, 2, 2, 2.

**Example 3:** `k = 4`, scores `1000000 1 500 1` → `-1 -1 -1 1`.

**Why this example?** It shows `k = n`. The first 3 lines are `-1`, and the only cutoff is the smallest score of all. It also uses the largest score, 10^6.

What did we do by hand in Example 1? We did not keep all 7 scores in our head. We kept a short list of the 3 best scores so far. When a new score came, we compared it with the **smallest** of those 3. If the new score was bigger, it went into the list and the smallest one fell out. If not, we ignored it. The cutoff was always the smallest score in the list.

Observations:

- We only ever need the `k` largest scores so far.
- Among those `k`, the answer is the smallest one.
- When a better score arrives, the one that leaves is also the smallest one.
- So the 1 thing we must reach quickly, over and over, is the **minimum** of a changing group of `k` numbers.

### Brute force

Let's first write something we are sure is correct. Keep every score in a list. After each new score, sort the whole list from high to low and read position `k`.

```
seen = empty list
for each score x:
    append x to seen
    sort seen from high to low
    print seen[k - 1] if seen has at least k scores, else -1
```

This is clearly correct. But sorting `i` scores costs about `i log i`, and we sort after every one of the 10^5 scores. In total that is far more than 10^10 steps. Even C++ cannot do that in 1 second.

A more clever-looking attempt uses a heap, but the wrong heap. Keep **every** score in a max-heap, so the top is the best score. To reach the `k`-th, pop `k` times, remember the last one, and push all `k` back. Each line now costs about `2k log n`. That is fine when `k` is small. But with `k = n / 2 = 5 · 10^4`, the 5 · 10^4 lines after the first `k` each do about 10^5 heap operations. That is about 5 · 10^9 operations, which is far too slow.

Both attempts make the same mistake. They keep and look at scores that can never be the answer again.

### Optimal

Our hands kept only the `k` best scores, and always asked 1 question about them: "what is the smallest?" A container that hands back its smallest element fast, and lets us add and remove quickly, is a **min-heap**. Here is the plan:

```
heap = empty min-heap
for each score x:
    if heap has fewer than k scores: push x
    else if x > top of heap: pop the top, push x
    print top of heap if heap has k scores, else -1
```

Why is this correct? We keep 1 rule true after every score: "once at least `k` scores have arrived, the heap holds exactly the `k` largest scores so far, counting copies; before that, it holds all of them". While fewer than `k` scores have arrived, we push every score, so the rule holds. After that, a new score `x` arrives and the heap has exactly `k` scores, whose smallest is the top `m`. There are 2 cases.

- If `x > m`, then `x` beats at least 1 of the top `k`, so it belongs in the new top `k`. And `m` is now beaten by `k` other scores, so it is only the `(k + 1)`-th largest and must leave. Popping `m` and pushing `x` does exactly that.
- If `x ≤ m`, then at least `k` scores are at least as big as `x`. So `x` is not needed: the top `k` values stay the same. We ignore `x`. If `x` equals `m`, keeping `m` or `x` gives the same values, so the answers do not change.

In both cases the rule holds again. The `k`-th largest of everything is then the smallest of the top `k`, which is the top of the heap.

Each score costs at most 1 pop and 1 push on a heap of size `k`, so O(log k). All `n` scores cost O(n log k), and the heap never holds more than `k` scores.

Now the trap that gives this problem its place in the chapter. In C++ the natural first try is `priority_queue<int> heap;`, with the plan "push the score, and if the heap has more than `k`, pop". Run it on Example 2, with `k = 1`. Push 4: the heap is {4}, and it prints 4. Push 9: the heap is {4, 9}, which is more than 1, so it pops the top. **But this gives the wrong answer!** A C++ `priority_queue<int>` is a **max-heap**: its top is the largest, so `pop()` throws out 9 and keeps 4. The program prints 4, 4, 2, 2, 2, where the right answer is 4, 9, 9, 9, 9. It keeps the `k` smallest scores, not the `k` largest.

> **Note:** C++ and Java have opposite defaults. A C++ `priority_queue<int>` is a max-heap: `top()` is the largest. A Java `PriorityQueue<Integer>` is a min-heap: `peek()` is the smallest. Before you use either, say out loud which end the top is, and which end you need.

Now let's look closely at each language, because this chapter is about using the library well.

**C++: `priority_queue<int, vector<int>, greater<int>>`.** To get a min-heap you must give 3 template arguments: the value type, the container that holds the heap, and the comparator. `greater<int>` makes the smallest value come out on top. You cannot give only the comparator, because it is the 3rd argument. Since C++14 you can also write `greater<>`. The calls are `push(x)`, `top()`, `pop()` and `size()`. As with `stack` and `queue`, `pop()` returns `void`, and `top()` on an empty heap is undefined behaviour. In our loop we only call `top()` when the heap already has `k ≥ 1` scores.

Some people make a min-heap out of a max-heap by pushing `-x` and negating the top. That works here, because scores are small and positive. But it breaks on the value `INT_MIN`, whose negation does not fit in an `int`, and it makes the code harder to read. `greater<int>` says what you mean.

**Java: `PriorityQueue<Integer>`.** Its default order is the natural order of `Integer`, so it is already a min-heap. Exactly what we need, with no comparator at all. The calls are `offer(x)`, `peek()`, `poll()` and `size()`.

- `peek()` and `poll()` return `null` on an empty queue. Our loop only peeks when the heap has `k` scores. But `x > heap.peek()` on an empty heap would unbox `null` and throw `NullPointerException`.
- For a max-heap, pass a comparator: `new PriorityQueue<>(Collections.reverseOrder())`, or `(a, b) -> Integer.compare(b, a)`.
- Do **not** write the comparator as `(a, b) -> b - a`. It looks short and right, but `b - a` overflows when the values are far apart, for example 2 · 10^9 and `-2 · 10^9`, and then the sign is wrong and the heap is silently broken. Here scores are at most 10^6, so it would happen to work, but the habit will hurt you in the next problem.
- Printing a `PriorityQueue` or looping over it with a for-each does **not** give sorted order. It shows the inner heap array. Only repeated `poll()` gives the values in order.

The Java reference reads numbers with a small hand-written reader over a `DataInputStream`, because 10^5 numbers on 1 line are slow to split with `StringTokenizer`.

**Python: `heapq`.** It works on a plain list and is always a min-heap: `heap[0]` is the smallest. `heapq.heappush(heap, x)` adds. `heapq.heapreplace(heap, x)` pops the smallest and then pushes `x`, in 1 step. That is what we want when `x` beats the top. Its cousin `heappushpop(heap, x)` pushes first and then pops, so it returns `x` itself when `x` is the smallest. For a max-heap in Python, push `-x`.

**JavaScript and C: a small hand-written heap.** Neither has a heap type. Both references keep an array `h` where `h[0]` is the smallest, and the children of `h[i]` are `h[2i + 1]` and `h[2i + 2]`. `up` moves a new value up while it is smaller than its parent, and `down` moves a value down while a child is smaller. When `x` beats the top, both references write `x` over `h[0]` and call `down`. That is the same as a pop followed by a push, in 1 walk.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the heap a **min**-heap, so its top is the smallest of the scores it keeps?
- While it has fewer than `k` scores, is every score pushed?
- After that, does a score replace the top only when it is **strictly** bigger?
- Is `-1` printed exactly while the heap has fewer than `k` scores?
- Is the top only read when the heap is not empty?
- Is every answer added to 1 output buffer that is printed once?

[[code-tabs]]

The C++ and Java code follow the plan line by line. For each score they either push it, or replace the top when the score is bigger, or do nothing. Then they print `-1` or the top. In C++ the heap is declared with `greater<int>`, and the answers go into 1 `string`. In Java the default `PriorityQueue<Integer>` is already the min-heap we need, and a `StringBuilder` collects the output for 1 `print`. The Python version uses `heapq` with `heapreplace`, and collects every line in the list `out`.

## Testing / Reflection

Let's run the code on a small input, the scores 30, 10, 50, 20 and 40 with `k = 2`, and watch the heap after every step.

[[visual:cutoff-dry-run]]

30 goes into the heap, and with only 1 score the line is `-1`. 10 goes in too. Now the heap holds 2 scores, its top is 10, and the line is 10. 50 is bigger than 10, so it takes the place of 10. The heap holds 30 and 50, and the line is 30. 20 is not bigger than 30, so nothing changes, and the line is 30 again. 40 is bigger than 30, so it takes its place. The heap holds 40 and 50, and the line is 40. The output is -1, 10, 30, 30, 40.

**Time complexity:** O(n log k). Every score does at most 1 pop and 1 push on a heap of at most `k` scores, and each costs O(log k). Reading and printing are O(n).

**Space complexity:** O(k) for the heap, plus the output.

Interesting observations:

- **The `k`-th largest is the smallest of the top `k`.** So the "largest" question needs a **min**-heap. This flip surprises people every time.
- **A score that drops out of the top `k` never comes back,** because scores never leave. That is why `k` remembered scores are enough.
- **The defaults of C++ and Java are opposite.** The same plan needs `greater<int>` in C++ and no comparator at all in Java.
- **A small heap is a fast heap.** O(log k) per score instead of O(log n), and O(k) memory instead of O(n).

How we tested it:

- The brute force, which sorts every score after each new one, checked every small test.
- Tests with `k = 1`, `k = n`, rising scores, falling scores and many repeats check every way the top can move.
- Almost every test catches the max-heap mistake, because it keeps the wrong end of the scores. Only tests where all scores are equal hide it.
- Tests with 10^5 scores make the sort-every-time program run far past its limit.
- Tests with 10^5 scores and `k = n / 2` make the "pop `k` times from a heap of everything" program run far past its limit.

Common mistakes:

- Using C++ `priority_queue<int>`, a max-heap, for a "largest" question that needs a min-heap.
- Giving `priority_queue` only 2 template arguments and forgetting `vector<int>`.
- Writing a Java comparator as `b - a`.
- Replacing the top when the new score is equal to it. It is not wrong here, but it is wasted work.
- Reading `top()` or `peek()` on an empty heap.
- Expecting a for-each over a Java `PriorityQueue` to visit the values in sorted order.
- Keeping every score and searching for the `k`-th each time.

Related problems in this chapter: `smallest-token-heap` (a plain min-heap: take the smallest again and again) and `last-stone-heap` (a max-heap that is popped and pushed many times).

Interview follow-ups:

- **What if we need the `k`-th smallest instead?** Mirror everything. Keep the `k` smallest in a max-heap: C++ `priority_queue<int>`, Java `new PriorityQueue<>(Collections.reverseOrder())`. A new score replaces the top when it is smaller.
- **What if we must print the whole top `k` in order at the end?** Pop the heap `k` times. It gives the scores from small to large, so reverse them. That costs O(k log k), once.
- **What if `k` can change between lines?** A single heap of size `k` no longer works. Keep 2 heaps: a min-heap with the top `k` and a max-heap with the rest, and move the top between them when `k` changes. This 2-heap idea also finds the running median.
- **What if scores can also be removed?** A heap cannot remove a value from the middle cheaply. Use an ordered multiset (C++ `multiset`, Java `TreeMap` from score to count), or 2 heaps with "lazy deletion", where removed values are skipped when they reach the top.

**Revision card:** for the `k`-th largest of a growing stream, keep the `k` largest so far in a min-heap: C++ `priority_queue<int, vector<int>, greater<int>>`, Java `new PriorityQueue<Integer>()`. Push while it has fewer than `k`; later, if `x` is bigger than the top, pop and push `x`. The top is the answer, in O(log k) per score. The C++ default is a max-heap and keeps the wrong end; never write a Java comparator as `b - a`.

**To track the `k`-th largest, keep only the top `k` and watch the smallest of them.**
