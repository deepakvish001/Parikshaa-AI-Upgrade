## Problem

**Points `0` to `n − 1` have heights `h`. A step up of `d` metres costs `d` energy or one tow; a step down or flat is free. With `E` energy and `k` tows, print the furthest point reachable from point `0`, and the least energy needed to reach the last point with `k` tows. Up to `10^5` points.**

```text
Input              Output
8 5 1              6 7
3 6 4 5 9 9 7 10
```

The climbs are `3` (0 to 1), `1` (2 to 3), `4` (3 to 4) and `3` (6 to 7). With one tow, the best plan for points up to 6 tows the climb of `4` and pays `3 + 1 = 4` energy, which fits in 5. The last climb of `3` would make the paid total at least `7`, more than 5, so Arjun stops at point 6. To reach point 7 he would need `11 − 4 = 7` energy.

## Understand The Problem

Let's not jump to code. This is a ladder problem: the topic is hidden, and the first job is to find the tool. The story has a resource you spend (energy), a small number of free passes (tows), and a walk where you can only go forward. When a few free passes must go to the **most expensive** items seen so far, the clue is "keep the `k` biggest items so far", and that is the job of a **heap**.

> **Note:** In an interview, for any "how far can you go with limited resources" question, ask first: "must I decide at each step without seeing the future?", "can I change my mind later?" and "does reaching a point need all earlier steps?". Here the answer to the second question is the key: Arjun is not really choosing on the road. We are choosing the **best plan** for a prefix of the road after seeing it, so earlier choices can be changed freely.

Let's break the statement into its **key parts**:

- Only **climbs** cost anything. A climb is a step with `h[i + 1] > h[i]`, and its size is `d = h[i + 1] − h[i]`.
- A climb is paid by **energy** (exactly `d`) or by **one tow** (any size, always one tow).
- At most `k` tows in total, and `E` energy in total.
- Arjun reaches point `p` if the climbs between `0` and `p` can be paid with these.
- The **first number** is the largest such `p`.
- The **second number** is the least energy that pays every climb of the whole road when the `k` tows are used well.

Before any logic, let's write the shape of the two functions we will fill in:

```python
def furthest_point(h, E, k):
    # h: heights of points 0 .. n-1; E: energy; k: tows
    # return the largest p such that the climbs between 0 and p can be paid
    ...

def least_energy(h, k):
    # return the least energy that pays every climb of the road with k tows
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many points? **1 to `10^5`.**
- How high? **0 to `10^6` metres.** So one climb is at most `10^6`.
- How much energy? **0 to `10^12`.** That needs 64 bits.
- How many tows? **0 to `n`.**
- Can the road have no climb at all? **Yes.** Then both answers are easy: `n − 1` and `0`.

### Questions about the method

- For one fixed point `p`, what is the best plan? **Tow the `k` biggest climbs before `p`, pay the rest.** A tow saves exactly the size of the climb it covers, so it should cover the biggest ones.
- So can we test every `p` with a sort? **Yes, but slowly.** Sorting the climbs again for every point is about `n · n log n` work.
- What changes from point `p` to point `p + 1`? **At most one new climb.** The set of the `k` biggest climbs changes by at most one item. A structure that keeps "the `k` biggest so far" and can throw out the smallest of them is exactly a **min-heap of size `k`**.

### Questions about the output

- Can the first answer be `0`? **Yes**, if the first step is a climb, there are no tows, and `E` is smaller than it.
- Can the first answer be `n − 1`? **Yes**, if every climb can be paid.
- How big can the second answer be? About `5 · 10^4` climbs of up to `10^6` each: up to `5 · 10^10`. That is past `2^31 − 1`, so **64 bits**.

### Which tool and why

The clue words were "at most `k` free passes" and "the furthest you can go". The best use of `k` passes on a set of costs is always "the `k` largest costs". The set grows by one item per step, and we need its `k` largest items again after every step. Sorting again each time is too slow. A **min-heap** that holds the current `k` largest climbs gives us the smallest of the towed climbs at once, and that is the only climb that may lose its tow when a new one comes. So the tool is **greedy with a heap**, justified by an **exchange argument**.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
n = 5, E = 3, k = 1, heights 0 9 0 2 3   ->  4 3
```

**Why this example?** The first climb is `9`, the next ones are `2` and `1`. If we use the tow on the **first** climb we meet, we tow the `9` and pay `2 + 1 = 3`: we reach point 4. Here that happens to be right. Now look at the next example.

```text
n = 5, E = 8, k = 1, heights 0 2 0 9 9   ->  4 2
```

**Why this example?** The first climb is `2`, the second is `9`. Using the tow on the first climb we meet leaves the `9` to pay, more than the 8 units Arjun has: that plan stops at point 2. Towing the **biggest** climb instead pays only `2` and reaches point 4. The order of the climbs must not decide who gets the tow; the **size** must.

```text
n = 5, E = 0, k = 2, heights 1 2 3 2 5   ->  3 1
```

**Why this example?** It is the second sample. No energy at all. The climbs are `1`, `1` and `3`. Two tows cover the first two climbs, and Arjun reaches point 3. To go on he needs to pay one of the three climbs; the cheapest is `1`, and he has 0. Notice that at point 4 the best plan tows `3` and one `1`, and pays the other `1`: the least energy for the whole road is `1`.

```text
n = 1, E = 0, k = 0, heights 7           ->  0 0
```

**Why this example?** One point, no step at all. Arjun is already at the last point. Both loops do nothing, and the answers are `0` and `0`.

Let's write down what we notice:

- For a fixed prefix, the best plan tows the **`k` biggest** climbs in it. Proof by exchange: if a plan tows a small climb `a` and pays a bigger climb `b`, swapping them (tow `b`, pay `a`) uses the same number of tows and saves `b − a ≥ 0` energy. Repeat until the tows sit on the biggest climbs; no swap ever makes the plan worse.
- So the energy needed to reach point `p` is: **(sum of the climbs before `p`) minus (sum of the `k` biggest of them)**.
- This need **never goes down** as `p` grows. A new climb either joins the towed set and pushes out a smaller one (which is now paid), or is paid itself. Either way the paid sum grows by at least 0. So the reachable points form a prefix `0, 1, ..., far`, and we can stop at the first point we cannot reach.

### Brute force

The first correct idea follows the observation directly: for every point, sort the climbs so far and add up all but the `k` biggest.

```python
def furthest_point(h, E, k):
    far = 0
    for p in range(1, len(h)):
        climbs = sorted((h[i + 1] - h[i] for i in range(p) if h[i + 1] > h[i]), reverse=True)
        if sum(climbs[k:]) <= E:
            far = p
        else:
            break
    return far
```

It is correct, because it computes the exact need of every prefix. But it sorts up to `n` climbs for each of `n` points: about `n^2 log n` steps, far too many for `n = 10^5`. That is our **wrong turn**: we keep the right idea (tow the biggest) but recompute it from nothing at every step. The lesson: when a set grows by one item and we need its `k` biggest again and again, keep those `k` items in a heap instead of sorting.

### Optimal

Keep a **min-heap `tows`** of the climbs that currently have a tow. Walk the road from point 0:

1. A flat or downhill step costs nothing. Move on.
2. A climb `d`: push it into `tows` (for now, it gets a tow).
3. If `tows` now holds `k + 1` climbs, one tow too many: pop the **smallest** climb from the heap, and pay it with energy: `left −= small`.
4. If `left < 0`, the step to point `i + 1` cannot be paid. Arjun stops at point `i`.
5. If the walk ends without that, Arjun reaches point `n − 1`.

Why is this the same as the brute force? After each step, the heap holds exactly the `k` biggest climbs seen so far (or all of them, if there are at most `k`), and `E − left` is the sum of all other climbs. When a new climb comes, the new set of the `k` biggest is the old set plus the new climb, minus the smallest of those `k + 1`. That smallest one is the top of the min-heap. So the paid sum is always exactly the brute force's need.

```text
for each step i -> i + 1:
    d = h[i + 1] - h[i]
    if d <= 0: continue                 # free
    push d into tows                    # give it a tow for now
    if size(tows) > k:
        small = pop smallest from tows  # the cheapest towed climb loses its tow
        left -= small                   # and is paid with energy
        if left < 0: return i           # point i + 1 cannot be reached
return n - 1
```

The second answer uses the same heap idea over the **whole** road with no energy limit: keep a min-heap of size `k` holding the biggest climbs, and the answer is the total of all climbs minus the total inside the heap.

Let's run the first sample by hand, from index 0. `E = 5`, `k = 1`, heights `3 6 4 5 9 9 7 10`.

| step | d | heap after push | popped and paid | left |
|---|---|---|---|---|
| 0 to 1 | 3 | 3 | none (1 tow allowed) | 5 |
| 1 to 2 | −2 | free | | 5 |
| 2 to 3 | 1 | 1 3 | 1 | 4 |
| 3 to 4 | 4 | 3 4 | 3 | 1 |
| 4 to 5 | 0 | free | | 1 |
| 5 to 6 | −2 | free | | 1 |
| 6 to 7 | 3 | 3 4 | 3 | −2 |

At the step from 6 to 7, `left` becomes `−2`, so Arjun stops at point **6**. Look at the step from 3 to 4: the climb `4` takes the tow from the climb `3` of the first step, and the climb `3` is paid now. In real life Arjun would have needed to know the future; in the problem we only choose the best plan for each prefix, and the heap lets an earlier choice change.

For the second answer: the climbs are `3, 1, 4, 3`, total `11`. The heap of size 1 ends with `4`. So the least energy for the whole road is `11 − 4 = 7`. The output is `6 7`.

### Why stopping at the first failure is safe

The method returns at the first step where `left` turns negative. Is it possible that Arjun could not reach point `p` but could reach a later point `q`? Let's check with the formula. The need of a prefix is the sum of its climbs minus the sum of its `k` biggest climbs. Going from one prefix to a longer one only **adds** climbs. Adding a climb `d` to a set changes the need by one of two amounts:

- if `d` is not among the new `k` biggest, the need grows by `d`;
- if `d` pushes out the smallest towed climb `s`, the need grows by `s`.

Both are at least 0. So the need of a longer prefix is never smaller, and if point `p` is out of reach, every later point is out of reach too. This **monotone** property is what lets one walk from left to right answer the question. Problems that look similar but lose it (for example, when a downhill step gives energy back) need a different method.

### The second answer, step by step

`leastEnergy` runs the same idea without any energy limit. For the first sample, with `k = 1`:

| climb | heap after push | popped | total | kept |
|---|---|---|---|---|
| 3 | 3 | none | 3 | 3 |
| 1 | 1 3 | 1 | 4 | 3 |
| 4 | 3 4 | 3 | 8 | 4 |
| 3 | 3 4 | 3 | 11 | 4 |

The answer is `total − kept = 11 − 4 = 7`. The heap ends with the single biggest climb, `4`, which is exactly the climb the one tow should cover.

## Writing The Solution

The plan in code:

1. Read `n`, `E`, `k` and the heights. Keep `E` and every sum in 64 bits.
2. `furthestPoint`: walk the steps with a min-heap, as above. Return `i` at the first negative `left`, else `n − 1`.
3. `leastEnergy`: walk the steps again with a fresh min-heap of size at most `k`. Keep `total` (all climbs) and `kept` (the climbs in the heap) as 64-bit sums. Return `total − kept`.
4. Print both numbers on one line.

A few details matter in every language:

- **`k = 0`** works with no special case: every climb is pushed and popped at once, so it is paid in full.
- **`left` can go negative** only once: we return at that moment. Check `left < 0`, not `left <= 0`: spending all the energy exactly is allowed.
- In C++ the min-heap is `priority_queue<long long, vector<long long>, greater<long long>>`; the default `priority_queue` is a **max**-heap. In Java `PriorityQueue<Long>` is a min-heap already. C and JavaScript have no heap in the standard library, so the reference writes a small one.
- A downhill step gives `d < 0`. It is skipped; it must **not** add energy back. Riding down does not refill Arjun.

### Why the heap holds the right climbs: the invariant

Let `S` be the climbs seen so far. The invariant after every step is:

- `tows` holds the `min(k, |S|)` biggest climbs of `S`;
- `E − left` is the sum of all other climbs of `S`.

At the start `S` is empty, the heap is empty and `E − left = 0`: true. Suppose it is true and a new climb `d` comes. If `|S| < k`, the new climb joins the heap and nothing is paid: still true. Otherwise the heap held the `k` biggest; the `k` biggest of `S ∪ {d}` are those `k` plus `d`, minus the smallest of the `k + 1`. Pushing `d` and popping the minimum does exactly that, and the popped climb moves to the paid side. So the invariant holds after every step, and `E − left` is always the exact least energy for the prefix. This is the whole proof of the method.

### Another wrong turn: a max-heap of paid climbs

Some people keep a **max-heap of the paid climbs** instead, and when energy runs out they "swap in a tow" for the biggest paid climb. That also works, but only if they track carefully how many tows are left and never give a tow twice. It is easy to forget that a climb that already has a tow must not be counted again. The min-heap of towed climbs is simpler: its size is the number of tows in use, so the tow count is checked by `size > k` for free.

### Heap calls in each language

The same three heap operations appear in every reference, under different names:

| operation | Python `heapq` | C++ | Java |
|---|---|---|---|
| add a climb | `heappush(tows, d)` | `tows.push(d)` | `tows.add(d)` |
| look at the smallest | `tows[0]` | `tows.top()` | `tows.peek()` |
| remove the smallest | `heappop(tows)` | `tows.top(); tows.pop()` | `tows.poll()` |

In C++ `pop()` returns nothing, so the code reads `top()` first and then calls `pop()`. In Java `poll()` returns the removed value at once. In Python, `heapq` works on a plain list, and the smallest item is always at index 0.

[[code-tabs]]

## Testing / Reflection

[[visual:ghat-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- A road that only goes down: `n − 1` and `0`.
- `k ≥` the number of climbs: `n − 1` and `0`, for any `E`.
- `k = 0`: Arjun simply pays every climb in order; the first number is the last point before the running sum of climbs passes `E`, and the second number is the sum of all climbs.
- `E = 0` and `k = 0` with a climb at the first step: `0`, and the sum of all climbs.

### A second hand run: the second sample

`n = 5`, `E = 0`, `k = 2`, heights `1 2 3 2 5`.

| step | d | heap after push | popped and paid | left |
|---|---|---|---|---|
| 0 to 1 | 1 | 1 | none | 0 |
| 1 to 2 | 1 | 1 1 | none | 0 |
| 2 to 3 | −1 | free | | 0 |
| 3 to 4 | 3 | 1 1 3 | 1 | −1 |

Arjun stops at point **3**. For the whole road, the climbs are `1, 1, 3`, total `5`; the two biggest are `3` and `1`, so the least energy is `5 − 4 = 1`. The output is `3 1`. Notice that the energy limit `E = 0` does not stop him while the tows last.

### Testing the code yourself

Before you submit, a quick plan that catches most bugs in this problem:

1. Run the two samples. They test a stop in the middle and `E = 0`.
2. Make a road with no climb, like `5 4 4 2 0`: both loops must do nothing, and the output is `4 0`.
3. Make a road where `k` is larger than the number of climbs: nothing is ever popped, and the output is `n − 1` and `0`.
4. Write the brute force from the section above and compare it with your heap code on a few hundred random roads of up to 12 points. A difference shows you a small road to debug by hand.
5. Make one road of `10^5` points with `h` alternating between `0` and `10^6`. It checks speed and the 64-bit sum at the same time.

### How fast is fast enough?

| Method | Work for `n = 10^5` | Time |
|---|---|---|
| sort again at every point | about `n^2 log n`, over `10^11` | minutes |
| min-heap of size `k` | about `n log k`, about `2 · 10^6` | a few ms |

### Time and space

The time complexity is **`O(n log k)`** for each of the two walks: every climb is pushed once and popped at most once, and the heap never holds more than `k + 1` items. With `k ≤ n` that is at most `O(n log n)`. The extra space is **`O(k)`** for the heap.

The brute force is `O(n^2 log n)` time.

### Observations

- **The best use of `k` free passes is on the `k` biggest costs.** The exchange argument proves it in one line: swapping a tow from a small climb to a bigger one never costs energy.
- **The need only grows.** That makes the reachable points a prefix, so we can stop at the first failure. Without this, a first failure would not mean the end.
- **A min-heap of the kept items.** To keep the `k` biggest, use a heap whose top is the **smallest** of them, because that is the one that gets pushed out.
- **Choosing a plan is not the same as riding.** We look at the whole prefix at once, so an earlier climb may lose its tow later. The heap makes that change cheap.

### Common mistakes

- **Towing the first `k` climbs met.** It ignores the sizes. The test where the big climbs come late catches it.
- **A max-heap where a min-heap is needed** (the default `priority_queue` in C++). Then the biggest climb loses its tow first: exactly backwards.
- **`int` sums.** The second answer can reach about `5 · 10^10`. The saw-tooth tests catch it.
- **Adding energy back on a downhill step.** Downhill is free, but it is not a refill.
- **`left <= 0` instead of `left < 0`.** Spending exactly all the energy is allowed.
- **Sorting again at every point.** Correct, but `O(n^2 log n)`. Our anti test is a long road with `10^5` points.

### Edge cases tested

- `n = 1`; a road with no climb; a road that is completely flat.
- `k = 0` and `k = n`.
- `E = 0`, and `E` exactly equal to the need of the whole road, and one less than it.
- The biggest climbs first, and one huge climb at the very end.
- Long roads of `10^5` points with large saw-tooth climbs, where the second answer passes `2^31`.

### Interview follow-ups

- **"Answer for many values of `E` at once."** The need of each prefix is a non-decreasing list; compute it once with the heap, then answer each `E` by binary search on that list.
- **"Tows can cover only climbs up to some size `T`."** Then a climb above `T` must be paid; only climbs up to `T` compete for tows, and the same heap works on them.
- **"Energy comes back on downhill steps."** Then the need is no longer monotone, and stopping at the first failure is wrong; the problem changes into a reachability question with a running balance.
- **"Each tow has a price, and you have a budget for tows too."** Then a tow is no longer free, and the choice between tow and energy depends on both prices; a good answer first asks whether a tow always costs less than any climb it replaces.
- **"Can you do it without a heap?"** Binary search on the answer `p`, and for each guess sort the climbs before `p`: `O(n log^2 n)`. It is fast enough too, and it is a good second answer in an interview.

**Reflection: when `k` free passes must go to the costliest items of a growing list, keep those `k` items in a min-heap and pay the one that falls out; an exchange argument proves the choice, and the heap makes it cheap.**
