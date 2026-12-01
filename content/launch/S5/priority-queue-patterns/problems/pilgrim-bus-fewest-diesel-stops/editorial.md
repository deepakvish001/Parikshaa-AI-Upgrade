## Problem

**A bus drives from km 0 to km `D`, burning 1 litre per km. It starts with `f` litres. Pumps stand at sorted kms `x[i]`, and pump `i` gives `g[i]` litres if the bus stops there. Print the fewest stops that get the bus to km `D`, or `-1` if no choice of pumps works.**

```text
Input              Output
2                  3
5 100 25           -1
10 10
20 30
30 25
60 40
70 5
2 50 10
5 5
20 100
```

In trip 1 the bus stops at km 20 (30 litres), km 30 (25 litres) and km 60 (40 litres): `25 + 30 + 25 + 40 = 120` litres, enough for 100 km. No choice of 2 pumps is enough: the 2 biggest pumps it could ever use give `25 + 40 + 30 = 95` litres. In trip 2 the bus can never get past km 15.

## Understand The Problem

Let's not jump to code. A problem that looks like "just simulate the drive" often hides a choice, and the choice is where the real work is. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful one is: "do I have to decide at a pump, at the moment I pass it?" The answer in real life is yes. The answer for the **count** of stops is no, and that difference is the whole solution.

Let's break the statement into its **key parts**:

- The road goes from km 0 to km `D`, and the bus burns **exactly 1 litre per km**. So "litres taken so far" and "the farthest km the bus can reach" are the same number.
- The bus starts with **`f` litres**.
- Pump `i` is at km `x[i]` and gives **all** of its `g[i]` litres in one stop. There is no "take half".
- The tank is **never full**, so taking diesel early never wastes any.
- We want the **fewest stops**, not the least diesel and not the shortest time.
- A pump exactly at the km where the tank is empty **is reached**. Reaching km `D` with an empty tank is **fine**.
- If no choice works, print **`-1`**. If `f ≥ D`, print **`0`**.
- There are `t` trips, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def fewest_stops(dist, fuel, xs, gs):
    # dist: the km of the temple town (D)
    # fuel: the litres in the tank at km 0 (f)
    # xs[i], gs[i]: the km of pump i and its litres, sorted by km
    # return: the fewest stops to reach km dist, or -1
    ...
```

We don't know the body yet. But we know it gets one trip and returns one number.

### Questions about the input

- Can there be no pumps at all? **Yes**, `n` can be 0.
- How many pumps? **Up to `10^5`** in one trip, and `10^5` over all trips.
- Are the pumps sorted? **Yes**, by km, and no two share a km.
- Can a pump stand at km 0 or at km `D`? **No**: `0 < x[i] < D`.
- How big are the numbers? **Up to `10^9`** each.

### Questions about the drive

- Does the bus ever drive back? **No.** It only moves forward.
- Does the tank have a limit? **No.** That is important: it means diesel taken early is never lost.
- Is the order of stops forced? **Yes**, by the road: a stop at km 60 happens after a stop at km 20. But the **count** of stops does not care about the order.
- Can an extra stop ever hurt the reach? **No.** More diesel never makes a later pump unreachable. It only costs one more stop, and stops are what we count.

### Questions about the output

- One number per trip: a count from 0 to `n`, or `-1`.
- Can the diesel total overflow? The litres together can reach `10^9 + 10^5 · 10^9`, far above `2147483647`. Our method adds only what it needs, so its `reach` stays below `2 · 10^9`, which still fits a 32-bit `int`, but only just. **Use a 64-bit integer** and stop thinking about it.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If the tank had a limit, this whole editorial would be wrong: diesel taken early could spill.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few small examples first, and for each one ask what a careful driver would do.

```text
D = 30, f = 30, no pumps          ->  0
```

**Why this example?** It is the easiest case: the tank alone is enough. Our loop must stop **before** it looks at any pump, so `0` comes out.

```text
D = 50, f = 10, pumps (5, 5) (20, 100)  ->  -1
```

**Why this example?** It has no answer. The bus can reach km 10, takes the 5 litres of km 5, and reaches km 15. The huge pump at km 20 is out of reach. A pump that cannot be reached is worth nothing, however big.

```text
D = 100, f = 50, pumps (10, 60) (50, 5)  ->  1
```

**Why this example?** It shows the trap. The bus can reach km 50. A driver who waits as long as possible and fills at the **last** pump in reach stops at km 50, gets 5 litres and reaches km 55. Then it is stuck: the pump at km 10 is behind it. A driver who stopped at km 10 would have had `50 + 60 = 110` litres: one stop and done.

```text
D = 10, f = 2, pumps (2, 3) (5, 2) (7, 3)  ->  3
```

**Why this example?** Every pump is reached with an **empty** tank. The bus reaches km 2 exactly, then km 5 exactly, then km 7 exactly, then km 10 exactly. A program that says "reached" only for `x < reach` gets `-1` here.

We will use the first sample for the hand run: it has a trip with an answer of 3, where the choice matters, and a trip with no answer.

Some observations:

- The bus burns 1 litre per km, so **litres taken = farthest km reachable**. We can forget about "fuel left at each km" and track one number, `reach = f + (sum of g over the stops)`.
- A set of pumps works if and only if, going along the road, every pump in the set is within the reach given by `f` and the pumps of the set before it, and the final reach is at least `D`.
- Because the tank has no limit, **where** a stop happens does not change how much it adds. Only **whether** the pump was reachable when we wanted it matters.
- The answer is at most `n`: stopping everywhere is the best you can do for reach. If even that is not enough, the answer is `-1`.

### Brute force

Let's start from index 0, as a careful person would on paper. Each pump is either a stop or not. With `n` pumps there are `2^n` sets. For each set we walk the road and check that every chosen pump is in reach when we get there:

```python
best = -1
for mask in range(1 << n):
    reach, ok = fuel, True
    for i in range(n):
        if mask >> i & 1:
            if xs[i] > reach:
                ok = False
                break
            reach += gs[i]
    if ok and reach >= dist:
        count = bin(mask).count("1")
        if best == -1 or count < best:
            best = count
```

On the first trip of the sample, `2^5 = 32` sets: easy. For 60 pumps it is about `10^18` sets: hopeless.

We can do much better with a table. Walk the pumps in road order and keep `dp[j]` = **the farthest km the bus can reach with exactly `j` stops among the pumps seen so far**. At the start `dp[0] = f`, and every other entry is `-1` (impossible). For pump `i` at km `x` with `g` litres, a plan with `j` stops can add this pump if it reaches km `x`:

```python
dp = [fuel] + [-1] * n
for i in range(n):
    for j in range(i, -1, -1):
        if dp[j] >= xs[i]:
            dp[j + 1] = max(dp[j + 1], dp[j] + gs[i])
# answer: the smallest j with dp[j] >= dist, else -1
```

We walk `j` **downwards** so that pump `i` is used at most once: `dp[j + 1]` is updated from the old `dp[j]`, before `dp[j]` itself changes in this round. Why does "farthest" suffice? Among plans with the same number of stops, the one that reaches farthest can do everything the others can: every pump the others can reach, it can reach too.

Let's fill the table by hand for trip 1 of the sample, `f = 25`. Each row shows `dp` after one more pump; `-1` means "not possible with that many stops".

```text
pump        dp[0] dp[1] dp[2] dp[3] dp[4] dp[5]
start         25    -1    -1    -1    -1    -1
(10, 10)      25    35    -1    -1    -1    -1
(20, 30)      25    55    65    -1    -1    -1
(30, 25)      25    55    80    90    -1    -1
(60, 40)      25    55    80   120   130    -1
(70, 5)       25    55    80   120   130   135
```

Read the last row from the left: `dp[0] = 25`, `dp[1] = 55` and `dp[2] = 80` are all below 100, and `dp[3] = 120` is the first one at least 100. So the answer is 3, the same as the expected output. Look at the row of `(60, 40)`: `dp[3]` becomes `80 + 40 = 120`, because the 2-stop plan reaches km 80, past km 60.

This table is our `solutions/brute.py`, and it is correct. But it costs `O(n^2)`: for `n = 10^5` that is about `5 · 10^9` steps. Our anti tests have 80000 pumps, about `3.2 · 10^9` steps, and a table like this one, written in Java, runs out of time.

Let's look at the **complexity boxes** and see where we could land:

- `O(n log n)`: sorting, or a heap that we push and pop once per pump.
- `O(n)`: one pass with `O(1)` work per step.
- `O(n^2)`: what we have.

The pumps are already sorted, so sorting is not the tool. A heap is: the question "which pump is best right now?" will come up again and again, and the set of candidates grows as the bus drives on.

> **Note:** Don't decide yet which observation will help; look at all of them. Here the one that helps is the strange one: "where a stop happens does not change how much it adds."

### Optimal

Let's try the most natural greedy first, because it is the one most people write.

**Wrong turn: "wait as long as you can, then fill at the last pump in reach."** It sounds wise: why stop early? Run it on the third example, `D = 100, f = 50`, pumps `(10, 60)` and `(50, 5)`. The bus can reach km 50. The last pump in reach is km 50, with 5 litres. Reach becomes 55. No pump lies between km 50 and km 55, and the pump at km 10 is behind us. The answer would be `-1`, but the true answer is 1.

**But this is a wrong answer!** The pump at km 10 had 60 litres. The lesson for our toolbox: **a greedy that commits at each step must commit to the right thing; if it cannot know the right thing yet, delay the decision.**

So let's delay it. Here is the key idea, in three steps.

1. **Drive first, decide later.** Start with `reach = f` and drive as far as `reach` allows. Every pump we pass, we do not stop at; we just **remember** it.
2. **When we fall short, go back in time.** If `reach < D`, we must have stopped somewhere among the pumps we passed. Pretend we did stop at one of them, and add its litres to `reach`. Since the tank has no limit, taking those litres back then or "now" gives exactly the same `reach`.
3. **Pick the biggest.** Among the passed pumps we have not used yet, take the one with the **most litres**.

Each "go back in time" is one stop. When `reach ≥ D`, we are done. If we fall short and there is no unused passed pump, no plan can help, so the answer is `-1`.

Why is "the biggest passed pump" never a worse choice? Here is the **exchange argument**.

Suppose the best plan uses `s` stops, and our greedy has already made `k` stops that agree with some best plan. Now the greedy is short of `D` and takes the biggest passed pump, call it `B`. The best plan must make at least one more stop, among pumps that are reachable with what it has. Every pump the best plan can still use **next** lies within the current reach, so it is one of the passed pumps; call the one it uses next `P`. Then `g[B] ≥ g[P]`. Swap `P` for `B` in the best plan. The count of stops stays `s`. The reach after this stop is at least as large as before, so every later stop of the best plan is still reachable. So there is a best plan that agrees with the greedy for `k + 1` stops. Repeat, and the greedy uses `s` stops too.

One more check: what if `B` is behind a pump `P` that the plan uses later, not next? The argument still works: the swap only makes `reach` bigger at every point, and a bigger reach never makes a pump unreachable.

A **recap** of what we have:

1. `reach` starts at `f` and grows only when we take a stop.
2. All pumps with `x ≤ reach` are "passed", and they wait in a pool.
3. While `reach < D`, take the biggest pump from the pool; if the pool is empty, answer `-1`.

The pool needs two operations: **add a pump** and **take out the biggest**. That is exactly a **max-heap**. Each pump enters once and leaves at most once, so each costs `O(log n)`.

Here is the pseudocode:

```text
reach = f, stops = 0, i = 0, heap = empty max-heap
while reach < D:
    while i < n and x[i] <= reach:
        push g[i] into heap
        i = i + 1
    if heap is empty:
        return -1
    reach = reach + pop the biggest from heap
    stops = stops + 1
return stops
```

Let's run it by hand on the first sample, starting from index 0.

Trip 1: `D = 100, f = 25`, pumps `(10, 10) (20, 30) (30, 25) (60, 40) (70, 5)`.

```text
reach = 25 < 100
  x[0] = 10 <= 25   push 10          heap {10}
  x[1] = 20 <= 25   push 30          heap {30, 10}
  x[2] = 30 >  25   stop pushing
  pop 30            reach = 55       stops = 1
reach = 55 < 100
  x[2] = 30 <= 55   push 25          heap {25, 10}
  x[3] = 60 >  55   stop pushing
  pop 25            reach = 80       stops = 2
reach = 80 < 100
  x[3] = 60 <= 80   push 40          heap {40, 10}
  x[4] = 70 <= 80   push 5           heap {40, 10, 5}
  pop 40            reach = 120      stops = 3
reach = 120 >= 100  answer 3
```

The pumps at km 10 and km 70 were passed but never used. The greedy "used" km 20 first, even though the bus was already past it when the choice was made. In real life Gurpreet would plan the route before he starts; the count is the same.

Trip 2: `D = 50, f = 10`, pumps `(5, 5) (20, 100)`.

```text
reach = 10 < 50
  x[0] = 5  <= 10   push 5           heap {5}
  x[1] = 20 >  10   stop pushing
  pop 5             reach = 15       stops = 1
reach = 15 < 50
  x[1] = 20 >  15   stop pushing
  heap is empty     answer -1
```

Both match the expected output `3` and `-1`.

Let's also run the heap on the trap example, `D = 100, f = 50`, pumps `(10, 60)` and `(50, 5)`, where the "last pump in reach" idea failed:

```text
reach = 50 < 100
  x[0] = 10 <= 50   push 60          heap {60}
  x[1] = 50 <= 50   push 5           heap {60, 5}
  pop 60            reach = 110      stops = 1
reach = 110 >= 100  answer 1
```

The heap does not care that km 10 is far behind the bus. It only sees 60 litres against 5 litres, and it takes the 60. Note also the `<=`: the pump at km 50 is passed with an empty tank, exactly at `reach`.

Two details make or break the code.

**Remaining problem #1: the `≤`.** A pump at `x[i] == reach` is reached with an empty tank, and the statement says that counts. So the inner loop must use `x[i] <= reach`. With `<`, the chain example `D = 10, f = 2` gives `-1` instead of 3.

**Remaining problem #2: the stopping rule.** The outer loop runs **while `reach < D`**. Check it first, before any pump, so that `f ≥ D` gives 0 stops. And `reach == D` is enough: the bus arrives with an empty tank, which is fine.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `reach` a **64-bit** number? Yes: `long long` / `long`. JavaScript numbers are exact up to `2^53`, which is plenty.
- Does the inner loop use **`x[i] <= reach`**? Yes.
- Is the heap a **max-heap**? In C++ `priority_queue<long long>` is one already. In Java, `PriorityQueue` is a min-heap, so we pass `Collections.reverseOrder()`. In Python, `heapq` is a min-heap, so we push `-g` and negate what we pop.
- Does every trip start with a **fresh** heap, `reach` and pointer `i`? Yes: they live inside the function.
- Does the outer loop check `reach < D` **before** anything else? Yes, so `f ≥ D` gives 0.
- C and JavaScript have no priority queue, so their references carry a small hand-written max-heap.

[[code-tabs]]

A word on the Python version. `heapq` keeps the **smallest** value on top, so we push `-g[i]` and turn the popped value back with a minus sign: `reach += -heapq.heappop(heap)`. Writing the minus once at the push and once at the pop, and nowhere else, keeps the trick easy to check.

> **Note:** See how short the function is: one loop inside another, one heap. The real work was the idea "drive first, decide later", and the proof that the biggest passed pump is safe.

## Testing / Reflection

Let's watch the code on the first sample. Each time the bus passes a pump, its litres go into the heap; each time `reach` is short of `D`, the biggest waiting pump is taken.

[[visual:diesel-stops-dry-run]]

### What is the time complexity?

Every pump is pushed once and popped at most once, and each heap operation costs `O(log n)`. The pointer `i` only moves forward, so the inner loop does `n` steps in total over the whole trip, not per stop. The time complexity is `O(n log n)` per trip, and `O(N log N)` over the file, where `N ≤ 10^5` is the sum of `n`. That is about 2 million basic steps.

### What is the space complexity?

The heap holds at most `n` values, so `O(n)` extra space. The input itself also takes `O(n)`. The table of the brute force also needs only `O(n)` memory, one entry per count of stops. So the table loses on time, not on memory: for 80000 pumps it does about `3.2 · 10^9` steps, while the heap does about 80000 pushes and at most as many pops.

### Interesting observations

- **Decide later** is a pattern of its own. The bus physically passes a pump before we know whether we need it. The heap lets us keep the decision open, and the "no tank limit" rule makes a late decision just as good as an early one.
- The greedy never looks at **where** a pump is, once it is passed. Only its litres matter. The km only decides **when** a pump becomes available.
- This is the same shape as the event loops of the lesson: items become **available** in a fixed order (here, by km), and among the available ones we keep taking the **best**. The order of availability is fixed by the road; the order of use is chosen by the heap.
- **Why a heap and not one sort?** Sorting all pumps by litres once and taking the biggest first is wrong: the biggest pump of the whole road may be at km 900 while the bus is stuck at km 40. The set of pumps we may choose from **grows** as `reach` grows, and the best of a growing set is exactly the question a heap answers. One sort fits a fixed set; a heap fits a set that changes between questions.
- The table `dp[j]` is a correct and useful way to **check** a greedy. When you are not sure a greedy is right, write the slow table, run both on many small random inputs and compare. That is how our tests were checked.
- If the tank had a limit, the greedy would break: a stop "back in time" might overflow the tank. Rules that look like small details often hold up the whole idea.

### Common mistakes

- **Filling at the last pump in reach.** It feels careful, but it throws away big pumps that are already behind the bus. Our `trap` tests catch it.
- **`x[i] < reach` instead of `<=`.** A bus whose tank runs dry exactly at a pump is not stranded. Our `exact` chain tests catch it.
- **Checking pumps before checking `reach ≥ D`.** If the loop takes one stop before it checks, the case `f ≥ D` prints 1 instead of 0.
- **A min-heap by accident.** Java's `PriorityQueue` and Python's `heapq` are min-heaps. Popping the smallest pump gives too many stops.
- **Forgetting `-1`.** When the heap is empty and `reach < D`, the loop must stop. Without the check, the code pops from an empty heap and crashes.
- **Not resetting between trips.** A heap or a pointer `i` kept outside the function carries pumps of one trip into the next. Our files hold up to `10^4` trips, so this shows up at once.
- **The `O(n^2)` table on big input.** It is correct, but it runs out of time on 80000 pumps.

### Edge cases our tests check

No pumps at all (answer 0 or `-1`), `f ≥ D` with pumps present, a tank that becomes empty exactly at every pump, a huge pump just out of reach, a stop that lands `reach` exactly on `D`, one litre short with and without a pump at the edge, the farthest-pump trap in many trips, the largest values `10^9`, up to `10^4` trips in one file, and 80000 tiny pumps that need tens of thousands of stops.

### Interview follow-ups

- "Print the pumps where the bus should stop, in road order." Store the index with the litres in the heap, collect the indices you pop, and sort them at the end.
- "The tank holds at most `C` litres." The greedy breaks; a careful table over stops, or a different greedy over the next pump, is needed. Say why: a stop back in time can overflow the tank.
- "Each stop costs money in proportion to the litres, and you want the cheapest trip." That is a different problem: now the amount you take at each pump is a choice, and the cheapest diesel in reach is the one to take, a greedy with a min-heap of prices.
- "The road is fixed, but there are many questions: for each target km `D`, how many stops?" Run the greedy once with `D` as large as possible and record `reach` after each stop: `reach_0 = f`, `reach_1`, `reach_2`, and so on. These grow, so for each question find the first `k` with `reach_k ≥ D` by binary search. The greedy takes the same pumps in the same order whatever the target is, until it reaches that target.
- "The pumps come unsorted." Sort them by km first; the rest stays the same, and the cost stays `O(n log n)`.
- "What if `n` were 20?" Then even the `2^n` brute force is fine, and it is the safest code to write under pressure.

**Reflection links a new idea to an old one: a heap answers "which is best right now?", and here "right now" includes everything we have already driven past, because the tank lets us decide later.**
