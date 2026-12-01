## Problem

**Cut a chain of `n` slips into `k` consecutive parts whose sizes differ by at most 1, with the bigger parts first, and print each part (an empty part prints `0`). Write it as `splitIntoBuses(head, k)`.**

```text
Input                 Output
7 3                   3 14 3 9
14 3 9 21 5 8 30      2 21 5
                      2 8 30
```

`7 = 3 · 2 + 1`: every bus gets 2 yatris, and the one left over goes to bus 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is "what if there are more buses than yatris?". The answer (empty parts, still printed) changes both the loop and the output.

Let's break the statement into its **key parts**:

- The input is a **linked list** (the chain of slips) and a number `k`.
- The parts are **consecutive**: we only cut links, we never reorder.
- The sizes differ by **at most 1**.
- The **first** buses take the extra yatris.
- There are always exactly **`k` lines**, even for empty buses.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<Node*> splitIntoBuses(Node* head, int k) {
    // returns k heads; parts[b] is the first slip of bus b + 1,
    // or nullptr when that bus is empty
}
```

We do not know the steps yet. But we know the output is `k` pointers into the same chain, and the chain must be cut so that each part ends with a `null` link.

### Questions about the input

- Can `n` be 1? **Yes.**
- Can `k` be 1? **Yes**: the whole chain goes in one bus, no cut at all.
- Can `k` be larger than `n`? **Yes.** Then some buses are empty.
- Can tokens repeat? **Yes.** We never compare tokens, so it does not matter.
- Do we know `n` before we start? **No.** We only hold the head. We must walk the chain to learn its length.
- Can the tokens be large? **Up to `10^6`**, and we only copy them to the output, so `int` is enough everywhere. The sizes and counts are at most 50000.

### Questions about the output

- How many lines? **Exactly `k`.**
- What is an empty bus? The line **`0`**.
- Is the order of yatris inside a bus the chain order? **Yes.**

> **Note:** Two conditions fix the sizes completely. "Differ by at most 1" means every size is `q` or `q + 1` for some `q`. "Bigger ones first" means the `q + 1` sizes come first. There is only one way to satisfy both. So the problem has exactly one right answer, and the job is to find it, not to choose.

Why only one way? Suppose the sizes are all `q` or `q + 1`, and `m` of them are `q + 1`. Then the total is `k · q + m = n`, with `0 ≤ m ≤ k`. If `m < k`, this forces `q = n / k` and `m = n % k`. (If `m = k`, every size is `q + 1`, which is the same as all sizes being `q' = q + 1` with `m = 0`.) So the multiset of sizes is fixed, and "bigger first" fixes their order.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 6, k = 3   ->  sizes 2 2 2
```

**Why this example?** It divides evenly. There is no extra yatri, and every bus is the same.

```text
n = 10, k = 4  ->  sizes 3 3 2 2
```

**Why this example?** `10 = 4 · 2 + 2`. Two yatris are left over, and they go to buses 1 and 2. A tempting shortcut gives `3 3 3 1` here, which breaks the "at most 1" rule.

```text
n = 3, k = 5   ->  sizes 1 1 1 0 0
```

**Why this example?** More buses than yatris. The quotient is 0 and the remainder is 3: the first three buses get one each, the last two are empty.

We will use the first sample (`n = 7`, `k = 3`) for the hand run: it has a remainder, so one bus is bigger than the others.

Some observations:

- The sizes depend only on `n` and `k`, not on the tokens. Write `n = k · q + r` with `0 ≤ r < k`. That is `q = n / k` and `r = n % k` in integer arithmetic.
- `r` buses get `q + 1` and `k - r` buses get `q`. Check: `r(q + 1) + (k - r)q = kq + r = n`. Every yatri has a seat.
- "Bigger first" means buses `0, 1, ..., r - 1` (counting from 0) get `q + 1`. So bus `b` gets `q + (1 if b < r else 0)`.
- To cut the chain after `size` slips, we stand on the **last slip** of the part, which is `size - 1` steps after the part's head, save its `next`, and set its `next` to `null`.

### Which tool and why

The statement says "chain", "head", "pin to the next slip": that is a **linked list**, and the work is "change the links, not the values". From the clue map, the tools are a walk with a pointer and the habit of **saving `next` before you cut**. No stack, heap or recursion is needed. The second idea is plain arithmetic: division with remainder gives the sizes. Like many CF-800 problems, it mixes one data-structure step with one small maths step, and each step has its own trap.

In a contest, the topic is hidden, and a learner who sees "buses" may start thinking of queues or of greedy seating. The words that decide the tool are "chain", "head" and "cut": the data is already linked, and nothing is waiting in a line. When the input is a list you can only walk forwards, ask first what you need to know before the first change (here, the length), and get it with a separate walk.

### Brute force

The simplest idea: copy the chain into an array first, then slice.

```python
a = tokens as a list
pos = 0
for b in range(k):
    size = n // k + (1 if b < n % k else 0)
    print(size, a[pos:pos + size])
    pos += size
```

It is correct and fast, and we keep it as `brute.py` to check the real solution. But it does not answer the question the statement asks: the result is not `k` heads of a cut chain, and it needs a second copy of all the data. In an interview, "copy to an array" is usually the first thing the interviewer forbids.

The brute force is still useful as a checker. On random small inputs (say `n` up to 11 and `k` up to 7, plus cases with `k > n`), run both programs and compare the outputs. The slicing code is so simple that it is hard to get wrong, so any difference points at the pointer code.

### Optimal

Two passes over the chain, both simple:

1. **Count.** Walk from the head to the end and count `n`.
2. **Cut.** For each bus `b`: compute `size`. If `size == 0`, the head is `null`. Otherwise the head is `cur`; walk `size - 1` steps; save `nxt = cur.next`; cut with `cur.next = null`; continue from `cur = nxt`.

```python
base, extra = n // k, n % k
cur = head
for b in range(k):
    size = base + (1 if b < extra else 0)
    if size == 0:
        parts.append(None)
        continue
    parts.append(cur)
    for step in range(size - 1):
        cur = cur.next
    nxt = cur.next
    cur.next = None
    cur = nxt
```

Let's run it by hand on the first sample, `14 3 9 21 5 8 30`, with `k = 3`. Here `base = 2`, `extra = 1`.

```text
b = 0: size = 2 + 1 = 3. head = 14.
       walk 2 steps: 14 -> 3 -> 9. cur = 9.
       nxt = 21. cut 9 -> null. cur = 21.
       bus 1: 14 3 9
b = 1: size = 2. head = 21.
       walk 1 step: 21 -> 5. cur = 5.
       nxt = 8. cut 5 -> null. cur = 8.
       bus 2: 21 5
b = 2: size = 2. head = 8.
       walk 1 step: 8 -> 30. cur = 30.
       nxt = null. cut 30 -> null (it was already null). cur = null.
       bus 3: 8 30
```

That matches the expected output. Notice the last bus: its last slip already had a `null` link, and "cutting" it again does no harm.

Now the second sample, `40 41 42` with `k = 5`: `base = 0`, `extra = 3`.

```text
b = 0: size 1. head 40. walk 0 steps. nxt = 41. cut. cur = 41.
b = 1: size 1. head 41. walk 0 steps. nxt = 42. cut. cur = 42.
b = 2: size 1. head 42. walk 0 steps. nxt = null. cut. cur = null.
b = 3: size 0. head null.
b = 4: size 0. head null.
```

Five lines: `1 40`, `1 41`, `1 42`, `0`, `0`.

One more, the trap case `n = 10`, `k = 4`, slips `1` to `10`: `base = 2`, `extra = 2`.

```text
b = 0: size 3. head 1. walk to 3. cut after 3.   bus 1: 1 2 3
b = 1: size 3. head 4. walk to 6. cut after 6.   bus 2: 4 5 6
b = 2: size 2. head 7. walk to 8. cut after 8.   bus 3: 7 8
b = 3: size 2. head 9. walk to 10. cut after 10. bus 4: 9 10
```

Here is the chain before and after, drawn as slips and pins:

```text
before: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9 -> 10 -> null
after:  1 -> 2 -> 3 -> null
        4 -> 5 -> 6 -> null
        7 -> 8 -> null
        9 -> 10 -> null
```

Only three links changed (after 3, 6 and 8). The link after 10 was already `null`. No slip moved in memory; only the pins were changed.

> **Note:** The line `nxt = cur.next` must come **before** `cur.next = None`. If you cut first, `cur.next` is already `null` when you try to move on, and the rest of the chain is lost. This is mistake number 6 of this stage: "losing the rest of a list".

A wrong turn worth seeing: "every bus takes `ceil(n / k)` yatris until the chain runs out". It sounds fair, but try the first sample: `ceil(7 / 3) = 3`, so buses 1 and 2 take 3 each, and bus 3 gets only the 1 slip that is left. The sizes `3 3 1` differ by 2. For `n = 10`, `k = 4` it gives `3 3 3 1`. The first buses are full, the last one is nearly empty, and two sizes differ by 2. **Lesson: "as equal as possible" is about the remainder, not about rounding up. Compute `q` and `r`, then hand out `r` extra seats one by one.**

A second wrong turn: give the extras to the **last** buses, because "the first buses leave earlier and should be lighter". The sizes are right as a set (`2 2 3` for the first sample), but the order is wrong. **Lesson: read which end gets the bigger parts; the statement fixes it.**

A third wrong turn: "when the chain runs out, stop". With `n = 3` and `k = 5`, that prints only three lines. The statement asked for `k` lines. **Lesson: the loop runs over buses, not over yatris; an empty bus is still a bus.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `n` counted by a walk, before any cut? Yes.
- Is `size` equal to `n / k + 1` for `b < n % k`, else `n / k`? Yes.
- Is `next` saved **before** the cut? Yes.
- Does a size-0 bus give a `null` head, without touching `cur`? Yes; `cur` is already `null` then, because the extras ran out and `base` is 0.
- Do we print exactly `k` lines? Yes, one per part, `0` for an empty one.

[[code-tabs]]

In C++ and C the nodes are kept in one array (`pool`) and linked by pointers, so building the list costs one allocation. Java and JavaScript make one object per slip, which is fine for 50000 slips.

A few language notes:

- **Python:** `None` is the empty head. The loop `for step in range(size - 1)` runs 0 times when `size == 1`, which is exactly right: the head is also the last slip.
- **C++:** the function returns `vector<Node*>`; an empty bus is `nullptr`. Do not call `cur->next` when `cur` is `nullptr`. In our loop that can only happen for a size-0 bus, and those skip the walk.
- **Java:** `new Node[k]` is already filled with `null`, so the empty buses need no work. We still set them for clarity.
- **C:** the caller passes an array `parts` of size `k`; the function fills it. One `malloc` for the nodes, one for the heads.
- **JavaScript:** nodes are plain objects `{ val, next }`; `null` is the empty link.

Printing walks each part from its head until `null`. Because we cut every part, that walk stops at the right place by itself. If a cut were missing, the first bus would print the whole rest of the chain, which is a quick way to spot that bug.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the pointer walks inside each bus, and the link after the last yatri of each bus is cut.

[[visual:yatra-buses-dry-run]]

### What is the time complexity?

The count walks `n` slips. The cutting walks every slip once more in total (the parts do not overlap), and the loop over buses runs `k` times. So the time complexity is `O(n + k)`. Printing walks each part once more, still `O(n + k)`.

### What is the space complexity?

The `k` heads need `O(k)`. The chain itself is reused: we only change `k` links at most, no slip is copied.

### Interesting observations

- The sizes are decided before the first cut. Separating "how big" from "where to cut" keeps the pointer code short.
- When `k > n`, `base = 0` and `extra = n`: every bus that gets a yatri gets exactly one. The formula needs no special case.
- When `k = 1`, `size = n`, we walk to the last slip and "cut" a link that is already `null`. Again no special case.
- The printed line starts with the count `c`. That makes empty buses visible (`0`) instead of a blank line, which is easy to miss when you read the output or when a judge trims spaces.
- The number of links we change is at most `k - 1` real cuts (plus the harmless one at the end). The work is almost all walking, and the walking is unavoidable: to find the boundary after slip 25000, someone has to step over 25000 slips, since a linked list has no index.
- The walk inside a bus is `size - 1` steps, not `size`: we want to stand **on** the last slip of the part, so we can cut its link. Standing one step further (on the next part's head) is too late, because a singly linked list cannot step back.

### Common mistakes

- `ceil(n / k)` for every bus: sizes can differ by more than 1.
- Extras at the end instead of the start.
- Skipping empty buses: fewer than `k` lines.
- Cutting before saving `next`: the rest of the chain is lost.
- Walking `size` steps instead of `size - 1`: the cut lands one slip too late.

### A quick stress test

The cheapest check is a loop: for every `n` from 1 to 12 and every `k` from 1 to 15, build the list `1 .. n`, split it, and check three facts. The lines are `k`. The sizes add up to `n` and differ by at most 1, never growing from one bus to the next. Reading the parts one after another gives back `1 .. n`. These three facts are exactly the statement, so a program that passes all 180 cases is very likely right.

### Edge cases our tests check

`n = 1` with `k = 1` and `k = 3`, `k = n`, `k = n - 1` (only bus 1 has two), `k` far above `n` (many `0` lines), `n` divisible by `k`, `10` in `4` (the `ceil` trap), and `n = 50000` with `k = 1` and with `k = 50000`.

### Interview follow-ups

- "Do it in one pass, without counting first." You cannot know the sizes without `n`; but if the list stores its length (many list classes do), the count pass is free.
- "Return the parts as new lists and leave the original chain whole." Then copy nodes while walking; the space becomes `O(n)`.
- "The chain is circular (the last slip points back to the first)." Count by walking until you return to the head, then cut it into a straight chain first.
- "Split into parts of size at most `m`, as few parts as possible, sizes as equal as possible." First `k = ceil(n / m)`, then this same problem.
- "Join the `k` parts back into one chain." Keep a `tail` pointer; for each non-empty part, link `tail.next` to its head and move `tail` to the part's last slip. Linear time again.
- "The yatris arrive one at a time and you do not know `n` in advance, but `k` is fixed." Then the sizes are not known until the end; collect them first, or keep a pointer to every part boundary and shift the boundaries as the list grows.

**Reflection: a linked-list problem is often two small problems glued together, here "how many in each part" (arithmetic) and "where to cut" (pointers). Solve the first on paper, then the second becomes a short, safe walk: save `next`, cut, move on.**
