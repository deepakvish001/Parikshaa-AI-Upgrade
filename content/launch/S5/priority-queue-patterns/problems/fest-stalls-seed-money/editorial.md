## Problem

**Anaya starts with `w` rupees. Stall `i` can be started only if she has at least `c[i]` rupees in hand (she shows the money, she does not spend it), and it earns her `p[i]` rupees. She runs at most `k` stalls, one after another, each at most once. Print the most money she can end with.**

```text
Input                 Output
4 2 10                37
12 0 30 10
20 5 100 7
```

With 10 rupees she can start the stall needing 0 (profit 5) or the one needing exactly 10 (profit 7). She runs the second and has 17. That opens the stall needing 12 (profit 20). She runs it and ends with 37.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first thing to settle in a "money and projects" question is **what a project costs**. Here the money is only shown, never spent. If it were spent, the whole problem would change. One question, "is `c[i]` paid or only checked?", saves you from solving the wrong problem.

Let's break the statement into its **key parts**:

- A stall is **affordable** when `c[i] ≤ money`. Exactly enough is enough.
- Running a stall **adds** `p[i]` to the money and never takes anything away.
- At most **`k`** stalls, each at most once, in any order she likes.
- We want the **largest final money**. She may stop early; with `p[i] ≥ 0` there is never a reason to.
- `n` up to `100000`, values up to `10^9`, and the money can reach about `10^14`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long bestMoney(const vector<long long>& c, const vector<long long>& p, int k, long long w);
```

We do not know the method yet, but we know what goes in and what comes out.

### Questions about the input

- Can `c[i]` be 0? **Yes.** Such a stall is always affordable.
- Can `p[i]` be 0? **Yes.** Running it changes nothing, but it is allowed.
- Can a stall need more money than she will ever have? **Yes.** It is simply never run.
- Are the stalls sorted? **No.**

### Questions about the output

- Can the answer be `w` itself? **Yes**, if nothing is affordable.
- Does it fit in 32 bits? **No.** `w` plus `100000` profits of up to `10^9`.

### Questions about the speed

- How many rounds? **`k`**, up to `100000`.
- Can each round scan all stalls? **No.** `100000 · 100000 = 10^10` checks.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
w = 10, k = 2, c = 12 0 30 10, p = 20 5 100 7   ->  37
```

**Why this example?** It is the first sample. It has a stall needing exactly the money in hand (10), a stall that becomes affordable only after one run (12), and a stall that is never affordable (30). The best first choice is not the cheapest stall.

```text
w = 1, k = 3, c = 1 2 4 100, p = 1 2 4 1000   ->  8
```

**Why this example?** Each stall needs exactly the money the previous one leaves her with: 1, then 2, then 4. A program that wants **more** than `c[i]` (a strict `<`) cannot even start the first stall and prints 1.

```text
w = 10, k = 1, c = 0 5 10, p = 1 2 50   ->  60
```

**Why this example?** Only one round. All three stalls are affordable, and the one to run is the most profitable, not the one that needs the least money. "Cheapest first" prints 11.

Some observations:

- Money never goes down. So a stall that is affordable now stays affordable for the rest of the fest.
- More money can only **add** stalls to the affordable set, never remove any.
- So in every round, the best move is to run the **most profitable affordable stall**: it gives the most money now, and the most money unlocks the most stalls later.
- The affordable set only grows. If we sort the stalls by `c`, it is always a **prefix** of the sorted list, and the prefix grows as the money grows.

### Brute force

The most direct idea: in each round, look at every stall that is unused and affordable, and run the one with the largest profit.

```python
for r in range(k):
    best = -1
    for i in range(n):
        if not used[i] and c[i] <= w and (best < 0 or p[i] > p[best]):
            best = i
    if best < 0:
        break
    used[best] = True
    w += p[best]
```

Let's run it on the first sample. Round 1: affordable are the stalls needing 0 and 10, profits 5 and 7; run 7, `w = 17`. Round 2: affordable are 0 (profit 5) and 12 (profit 20); run 20, `w = 37`. Correct.

It is the right greedy, but each round scans all `n` stalls. With `n = k = 100000`, that is `10^10` checks. Our first anti test is exactly that.

### Optimal

The scan does two jobs: it **finds the newly affordable stalls**, and it **picks the best affordable one**. Each job has a fast tool.

1. Sort the stalls by `c`. Keep a pointer `ptr`. All stalls before `ptr` are already unlocked. When the money grows, move `ptr` forward while `c[order[ptr]] ≤ w`.
2. Keep the profits of the unlocked, unused stalls in a **max-heap**. The best one is the top.

Each round:

1. Unlock: move the pointer and push the profit of every newly affordable stall.
2. If the heap is empty, nothing is affordable and nothing ever will be: stop.
3. Pop the largest profit and add it to `w`.

```python
def best_money(c, p, k, w):
    n = len(c)
    order = sorted(range(n), key=lambda x: c[x])
    heap = []
    ptr = 0
    for r in range(k):
        while ptr < n and c[order[ptr]] <= w:
            i = order[ptr]
            heapq.heappush(heap, -p[i])
            ptr += 1
        if not heap:
            break
        gain = -heapq.heappop(heap)
        w += gain
    return w
```

`heapq` is a min-heap, so we store `-p[i]` and turn it back with a minus when we pop.

Why may we stop when the heap is empty? The heap is empty only when every unlocked stall has been used **and** the next stall in sorted order needs more than `w`. Without a new run, `w` cannot grow, so nothing new can ever unlock.

Let's run it by hand on the first sample, from index 0. Sorted by `c`, the stall indices are `1, 3, 0, 2` with needs `0, 10, 12, 30`:

```text
round  w before  unlocked now (need, profit)    heap (profits)   run   w after
1      10        (0, 5), (10, 7)                7, 5             7     17
2      17        (12, 20)                       20, 5            20    37
```

After round 2 the pointer stops at the stall needing 30, and `k = 2` rounds are used up. The answer is 37. Notice that the stall with profit 5 was unlocked in round 1 and never run. That is fine: we only had two rounds, and two better stalls.

Now the second sample: `w = 1`, `k = 4`, needs `1 2 1000000000 1000000000`, profits `1 1000000000 1000000000 1000000000`. Round 1: the stall needing 1 unlocks, profit 1, `w = 2`. Round 2: the stall needing 2 unlocks, profit `10^9`, `w = 1000000002`. Round 3: both stalls needing `10^9` unlock; run one, `w = 2000000002`. Round 4: run the other, `w = 3000000002`. That last number does not fit in a 32-bit `int`.

> **Note:** "Sort by the threshold, then a heap of the unlocked items" is a pattern you will meet again: jobs with release times, courses with prerequisites by level, rides with a minimum height. The sorted list tells you **what has become available**; the heap tells you **what is best among the available**.

### Why the greedy is right

Here is the exchange argument in plain words. Suppose some best plan runs a stall `x` in the first round, while the most profitable affordable stall is `g`, with `p[g] ≥ p[x]`.

- If the plan runs `g` later, swap the two: run `g` first and `x` at `g`'s old place. After the first round she has at least as much money as before, so every later stall is still affordable at its time (money only matters as "at least `c`"), and the final money is the same.
- If the plan never runs `g`, replace `x` with `g`. Every later moment she has `p[g] - p[x] ≥ 0` more money than in the plan, so every later stall is still affordable, and she ends with at least as much.

Either way, there is a best plan that starts with `g`. After that round, the same argument applies to the rest of the rounds. So the greedy is never worse than the best plan.

### Why being richer never hurts

The exchange argument rests on one fact, and it is worth saying it on its own: **in this problem, more money is never worse**. Money plays two roles. It is the score at the end, and it is a key that opens stalls. As a score, more is better by definition. As a key, more money opens every stall that less money opens, and maybe more. Nothing in the rules ever punishes having more: no stall says "at most this much money", and no run takes money away.

So any change to a plan that leaves her with at least as much money at every moment cannot break the plan, and cannot lower the final score. The swap in the exchange argument is exactly such a change. When you meet a new greedy problem, look for this kind of fact first: "having more of X never closes a door". If it holds, a greedy that grabs the most X now is usually safe. If it fails, for example if a stall only accepted people with **less** than some amount, the greedy needs a new proof or a different method.

### Why a heap, and not a sorted list of profits?

We need "the largest profit among the unlocked stalls", while stalls keep getting unlocked. If we sorted all stalls by profit once, the largest profit might belong to a stall that is still locked, and we would have to skip it, maybe again and again: that is the brute force's scan in disguise. If we kept the unlocked profits in a sorted array, each new stall would need an insert in the middle, `O(n)` each. A heap gives both operations in `O(log n)`: push when a stall unlocks, pop the largest when we run one. That is exactly the "keep adding, keep taking the best" pattern a heap is made for.

### Wrong turns

A first wrong turn is "cheapest first": run the stall that needs the least money, because it feels safe. On the third example (`k = 1`) it runs the stall needing 0, profit 1, and prints 11 instead of 60. **Lesson: the threshold decides whether a stall is allowed; the profit decides whether it is good. Do not mix the two.**

A second wrong turn is unlocking with `c[i] < w`. The statement says "at least `c[i]`", which is `≤`. On `w = 1` with needs `1 2 4 ...`, nothing ever unlocks and it prints 1 instead of 8. **Lesson: turn "at least" into `≤` on paper, and test the case where the money equals the need exactly.**

A third wrong turn is an `int` for the money. In the second sample the money passes `2147483647` in round 4. In Java it wraps to a negative number, and from then on no stall is affordable. **Lesson: a running total of up to `100000` values of up to `10^9` needs 64 bits.**

A fourth wrong turn is the scan from the brute force, `O(n · k)`, which runs out of time when `n` and `k` are both large.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the stalls sorted by `c`? Yes, once, at the start.
- Is the heap a **max**-heap of profits? Yes.
- Is the unlock test `c ≤ w`? Yes.
- Does every round unlock **before** it picks? Yes, with a `while`.
- Do we stop when the heap is empty? Yes.
- Is the money 64-bit? Yes.

A few notes on the languages:

- **C++**: `priority_queue<long long>` is already a max-heap. Sort the indices with a lambda on `c`.
- **Java**: `new PriorityQueue<>(Collections.reverseOrder())` for a max-heap of `Long`. Sort an `Integer[]` of indices with `Long.compare` on `c`.
- **Python**: `heapq` with negated profits.
- **C**: `qsort` of indices with a comparator on `c` that returns `(a > b) - (a < b)`, not `a - b` (the difference of two values near `10^9` overflows an `int`), and a hand-written max-heap.
- **JavaScript**: plain numbers are exact; the money stays below about `10^14`, far below `2^53`.

[[code-tabs]]

The heart of every version is the same: unlock everything you can afford, then take the biggest profit.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each round, newly affordable stalls join the heap, and the most profitable one runs.

[[visual:fest-money-dry-run]]

### What is the time complexity?

Sorting costs `O(n log n)`. Each stall is pushed at most once and popped at most once, `O(log n)` each, and the pointer moves at most `n` times in total. So the time complexity is **O(n log n)**.

| method | time | anti test, `n = k = 100000` |
|---|---|---|
| scan all stalls each round | `O(n · k)` | `10^10` checks: TLE |
| sort + max-heap | `O(n log n)` | about `100000 · 17 · 3 = 5 · 10^6` steps |

### What is the space complexity?

The sorted order and the heap each hold at most `n` items: **O(n)**.

### Counting the work on the anti test

Let's count our biggest test: `n = k = 100000`. Sorting `100000` indices costs about `100000 · 17 = 1.7 · 10^6` comparisons. Then each stall is pushed once and popped at most once, about `2 · 100000 · 17 = 3.4 · 10^6` small steps, and the pointer moves `100000` times. That is a few million steps in total, a fraction of a second even in Python. The scan solution, on the same test, looks at all `100000` stalls in each of `100000` rounds: `10^10` checks, a few thousand times more.

### A longer hand run

Let's try `w = 3`, `k = 2`, five stalls that all need 3, with profits `1 9 2 9 4`. Round 1: all five unlock at once; the heap holds `9, 9, 4, 2, 1`. Run a 9: `w = 12`. Round 2: nothing new unlocks (there is nothing left to unlock); run the other 9: `w = 21`. Two stalls with the same profit are a tie, but ties do not matter here: the answer is the money, not which stall ran.

And a stuck case: `w = 0`, `k = 2`, needs `0 1 1`, profits `0 10 10`. Round 1: only the stall needing 0 unlocks, and its profit is 0. Run it: `w = 0`. Round 2: nothing new unlocks, the heap is empty, stop. The answer is 0. The two good stalls needed just one rupee, but she never got it.

### Reading the code once more

Before reading it, notice how little state the loop keeps: the money, a pointer into the sorted needs, and a heap of profits. There is no list of used stalls, because a stall leaves the heap when it runs and is never pushed again, and no list of locked stalls, because they are simply the ones after the pointer.

Read the loop as three sentences. "Everything I can now afford goes on the table." "If the table is empty, I am done for good." "Run the best thing on the table." The first is the sorted list with a pointer, the second is the stop rule, and the third is the heap. This is the same shape as the lab-server problem of this chapter, where jobs became available with time; here they become available with money.

### Where this shows up for real

A small business owner picks projects that need a minimum bank balance to qualify for a loan, and each finished project grows the balance. A student picks scholarships that need a minimum score, and each one opens bigger ones. A game player picks quests that need a minimum level, and each quest gives experience. In all of these, the rule "do the best thing you are allowed to do now" is safe, because being allowed never expires and the reward never hurts. When either of those stops being true, for example if a project costs money, the greedy needs a fresh proof.

### What if the money were spent?

It is worth seeing how fragile the greedy is. Suppose starting stall `i` **costs** `c[i]` and it gives back `c[i] + p[i]` at the end. Then nothing changes: the net effect is still `+p[i]`, and during the stall she must have `c[i]`. Now suppose it costs `c[i]` and gives back only `p[i]`, so the net effect is `p[i] - c[i]`, which can be negative. Then the greedy breaks: a stall with a huge `p` might also have a huge `c`, and the most profitable choice in one round can leave too little money for a better one later. That is a different problem, often a DP. In an interview, stating which version you are solving, and why the greedy works for it, is half the answer.

### A trace with more rounds than stalls to run

What happens when `k` is bigger than the number of stalls she can ever afford? Take `w = 2`, `k = 4`, needs `0 2 9 50`, profits `3 4 1 100`. Round 1: the stalls needing 0 and 2 unlock, profits 3 and 4; run 4, `w = 6`. Round 2: nothing new (9 is still too much); run 3, `w = 9`. Round 3: the stall needing 9 unlocks, profit 1; run it, `w = 10`. Round 4: the stall needing 50 is still far away, and the heap is empty: stop. The answer is 10, with one round unused. The stall worth 100 is never reached, and no order could reach it: her starting money and the three affordable stalls together give only `2 + 3 + 4 + 1 = 10`. When you see an answer smaller than you hoped, check this first: is there a stall whose need is above `w` plus the sum of everything she can ever afford?

### Interesting observations

- The answer is `w` plus the sum of the profits of at most `k` stalls. Which stalls depends on the order the money allows.
- If every `c[i]` is 0, the answer is `w` plus the `k` largest profits: a plain top-k.
- If `k ≥` the number of stalls that ever become affordable, the answer is `w` plus all their profits, in any valid order.
- A stall with `p = 0` can only matter as a filler; it never unlocks anything new.
- Unlocked but unused stalls stay in the heap at the end. That is not a bug: we simply ran out of rounds.
- Sorting by `c` alone is enough; ties in `c` do not matter, because those stalls unlock together.

### How to test your own code

Before you submit, try these small cases by hand:

- The first sample: must print `37`.
- `4 3 1`, needs `1 2 4 100`, profits `1 2 4 1000`: must print `8`. A strict `<` prints 1.
- `3 1 10`, needs `0 5 10`, profits `1 2 50`: must print `60`. Cheapest first prints 11.
- `3 2 0`, needs `0 1 1`, profits `0 10 10`: must print `0`.
- `3 3 5`, needs `100 200 300`: must print `5`.

Then compare with the brute force, which tries every order of every set of at most `k` stalls, on a few hundred random tests with up to 7 stalls. The brute force does not use the greedy at all, so it checks the exchange argument as well as your code.

### How our anti tests are built

One anti test has `100000` stalls with small values, all affordable early: the scan solution needs `10^10` checks. Another has profits near `10^9`, so the money passes `2^31` after a few rounds. A "ladder" test makes cheap stalls earn little and dear stalls earn a lot, so "cheapest first" falls far behind. A "tight" test makes many stalls need exactly the money reached so far, which catches the strict `<`.

### Common mistakes

Nearly every bug here is in the unlock step: the wrong comparison, unlocking once instead of in every round, or forgetting to stop when nothing is left.

- Running the cheapest stall instead of the most profitable affordable one.
- Unlocking with `c < w`.
- Unlocking only once at the start, instead of after every run.
- Not stopping when the heap is empty (popping an empty heap crashes in C++ and Java).
- An `int` for the money.
- In C, a `qsort` comparator that returns `a - b` on large values.
- Sorting the stalls by profit instead of by need, and then skipping locked stalls again and again in every round.

### Edge cases our tests check

One free stall with no profit; one rupee short; exactly enough money; everything free; a free stall that earns nothing, so she is stuck; a ladder where each stall needs exactly the money the last gave; `k = 1`; nothing affordable at all; all zeros; equal needs with equal best profits; money near `10^14`; and the largest tests.

### Interview follow-ups

- "Print which stalls she runs." Push `(profit, index)` pairs instead of profits alone, and record the index at each pop.
- "Each stall costs `c[i]` and gives back `p[i]` (net `p - c`)." As discussed, the greedy no longer holds; say why, and ask for limits before choosing a DP.
- "There is no limit `k`." Then run every stall that ever becomes affordable: the answer is the same loop with `k = n`.
- "What is the smallest `k` that reaches a target money `T`?" Run the greedy and stop as soon as `w ≥ T`; the greedy reaches every amount in the fewest rounds possible, by the same exchange argument.
- "Stalls appear during the fest, each at its own time." Merge the time order with the money order: a stall is unlocked when both its time has come and the money is enough. Two sorted lists, or one heap of "waiting for money".

**Reflection: when an option, once allowed, stays allowed, and taking more never hurts, the best plan is "unlock everything you can, then take the biggest". A sorted list says what is allowed; a max-heap says what is best.**
