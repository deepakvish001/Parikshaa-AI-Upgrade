## Problem

**`n` tractors at positions `p` drive at speeds `v` to the gate at `D` on a road where nobody can overtake. A faster tractor that catches up joins the one in front as a convoy; catching up exactly at the gate counts. Print the number of convoys and their sizes in arrival order. Write it as `convoys(D, tractors)`.**

```text
Input        Output
3 10         2
0 2          1 2
8 1
5 1
```

The tractor at 8 arrives alone at time 2. The tractors at 5 and 0 both reach the gate at time 5, so they arrive together: a convoy of 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions that decide the code are "is catching up exactly at the gate a join?" (yes) and "how do I compare two arrival times?". The second one hides the hardest trap of the problem.

Let's break the statement into its **key parts**:

- The tractors are given in **no particular order**; the road order is by position.
- Nobody **overtakes**, so the order on the road never changes.
- A faster tractor that **catches up** slows down and joins; convoys can grow.
- A catch **exactly at the gate** is a join. A catch "after the gate" is not.
- We print the **number** of convoys and their **sizes**, the first to arrive first.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> convoys(long long D, vector<pair<long long, long long>> tractors) {
    // returns the sizes of the convoys, the first convoy to reach the gate first
}
```

We don't know the inside yet. But we know the output is a list of group sizes, and groups are **consecutive** tractors on the road, because nobody overtakes.

### Questions about the input

- Are the positions sorted? **No.** We must sort them.
- Can two tractors be at the same position? **No.**
- Can a tractor be at the gate already? **No**, `p < D`, so every distance `D − p` is at least 1.
- How big are the numbers? Positions and `D` up to `10^9`, speeds up to `10^9`.

### Questions about time

- When would a tractor arrive **alone**? At time `(D − p) / v`. This is a fraction, not always a whole number.
- Can two fractions be **very** close? **Yes.** For example `538888943 / 239506197` and `538888934 / 239506193` differ by about `1.7 · 10^-17`. A `double` has about 16 significant digits, so it sees them as equal.
- So how do we compare `a / b` with `c / d`? With integers: `a / b ≤ c / d` exactly when `a · d ≤ c · b` (both `b` and `d` are positive). The products reach `10^9 · 10^9 = 10^18`, which fits in a signed 64-bit integer (up to about `9.2 · 10^18`).

### Questions about convoys

- Does a convoy ever speed up again? **No.** Its front tractor keeps its speed, and everyone behind is stuck behind it.
- Can a convoy catch up with another convoy? **Yes**, if its front tractor is faster than the convoy ahead. Then the two become one convoy, led by the front one.
- Does it matter **where** on the road the catch happens? **No**, only whether it happens before the gate (or exactly at it). We never need the meeting point.

### Questions about the output

- Is there always at least one convoy? **Yes**, `n ≥ 1`.
- Can every tractor be its own convoy? **Yes**, when nobody catches anyone.
- Can everything be one convoy? **Yes**, when the front tractor is the slowest in time.
- Do we print the tractors' positions or speeds? **No**, only the sizes. So we never need to remember which tractor is in which convoy, only how many there are.

> **Note:** "Compare fractions" is a classic place for floating point to fail silently. The rule of thumb: if the inputs are integers and the question is only "which is bigger" or "are they equal", cross-multiply in integers. Check that the products fit: here `10^18` does in 64 bits, but not in 32 bits, and not exactly in a JavaScript `Number`.

Now we understand the input and the output. Let's find the solution. The plan in one line: put the tractors in road order, decide for each one whether it joins the group in front of it or behind it, and never use a `double`.

## Coming Up With The Solution

Let's look at a few examples first. Write `t = (D − p) / v` for the time a tractor would need alone.

```text
D = 10:  p = 0, v = 5 (t = 2)   p = 5, v = 1 (t = 5)   ->   1 convoy: 2
```

**Why this example?** The tractor behind is faster in time (2 < 5), so it catches up before the gate and arrives with the front one, at time 5.

```text
D = 100: p = 0..40 step 10, all v = 1   ->   5 convoys: 1 1 1 1 1
```

**Why this example?** Same speed: the gaps never close. The tractor in front always arrives first, and nobody joins anybody.

```text
D = 12:  p = 10 (t = 2), p = 8 (t = 1/2), p = 7 (t = 5), p = 5 (t = 1), p = 3 (t = 3), p = 0 (t = 12)
```

**Why this example?** This is the first sample. It has a tractor that is caught by one tractor (the one at 10) and a slow tractor at 7 that collects two tractors behind it, one of which (at 3) is slower than the one at 5 but still faster than the one at 7.

We will use this sample for the hand run.

Some observations:

- A tractor can never arrive **before** any tractor ahead of it, because it can never pass them. So its **real** arrival time is the **largest** alone-time among itself and all tractors ahead of it.
- Two neighbours on the road are in the same convoy exactly when their real arrival times are equal: the one behind caught up somewhere before or at the gate, and from then on they move together.
- Real arrival times can only grow as we go back along the road: each tractor's real time is a maximum over a longer list.
- So from the front, a new convoy starts exactly where a tractor's alone-time is **bigger** than the real time of the tractor in front of it.

### Which tool and why

Read the road from the back to the front. Each tractor asks: "which convoys behind me catch up with me?" Those are the convoys whose leader would arrive no later than me. They are the **nearest** convoys behind me, a run of them, and the first one that is slower than me stops the run: it never catches me, and it shields everything behind it. That is the "how far until the next slower one" clue, the **monotonic stack** from the clue map: keep the convoys behind on a stack, pop the ones that merge into the new tractor, push the new convoy. The times on the stack strictly fall from the bottom to the top, which is why one comparison with the top decides each step. The second tool is plain: **sort** by position first, because the input is not in road order.

### Brute force

Straight from the first observation: sort from the front, and for every tractor compute its real arrival time as the maximum alone-time among itself and all tractors ahead:

```python
tr = sorted(tractors, reverse=True)     # front of the road first
for i in range(n):
    real[i] = max(alone[j] for j in range(i + 1))
neighbours with equal real times are one convoy
```

With exact fractions (`Fraction` in Python) this is correct, and it is our `brute.py`. But computing each maximum from scratch costs `O(n)`, so the whole is `O(n^2)`: `30000 · 30000 / 2 = 4.5 · 10^8` fraction comparisons. Far too slow in Python, and slow even in C++. At roughly 10 million fraction comparisons per second in Python, that is about 45 seconds for one test, against a limit of 3.

(A careful reader sees that the maximum could be kept as a running value while walking from the front. That gives an `O(n)` scan after the sort, and it is a perfectly good solution. We will meet it again below, as a second view of the same stack.)

### Optimal

Sort by position, **back of the road first**. Keep a stack of convoys formed so far behind the current tractor. Each entry stores the convoy's **leader** (its front tractor) as `(distance, speed)`, so its time is `distance / speed`, and the convoy's `size`.

For each tractor `(p, v)` with `d = D − p`:

1. `size = 1`.
2. While the stack is not empty and the top convoy's time is **at most** this tractor's time, that convoy catches up (at the gate at the latest): add its size and pop it.
   - The test `db / vb ≤ d / v` is written as `db · v ≤ d · vb`.
3. Push `(d, v, size)`: this tractor now leads a convoy.

At the end, the top of the stack is the front convoy, which arrives first. Read the stack from the top down.

```python
st = []
for p, v in sorted(tractors):
    d = D - p
    size = 1
    while st and st[-1][0] * v <= d * st[-1][1]:
        size += st[-1][2]
        st.pop()
    st.append((d, v, size))
return [c[2] for c in reversed(st)]
```

Let's run it by hand on the first sample. Sorted by position: `0, 3, 5, 7, 8, 10`. Times alone: `12, 3, 1, 5, 1/2, 2`.

```text
tractor  d   v   time   action                                  stack (bottom .. top), as time:size
p = 0    12  1   12     empty: push                             12:1
p = 3    9   3   3      top 12 > 3: push                        12:1  3:1
p = 5    7   7   1      top 3 > 1: push                         12:1  3:1  1:1
p = 7    5   1   5      top 1 <= 5: pop, size 2                 12:1  3:1
                        top 3 <= 5: pop, size 3                 12:1
                        top 12 > 5: stop, push                  12:1  5:3
p = 8    4   4   1      top 5 > 1: push                         12:1  5:3  1:1
p = 10   2   1   2      top 1 <= 2: pop, size 2                 12:1  5:3
                        top 5 > 2: stop, push                   12:1  5:3  2:2
```

From the top: `2 3 1`, and 3 convoys. That is the expected output. The times on the stack read `12, 5, 2` from the bottom: strictly falling towards the top, as promised.

Now the second sample, `D = 10`, tractors `(0, 2), (8, 1), (5, 1)`. Sorted: `0, 5, 8`, times `5, 5, 2`.

```text
p = 0   d 10  v 2   time 5   push                          5:1
p = 5   d 5   v 1   time 5   top 5 <= 5 (10 · 1 <= 5 · 2): pop, size 2, push   5:2
p = 8   d 2   v 1   time 2   top 5 > 2: push               5:2  2:1
```

From the top: `1 2`. The pop at `p = 5` used `<=` with equality: the tractor from 0 catches the one from 5 exactly at the gate.

And the float trap from the edge tests, `D = 10^9`, tractors at `461111057` (speed `239506197`) and `461111066` (speed `239506193`). The distances are `538888943` and `538888934`.

```text
back tractor:  d = 538888943, v = 239506197
front tractor: d = 538888934, v = 239506193
test for "back catches front": d_back · v_front <= d_front · v_back ?
  538888943 · 239506193 = 129067239187723999
  538888934 · 239506197 = 129067239187723998
  129067239187723999 <= 129067239187723998 ?  No.
```

The back tractor is slower in time by exactly `1 / (239506197 · 239506193)`, about `1.7 · 10^-17`. It never catches up: two convoys, `1 1`. The integer products differ by exactly 1, and 64-bit arithmetic sees that difference without any trouble.

> **Note:** Each test in the `while` compares the **new** tractor with the convoy right behind it, never with tractors further back directly. It also never compares the new tractor with the tractor directly behind it on the road, unless that tractor leads its own convoy: a fast tractor that already joined a slow convoy behind us arrives when its leader does, so only the leader's time matters. That is enough, because the convoy below the top is slower than the top (times fall towards the top). If the top does not catch up, nothing below it can either: it is stuck behind the top.

### Why the stack is correct

The invariant: **after processing a tractor, the stack holds exactly the convoys that the tractors processed so far form among themselves, from the back (bottom) to the front (top), and the leaders' times strictly fall from the bottom to the top.**

- When a new tractor `T` arrives (it is in front of everything on the stack), it does not affect who catches whom behind it except through itself: a convoy behind catches `T` exactly when its leader's time is at most `T`'s time. The top convoy is the nearest behind `T`. If it catches `T`, it merges. The next convoy was slower than the old top (strictly larger time), and now meets `T`'s convoy, whose time is `T`'s time; so it merges exactly when its time is at most `T`'s, which is the same test again. The first convoy that is slower than `T` stops: it and everything behind it are slower still, and they never reach `T`.
- After the pops, the top (if any) has a time strictly bigger than `T`'s, so pushing `T` keeps the times strictly falling.

When the last tractor is processed, the stack is the full list of convoys. Its top is the front convoy, the one with the smallest time, which arrives first; going down, each convoy arrives strictly later than the one above it.

### The same thing seen from the front

Walk the sorted road from the **front** instead, and keep only the real arrival time of the current convoy, `T`. For each next tractor (going backwards), if its alone-time is at most `T`, it joins the current convoy; otherwise it starts a new convoy and `T` becomes its time. This is the "running maximum" version of the brute force, and it is also `O(n)` after the sort. The stack version and this version compute exactly the same thing; the stack version is the one that also works when the question is asked "online" from the back, and it is the monotonic-stack pattern this ladder practises.

A wrong turn worth seeing: "times are `(D − p) / v`, so use `double`". On almost every random test that is fine, which is what makes it dangerous. On the pair `p = 461111057, v = 239506197` and `p = 461111066, v = 239506193` with `D = 10^9`, the tractor behind would arrive about `1.7 · 10^-17` later than the one in front, so it never catches up: two convoys. Both divisions round to the same `double`, the comparison `<=` says "equal", and the code merges them: one convoy. **Lesson: compare fractions by cross-multiplying integers; check that the products fit (`10^18` needs 64 bits).**

A second wrong turn: `<` instead of `<=`, because "catching up means being strictly faster". The statement says a catch exactly at the gate counts, and the second sample is exactly that case. **Lesson: when the statement spends a sentence on the equal case, the tests will have it.**

A third wrong turn: forgetting to sort. The stack logic assumes each new tractor is in front of everything already on the stack. In input order that is false, and the answer is nonsense. **Lesson: when a scan depends on an order, write down which order, and make sure the data is in it.**

A fourth wrong turn is to simulate: "compute, for each pair of neighbours, when and where they meet, process the meetings in time order, and merge". It can be made correct with a heap of meeting events, but it is long, it needs exact fractions for the meeting times too, and every merge changes the next meeting of the merged convoy, so stale events must be skipped. All of that work answers a question we were never asked (when and where). **Lesson: before simulating a process, ask whether the final state has a direct description. Here it does: a tractor's real arrival time is the maximum alone-time ahead of it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the list sorted by position, **smallest first** (the back of the road)? Yes.
- Is the distance `d = D − p` computed once per tractor, as a 64-bit number? Yes, so it can be multiplied safely.
- Is the time comparison `db · v <= d · vb` in **64-bit** integers? Yes. In JavaScript it is `BigInt`.
- Is it `<=`, so a catch at the gate merges? Yes.
- Is the answer the stack read **from the top**? Yes.
- Does a merged convoy keep the **new** tractor as its leader? Yes: the new tractor is in front, and the convoy moves at its pace (it is the slowest of them in time).

[[code-tabs]]

Language notes:

- **C++:** `vector<Convoy>` with a small struct; `st.back()` is the top. `long long` products are safe: `10^9 · 10^9 = 10^18 < 9.2 · 10^18`.
- **Java:** the stack is three plain arrays (`sd`, `sv`, `sz`) and an index `top`, which avoids creating an object per tractor. The sort uses `Long.compare` on the positions.
- **C:** `qsort` with a comparator that returns `(x > y) − (x < y)`, never `x − y`, which could overflow for big values.
- **JavaScript:** positions are below `2^53`, so sorting them as `Number` is exact, but products are not: the comparison uses `BigInt`.
- **Python:** integers never overflow, so the code is the plan.

The input has 30000 lines of two numbers each, about 600 KB. Read it all at once (`sys.stdin.buffer.read().split()` in Python, the `In` class in Java, `readFileSync(0)` in JavaScript); reading line by line with slow methods can cost more than the algorithm. The output is two short lines, so printing is cheap.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame either merges the convoy right behind into the current tractor or pushes the current tractor as the leader of a convoy.

[[visual:tractor-convoys-dry-run]]

### What is the time complexity?

Sorting costs `O(n log n)`. In the scan, every tractor's convoy is pushed once and popped at most once, so all the `while` loops together run at most `n` times, plus one failed test per tractor. The scan is `O(n)`, and the time complexity is `O(n log n)` overall.

### What is the space complexity?

The stack holds at most `n` convoys: `O(n)`.

### Interesting observations

- The convoys' arrival times strictly increase from the front to the back. So "the order they arrive" is simply the road order of the convoys, front first.
- A convoy is always led by its slowest-in-time member, and that member is its **front** tractor. Every other member had an alone-time at most the leader's.
- The answer does not depend on where the catching happens, only on whether it happens before or at the gate. That is why we never compute meeting points.
- If all speeds are equal, nobody catches anyone (the distances never shrink), and the answer is `n` convoys of 1. If the front tractor has the largest alone-time, the answer is one convoy of `n`.
- The stack can be as tall as `n` (when nobody catches anyone) and a single tractor can pop many convoys at once (a slow tractor in front of a long faster group). Neither breaks the `O(n)` bound of the scan, because each convoy entry is popped at most once in total.

### Common mistakes

- Comparing times as `double`: silently wrong on near-equal fractions.
- `<` instead of `<=`: a catch at the gate is not merged.
- `int` products in C++ or Java: overflow above `2^31`.
- Not sorting by position.
- Printing the stack bottom-up (the last convoy first).
- Comparing the new tractor with the tractor directly behind it **alone**, instead of with the convoy (whose leader may be a different, slower tractor).

### A quick stress test

Generate small roads (`D` up to 60, speeds from a small set like `1, 2, 3, 4, 6, 12`, so many exact ties) and compare with `brute.py`, which uses exact `Fraction` values. Then build the float trap by hand: two tractors whose times differ by about `10^-17`, found with the extended Euclid identity `dA · vB − dB · vA = 1`. Our edge tests contain three such pairs.

### How the tests catch each wrong solution

- **Doubles:** only the edge tests with near-equal pairs catch it, and they are there on purpose.
- **Strict `<`:** the second sample, the "all arrive at time 10" test, the "all arrive at time 1" test, and the big tie-heavy tests.
- **`int` products:** the large random tests and the big-number edge test.
- **No sort:** almost everything, including the first sample.
- **Look ahead for each tractor (`O(n^2)`):** correct, but the 30000-tractor tests take it far past the time limit.

### Reading the stack as a picture

At any moment the stack is a list of "walls": each entry is a slow tractor that holds back everything between it and the next wall behind it. When a new tractor comes in front, it knocks down every wall behind it that is not slower than itself (those groups will catch it), and becomes a new wall. A wall is only knocked down once. That picture is the same one as "next greater element" problems: each element waits on the stack until something in front of it is greater than or equal to it, and it is popped exactly then.

### Edge cases our tests check

One tractor; two tractors that merge; near-equal times that must not merge (three pairs); exact catches at the gate; all tractors arriving at the same moment; big numbers with products near `10^18`; same speed for everyone (30000 convoys of 1); the slowest tractor in front (one convoy of 30000); waves where a few slow tractors collect long convoys; and roads with many exact ties.

### Interview follow-ups

- "Also print the time each convoy arrives." It is its leader's time `d / v`; print it as a reduced fraction to stay exact. For the first sample that is `2`, `5` and `12`, one per convoy, front first.
- "Tractors can overtake if the road is two lanes wide for the last `L` metres." Then a catch after position `D − L` does not merge: compare against the time to reach `D − L` instead of `D`.
- "Tractors come onto the road one by one from a side lane, each one in front of all the others, and after each one print the number of convoys." That is exactly our scan order (back to front), so after each push the stack is the answer for the tractors so far, and its size is the number of convoys. Each update costs `O(1)` amortized.
- "Positions and speeds up to `10^18`." Products reach `10^36`: use 128-bit integers (`__int128` in C++), `BigInteger` in Java, or compare with a careful division-free method.
- "Some tractors break down and stop forever." A stopped tractor has speed 0 and an infinite time: everything behind it joins its convoy and nobody in that convoy ever arrives. Handle `v = 0` first, before any cross-multiplication, since `d / 0` is not a fraction you can compare this way.

**Reflection: a road where nobody overtakes is a stack in disguise: the nearest group behind you is the only one that can reach you, and a slower group shields everyone behind it. Sort first, compare fractions with integers, and let each item be pushed once and popped once.**
