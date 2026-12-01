## Problem

**A bus route is a chain of stops, `nxt[i]` is the stop after stop `i`, and `0` ends the route. Starting from stop `s`, find the first stop of the loop (the entry) and the loop stop that points back to it (the closer), or print `-1` if there is no loop. Use only a few variables.**

```text
Input              Output
2                  1 4
7 2                -1
7 5 1 1 1 0 4
3 3
2 0 1
```

Route 1 goes `2 → 5 → 1 → 7 → 4 → 1 → 7 → …`. The loop is `1 → 7 → 4`, it is entered at stop 1, and stop 4 closes it. Route 2 goes `3 → 1 → 2` and stops, so the answer is `-1`.

## Understand The Problem

Let's not jump to code. A loop problem has two or three places where a small slip gives a wrong stop, so we first read the statement slowly.

> **Note:** In an interview, the first question for any linked-list problem is "can the list have a loop?" Here the answer is yes, and finding the loop is the whole task.

Let's break the statement into its **key parts**:

- The route is a **linked list** stored in an array: node `i` has the arrow `nxt[i]`, and `0` is null.
- We start at **`s`**, not at stop 1. Stops the bus never reaches do not matter, even if they form their own loops.
- The **entry** is the first loop stop the bus reaches. It is **not** the stop where some clever pointer happens to land.
- The **closer** is the stop **on the loop** whose arrow points to the entry. Stops off the loop can point to the entry too; they do not count.
- We print two numbers for a loop, and `-1` for a route that ends.
- The goal is **O(1) extra memory**: a few variables, not a marks array of size `n`.

Before any logic, let's write the shape of what we will fill in:

```cpp
int loopEntry(const vector<int>& nxt, int s) {
    // phase 1: is there a loop at all?
    // phase 2: where does it start?
}

int loopCloser(const vector<int>& nxt, int entry) {
    // walk round the loop once
}
```

We don't know every line yet. But we already split the job into "is there a loop", "where does it start" and "which arrow closes it".

### Questions about the input

- Can `s` itself be on the loop? **Yes.** Then the entry is `s`.
- Can a stop point to itself? **Yes.** Then that stop is a loop of length 1, and it is both the entry and the closer.
- Can several stops point to the same stop? **Yes.** Only one of them is on the loop and closes it.
- How many stops? **Up to `10^5`** in one route, and up to `10^5` in all routes together.

### Questions about the route

- Does every route have a loop? **No.** Some end at a stop with `nxt = 0`.
- Can the route be just one stop? **Yes**: `n = 1` with `nxt[1] = 0` ends at once, and `nxt[1] = 1` is a loop of one stop.
- How do we name the parts? We call the number of stops before the loop the **tail length `mu`**, and the number of stops on the loop the **loop length `lam`**. Route 1 above has `mu = 2` (stops 2 and 5) and `lam = 3` (stops 1, 7 and 4).

### Questions about the output

- What do we print for a route with no loop? **Only `-1`**, one number on its line.
- For a loop, which order? **Entry first, then closer.**
- For a loop of one stop? **The same number twice**, for example `1 1`.

> **Note:** Writing `mu` and `lam` on paper before coding is the best habit for every loop problem. Almost every proof and every off-by-one check in this chapter is a sentence about these two numbers.

Let's also read the constraints for the time budget. The sum of `n` is `10^5`, so an `O(n)` or `O(n log n)` method per route is fine, and an `O(n^2)` method is about `5 · 10^9` steps on one long route: too slow in every language. So we need a linear method, and the "few variables" rule asks for one that needs no array of marks.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = 1, nxt = [1]          route: 1 → 1 → 1 …         answer: 1 1
```

**Why this example?** The smallest loop. The entry and the closer are the same stop, and `mu = 0`, `lam = 1`. Any code that assumes the closer is a different stop breaks here.

```text
s = 3, nxt = [3, 4, 2, 3] route: 3 → 2 → 4 → 3 …     answer: 3 4
```

**Why this example?** The start is on the loop (`mu = 0`). Stop 1 also points at stop 3, but stop 1 is not on the route at all. This example will catch two wrong ideas later.

```text
s = 2, nxt = [7, 5, 1, 1, 1, 0, 4]
route: 2 → 5 → 1 → 7 → 4 → 1 …                       answer: 1 4
```

**Why this example?** A real tail of 2 stops, a loop of 3, and three stops (3, 4 and 5) that all point at the entry 1. Only stop 4 is on the loop. We will run this one by hand.

Some observations:

- **Observation 1.** Once the bus enters the loop it never leaves, because every stop has exactly one arrow. So the route is a **tail** of `mu` stops followed by a **loop** of `lam` stops, the shape of the Greek letter rho (`ρ`).
- **Observation 2.** The entry is the only stop with **two** arrows pointing to it from the route: one from the tail (or none if `mu = 0`) and one from the closer.
- **Observation 3.** The first stop the bus reaches for the **second** time is exactly the entry, and the stop just before that second visit is the closer.

Here is route 1 drawn as that shape. The tail hangs down, and the loop sits on top:

```text
        7
      ↗   ↘
    1  ←   4        loop: 1 → 7 → 4 → 1   (lam = 3)
    ↑
    5                tail: 2 → 5           (mu = 2)
    ↑
    2  (start s)

    3 → 1   (stop 3 points at 1, but the bus never visits stop 3)
    6 → 0   (stop 6 is off the route too)
```

Every question in this problem is a question about this picture: where the tail meets the loop (the entry), and which loop arrow comes back to it (the closer).

### Brute force

Observation 3 gives a direct method. Walk from `s`, mark every stop in a `seen` array, and keep the previous stop. The first time we land on a marked stop, it is the entry, and the previous stop is the closer. If we reach `0` first, there is no loop.

```python
seen = [False] * (n + 1)
prev, cur = 0, s
while cur != 0 and not seen[cur]:
    seen[cur] = True
    prev, cur = cur, nxt[cur]
answer = -1 if cur == 0 else (cur, prev)
```

This is correct, and it is `O(n)` time. Its cost is the **`seen` array**: `n + 1` extra marks. With `10^5` stops that is tiny, and the judge's memory limit is 256 MB, so this solution passes every test here. Be honest about that. The reason to learn the next method is not the judge; it is the interview question "now do it with `O(1)` extra memory", and the many places (a list you cannot change, a sequence of numbers with no array to mark, a huge function) where there is nowhere to put marks.

What if we refuse the array but keep the brute idea? Then for each new stop we must check "have I seen this before?" by walking again from `s`:

```python
k = 0
while cur != 0:
    walk k steps from s, compare each stop with cur
    if found: cur is the entry
    prev, cur, k = cur, nxt[cur], k + 1
```

The memory is `O(1)`, but the check at step `k` costs `k` moves. For a route of `10^5` stops that is about `10^5 · 10^5 / 2 = 5 · 10^9` moves. That is far too slow; our `anti` tests have such routes, and this idea gets **TLE**.

So we want both: `O(n)` time **and** `O(1)` memory. That is what two pointers at different speeds give us.

### Optimal

The method has three phases. We take them one at a time, each with a reason.

**Phase 1: is there a loop?** Put two pointers on `s`. Each round, `slow` moves 1 stop and `fast` moves 2 stops.

- If there is no loop, `fast` reaches the end first. Before each round we check that `fast` can make both moves: if `nxt[fast]` is `0`, or `nxt[nxt[fast]]` is `0`, the route ends within two stops, and we return `-1`.
- If there is a loop, `fast` enters it first and keeps going round. After `mu` rounds `slow` also stands on the loop. From then on, think of the loop as a circular track. Each round, `fast` gains exactly 1 stop on `slow`. So the gap (how far `fast` is behind `slow` along the track) goes down by 1 every round, and after at most `lam − 1` more rounds it is 0: they stand on the same stop.

> **Note:** "Can fast jump over slow without landing on it?" is the classic doubt. It cannot: the gap shrinks by exactly 1 per round, so it goes ..., 3, 2, 1, 0 and must hit 0. It never goes from 1 to −1.

**Phase 2: where does the loop start?** Here is the beautiful part. Say they met after `m` rounds, at a stop `k` steps past the entry (counting along the loop, `0 ≤ k < lam`). Now:

- `slow` walked `m` stops: `mu` to reach the entry, then `k` more. So `m = mu + k` (plus possibly whole laps, which change nothing below).
- `fast` walked `2m` stops and stands on the same stop. Two walks from `s` that end on the same loop stop differ by a whole number of laps: `2m − m = m` is a multiple of `lam`.

So `mu + k` is a multiple of `lam`. Read it as: **walking `mu` more stops from the meeting point gets you exactly to the entry**, because you are `k` past the entry, and `k + mu` is a whole number of laps.

That gives the trick. Put `slow` back on `s`, leave `fast` on the meeting stop, and move **both by 1**. After `mu` moves, `slow` has walked the tail and stands on the entry, and `fast` has walked `mu` stops round the loop and also stands on the entry. They meet there, and nowhere earlier: before `mu` moves, `slow` is still on the tail and `fast` is on the loop.

What if `mu = 0`, so the start is on the loop? Then `m = k` plus whole laps, and `m` is a multiple of `lam`, so `k = 0`: they met **at `s` itself**. Phase 2 resets `slow` to `s`, finds `slow == fast` at once, does zero moves and returns `s`. The formula covers this case with no special code.

**Phase 3: the closer.** Now we know the entry `e`. Walk from `e` along the loop until the next stop is `e` again:

```python
cur = entry
while nxt[cur] != entry:
    cur = nxt[cur]
```

This walks at most `lam − 1` stops and stays on the loop the whole time, so it can never pick a tail stop or a stop off the route. For a loop of one stop, `nxt[e] == e` at once and the closer is `e`.

Let's put the whole argument in one table of distances, counted in stops walked from `s`:

```text
pointer          walked     where it stands
slow, phase 1    m          entry + k   (m = mu + k + some laps)
fast, phase 1    2m         entry + k   (the same stop)
difference       m          whole laps, so m = multiple of lam
slow, phase 2    mu more    entry       (end of the tail)
fast, phase 2    mu more    entry + k + mu = entry + (whole laps) = entry
```

Every line is one sentence of the proof. If you can rebuild this table from memory, you can rebuild the algorithm in any interview.

Let's run all three phases by hand on route 1 of the first sample: `s = 2`, `nxt[1..7] = 7 5 1 1 1 0 4`. Here `mu = 2`, `lam = 3`.

```text
Phase 1        slow   fast   check before the round
start            2      2
round 1          5      1    nxt[2] = 5, nxt[5] = 1, both non-zero
round 2          1      4    nxt[1] = 7, nxt[7] = 4
round 3          7      7    nxt[4] = 1, nxt[1] = 7   -> they meet at 7

Phase 2        slow   fast
reset            2      7
move 1           5      4
move 2           1      1    -> entry = 1

Phase 3        cur    nxt[cur]
                 1      7
                 7      4
                 4      1    -> nxt[4] == entry, closer = 4
```

Check the proof on it: they met after `m = 3` rounds; 3 is a multiple of `lam = 3`. The meeting stop 7 is `k = 1` step past the entry. `mu + k = 2 + 1 = 3`, a whole lap. Phase 2 took exactly `mu = 2` moves.

Now the case that breaks most hand-made tricks: route 2 of the second sample, `s = 3`, `nxt[1..4] = 3 4 2 3`, so the route is `3 → 2 → 4 → 3`, with `mu = 0` and `lam = 3`.

```text
Phase 1        slow   fast
start            3      3
round 1          2      4
round 2          4      2
round 3          3      3    -> they meet at 3, the start itself

Phase 2        slow   fast
reset            3      3    -> already equal: entry = 3, zero moves

Phase 3        cur    nxt[cur]
                 3      2
                 2      4
                 4      3    -> closer = 4
```

The meeting happened after exactly `lam = 3` rounds, at `s`, just as the algebra said. Stop 1 also points at stop 3, but phase 3 never looks at stop 1, because it only walks the loop.

**Why speed 2 and not 3?** With speeds 1 and 2 the gap changes by exactly 1 each round, so it must pass through 0. With speeds 1 and 3 the gap changes by 2 each round. On a loop of 4 stops with a gap of 1, the gap goes 1, 3, 1, 3, … and never reaches 0: the pointers circle for ever and never meet. Even where they do meet, the phase 2 equation becomes "`2m` is a multiple of `lam`", which no longer says "walk `mu` from the meeting point". Speeds 1 and 2 are the simplest pair that makes both phases true and easy to prove.

**One more idea we reject: marking by changing the input.** Some learners save memory by writing a mark into the list itself, for example setting `nxt[cur] = -nxt[cur]` when they pass a stop, and undoing it at the end. It is `O(1)` extra memory, but it changes data that is not ours. In real code the list may be shared with other parts of the program, or be read-only, or be read by another thread at the same time. Interviewers treat "I will modify the list" as a different, weaker answer. Floyd only reads.

Now three wrong turns that real learners take. Each one teaches something.

**Wrong turn 1: "they met, so that is the entry".** On route 1 they meet at stop 7, but the entry is 1. The meeting point is wherever the gap hit 0, which depends on `mu` and `lam`; it is the entry only by luck (for example when `mu = 0`). **Lesson: phase 1 answers "is there a loop?", not "where".**

**Wrong turn 2: get the closer in phase 2.** A popular trick for "remove the loop" moves both pointers while `nxt[slow] != nxt[fast]`, so that it stops one step early: `nxt[slow]` is the entry and `fast` is the closer.

```python
slow = s
while nxt[slow] != nxt[fast]:
    slow, fast = nxt[slow], nxt[fast]
entry, closer = nxt[slow], fast
```

When `mu > 0` this works, because `slow` stops on the last tail stop and `fast` on the closer. But when `mu = 0` we showed they meet at `s`, so `slow == fast` before the loop even starts, the condition is false at once, and it prints `nxt[s]` and `s`. On the second sample's route `3 → 2 → 4 → 3` it prints `2 3` instead of `3 4`. **Lesson: a trick that "stops one early" has no "early" when the distance is 0. Test the `mu = 0` case on purpose.**

**Wrong turn 3: find the closer by searching the array.** "The closer is the stop with `nxt[i] == entry`, so scan `i = 1 … n`." On route 1, stops 3, 4 and 5 all point to 1, and the scan finds 3 first. Stop 3 is not even on the route, and stop 5 is the last tail stop. **Lesson: "points at the entry" is not enough; the closer must be on the loop, so find it by walking the loop.**

> **Note:** Mistakes you make and then fix are remembered far longer than rules you only read. Try each wrong turn on the samples by hand before you look at the code; that small struggle is what makes the right version stick.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does phase 1 check **both** `nxt[fast]` and `nxt[nxt[fast]]` before moving? Yes. Checking only `nxt[fast]` lets `fast` land on `0`, and then `nxt[0]` is read as a stop.
- Is the meeting test **after** the moves? Yes. At the start `slow == fast == s`, and testing first would report a loop on every route.
- Does phase 2 reset only `slow`, and move **both by 1**? Yes. Moving `fast` by 2 in phase 2 breaks the proof.
- Does the closer walk start from the entry and stay on the loop? Yes.
- Is a stop that points to itself handled? Phase 1 meets after one round, phase 2 returns it, the closer loop stops at once: `e e`.
- Do we read all `n` numbers even for stops off the route? Yes, or the next route would be read from the wrong place.

The input gives the list as an array, and our functions take that array. Judges read plain text, so a linked list always arrives as numbers; the array `nxt` **is** the list, with the stop numbers playing the role of addresses. In C++ you could build `struct Node { int id; Node* next; }` objects and run the same code with `slow = slow->next`; in Java, `slow = slow.next`. The array version is the same algorithm with `nxt[x]` in place of `x->next`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at how the gap between `slow` and `fast` closes in phase 1, and how phase 2 brings both pointers to stop 1 at the same moment.

[[visual:ring-road-dry-run]]

### What is the time complexity?

Phase 1 runs at most `mu + lam` rounds: `mu` rounds until `slow` is on the loop, then fewer than `lam` rounds to close the gap. Each round is `O(1)`. Phase 2 runs `mu` rounds, and phase 3 at most `lam` steps. With `mu + lam ≤ n`, the time complexity is `O(n)` per route and `O(sum of n)` overall, about `3 · 10^5` pointer moves at most.

### What is the space complexity?

Besides the input array, only `slow`, `fast` and `cur`: `O(1)` extra space. The brute force needs `O(n)` for the marks.

### Interesting observations

- Phase 1 never needs to know `mu` or `lam`; phase 2 never needs to know `k`. The proof uses them, the code does not.
- Phase 2 needs no special case for `mu = 0`: the algebra already puts the meeting point at `s`.
- The same three phases work for any "next" rule, not only for arrays. If each value decides the next value, as in `x → f(x)`, the sequence also has a tail and a loop. Later problems in this chapter use exactly that.
- The brute force with a `seen` array is perfectly good when memory is free. Choose the tool by the constraint, not by fashion.
- The number of rounds in phase 1 is always a multiple of `lam` and at most `mu + lam`. So phase 1 alone already tells you a multiple of the loop length, and phase 3 tells you the exact length.
- Both answers are stop **numbers**, never positions on the route. Stop 4 is the closer whether it is the 5th stop of the route or the 50th.

### Common mistakes

- Returning the meeting point as the entry.
- Checking `slow == fast` before the first move, which reports a loop at the start of every route.
- Checking only `nxt[fast] != 0`, so `fast` can step onto `0` and then read `nxt[0]`.
- Stopping phase 2 "one early" to get the closer; it fails when the route starts on the loop.
- Finding the closer by scanning the array for `nxt[i] == entry`.
- Forgetting to read the links of unreachable stops, which shifts the input for the next route.

### How to test your own version

Before you submit, test against the brute force. Write a tiny program that builds a route from three numbers: the tail length `mu`, the loop length `lam`, and the number of extra stops off the route. Shuffle the stop numbers, run both the brute force and your Floyd code, and compare. Try `mu = 0`, `lam = 1`, `mu = 0` with `lam = n`, and "no loop" on purpose, because those four shapes are where the bugs live. If the two programs agree on a few thousand random small routes, you can trust the fast one on big routes that no hand run could check.

### Edge cases our tests check

A single stop with and without a self-loop; two stops pointing at each other; routes that start on the loop (`mu = 0`) with long loops; self-loops at the end of long tails; stops off the route that point at the entry and have smaller numbers than the closer; loops that the bus never reaches; routes of even and odd length that end at the depot; 10,000 tiny routes; and one route of `10^5` stops, where re-walking from the start for every stop is too slow.

### Why the tests look the way they do

Each wrong idea above has a test aimed at it. Routes that start on the loop catch the "stop one early" trick. Routes with a tail of two or more stops catch "the meeting point is the entry", because the pointers then meet away from the entry. Stops with small numbers that point at the entry, from the tail or from outside the route, catch the array scan for the closer. And one route that passes all `10^5` stops catches the re-walk idea, which is correct but needs billions of moves. A solution that passes all of them has handled every shape a route can take: no loop, loop at the start, loop after a tail, and a loop of a single stop.

### Interview follow-ups

- "Remove the loop." Set `nxt[closer] = 0`. You already have the closer.
- "Return the loop length too." Count the steps of phase 3 and add 1. The next problem in this chapter, `parikrama-path-lengths`, asks for `mu` and `lam` directly.
- "Can you do it if you are not allowed to read the same node twice?" No method can find the entry without passing some stops more than once, so ask what the real limit is: usually it is memory, and Floyd uses `O(1)`.
- "Two lists that may join: where do they meet?" Same idea of equal walking distances; see `branch-lines-junction`.
- "A number game where each number decides the next." Floyd on `x → f(x)`; see `token-machine-repeat`.

**Reflection links a new idea to an old one: the `seen` array of the brute force remembers the past, while two pointers at different speeds turn the loop itself into the memory, and the distance equation `mu + k = whole laps` tells us where to look.**
