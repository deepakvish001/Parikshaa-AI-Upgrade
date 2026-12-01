## Problem

**A parade line is a chain: `h` stands in front and `next[i]` stands behind cadet `i` (`0` = nobody). Cut it from the front into groups of `1`, `2`, `3`, … cadets. Reverse every full group; reverse a short last group only if its count is even. Do it by relinking and print the line.**

```text
Input                 Output
2                     4 1 7 2 6 3 5
7 4                   2 3 5 4 1
3 5 6 7 0 2 1
5 2
4 5 1 0 3
```

The first line is `4 7 1 3 6 2 5`. Its groups are `[4]`, `[7 1]`, `[3 6 2]`, and then a group that should have 4 cadets but has only `[5]`: one cadet, an odd count, so it stays. The result is `4 1 7 2 6 3 5`. The second line is `2 5 3 1 4`, with groups `[2]`, `[5 3]` and a short group `[1 4]` of 2 cadets, an even count, so it turns too: `2 3 5 4 1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** You have seen "reverse in groups of `k`" in the lesson, with the rule "a short last group stays". This problem changes two things on purpose: the group size grows, and the short last group has its own rule. Both are the kind of twist an interviewer adds to see whether you understand the loop or only remember it.

Let's break the statement into its **key parts**:

- The line is a **chain of links** from `h`. Cadet numbers are only names.
- Groups are cut **from the front**, with sizes `1, 2, 3, …`: group `s` has `s` cadets.
- Every **full** group is reversed. The group of size 1 is reversed too, which changes nothing.
- The **last** group may be **short**. It is reversed only if its count is **even**.
- The groups keep their places. Only the order inside each turned group changes.
- We must **relink**. Does the head change? Let's check.

That last point deserves care. The first group is `[h]` alone, and it never changes. So the head **never** changes in this problem! The first cadet stays first. That is a nice surprise, and a good reason to still use a dummy: the code is the same for every group, and we do not have to rely on that surprise.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int turnGroups(vector<int>& nxt, int n, int head) {
    // dummy in front; before = dummy; size = 1
    // while cadets remain after before:
    //     count up to size cadets
    //     if the group is short and odd: stop
    //     reverse that many, stitch both ends
    //     before = the group's new last cadet; size = size + 1
    // return nxt[dummy]
}
```

What goes in: the links, the size, and the first cadet. What comes out: the first cadet after the drill. The links change inside `nxt`, and the spare slot `nxt[n + 1]` holds the dummy.

### Questions about the input

- Can there be one cadet? **Yes.** One group of 1; nothing changes.
- Can every group be full? **Yes**, when `n` is `1`, `3`, `6`, `10`, `15`, …, a triangular number.
- How short can the last group be? **From 1 cadet up to one less than its size.**
- Is the line `1, 2, 3, …`? **Not always.** Follow the links.
- How big? **Up to `10^5` cadets in all, in up to `10^4` lines.**

### Questions about the output

- How many numbers per line? **Exactly `n`.**
- Can two outputs be right? **No.**
- Does the first cadet ever change? **No**, as we just saw. A good sanity check for the output.

> **Note:** A short group of 1 looks the same reversed or not. So a test whose short group has 1 cadet cannot tell "always reverse" from the right rule. Tests need short groups of 3, 5, … to catch that, and short groups of 2, 4, … to catch "never reverse".

### Choosing what to store

The input is an **array pool**: cadet `i` is node `i`, `nxt[i]` is its arrow, `0` is `null`, and slot `n + 1` is the dummy. Per group we use:

- `before`: the cadet just before the group (at first, the dummy);
- `size`: the size this group should have;
- `cnt`: how many cadets it really has (`cnt ≤ size`);
- `first`: the group's first cadet, which becomes its last after the turn;
- `prev`, `cur`, `after`: the reversal loop.

### How the groups fall

It helps to see, for small `n`, where the groups end. Take away 1, then 2, then 3, and so on, while the line still has that many cadets; what is left is the short group.

```text
n    full groups     short group   short group turns?
1    1               -             -
2    1               1             no (odd)
3    1 2             -             -
4    1 2             1             no (odd)
5    1 2             2             yes (even)
6    1 2 3           -             -
7    1 2 3           1             no (odd)
8    1 2 3           2             yes (even)
9    1 2 3           3             no (odd)
10   1 2 3 4         -             -
```

The full lengths `1, 3, 6, 10, 15, …` are the triangular numbers. Between two of them, the short group takes every size from 1 up to one less than the next group, so all three cases (no short group, short odd, short even) keep coming back. Our tests pick lengths from all three.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
line 1 2 3 4 5 6 7 8 9 10        ->  1 3 2 6 5 4 10 9 8 7
```

**Why this example?** Every group is full: sizes 1, 2, 3, 4 add up to 10. It is the plain version of the drill, with no short group at all, and it shows the shape of the answer: each block reversed in place.

```text
line 9 8 7 6 5 4 3 2 1           ->  9 7 8 4 5 6 3 2 1
```

**Why this example?** Nine cadets: groups of 1, 2, 3, and a short group of 3 where 4 were due. Three is odd, so `3 2 1` stays. Code that always reverses the last group prints `… 1 2 3` here.

```text
line 2 5 3 1 4                   ->  2 3 5 4 1
```

**Why this example?** Five cadets: groups of 1 and 2, then a short group of 2 where 3 were due. Two is even, so `1 4` turns into `4 1`. Code with the lesson's rule "a short last group stays" prints `… 1 4` here.

Some observations:

- We cannot know whether a group is short without **counting** it. So each group is: count, decide, turn.
- The counting walk and the turning walk cover the same cadets, so each cadet is visited a constant number of times.
- The number of groups is small: sizes `1 + 2 + … + g ≈ g^2 / 2`, so `g ≈ √(2n)`, about 447 for `10^5` cadets.
- After a group turns, its **old first** cadet is its **new last** cadet. That is where the next group hangs on.

### Brute force

**Idea 1: rebuild for every group.** For each group, walk the whole line into a list, reverse the group's slice if the rule says so, and write all `n` links back.

```python
order = []
cur = head
while cur != 0:
    order.append(cur)
    cur = nxt[cur]
cnt = min(size, n - start)
if cnt == size or cnt % 2 == 0:
    order[start:start + cnt] = order[start:start + cnt][::-1]
for a, b in zip(order, order[1:]):
    nxt[a] = b
nxt[order[-1]] = 0
```

It is correct. But it does two full passes per group. With about 447 groups on `10^5` cadets, that is about `9 · 10^7` steps. In C++ that would pass; in Python it takes many seconds, and our largest tests get **TLE**. It also wastes the one thing a chain is good at: changing a few arrows without touching the rest.

**Idea 2: walk from the head to each group.** Keep the chain, but for every group, walk from the head to the group's start, by position. Group `s` starts at position `1 + 2 + … + (s − 1)`, so the walks add up to about `g^3 / 6`: around `1.5 · 10^7` steps for `10^5` cadets. That one is not quite slow enough to fail, but it is wasted work: the previous group already ended exactly where this one starts.

**Idea 3: a list copy, cut and reversed.** Walk the line once into a list, cut the list into groups with slices, reverse the right ones, and print. That is `O(n)` and it is our **checker**. But it changes no link.

Here is a complexity check. Can we do better?

- Every cadet must be looked at, to know the order: `O(n)` is the least.
- Every cadet in a turned group must have its arrow changed once: also `O(n)` in total.
- If we never go back to the head, and each group starts where the previous one ended, the whole drill is one pass plus the counting.

### Optimal

Walk the groups one after another, keeping `before`, the cadet just before the current group.

**Step 0.** `dummy = n + 1`, `nxt[dummy] = head`, `before = dummy`, `size = 1`.

**Step 1: count.** Start `p = nxt[before]` and `cnt = 0`. While `p ≠ 0` and `cnt < size`: `cnt += 1`, `p = nxt[p]`. Now `cnt` is the real size of the group, and `p` is the first cadet after it.

**Step 2: decide.** If `cnt < size` and `cnt` is odd, this is a short group that keeps its order. Stop. (A short group is always the last one, because the line has run out.)

**Step 3: turn.** `first = nxt[before]`, `prev = 0`, `cur = first`, and `cnt` rounds of the usual four lines.

**Step 4: stitch.** `nxt[before] = prev` (the group's new first cadet) and `nxt[first] = cur` (the cadet after the group, or `0`).

**Step 5: move on.** `before = first`, because `first` is now the last cadet of the group. Then `size += 1`, and back to step 1 while `nxt[before] ≠ 0`.

When the loop ends, return `nxt[dummy]`.

```python
def turn_groups(nxt, n, head):
    dummy = n + 1
    nxt[dummy] = head
    before = dummy
    size = 1
    while nxt[before] != 0:
        cnt = 0
        p = nxt[before]
        while p != 0 and cnt < size:
            cnt += 1
            p = nxt[p]
        if cnt < size and cnt % 2 == 1:
            break
        first = nxt[before]
        prev = 0
        cur = first
        for _ in range(cnt):
            after = nxt[cur]
            nxt[cur] = prev
            prev = cur
            cur = after
        nxt[before] = prev
        nxt[first] = cur
        before = first
        size += 1
    return nxt[dummy]
```

Notice that the loop also ends on its own after a short **even** group: that group turns, `before` moves to its last cadet, whose arrow is `0`, and the `while` condition fails. Only the short **odd** group needs the explicit `break`.

Let's run the first line of sample 1 by hand. `next[1..7] = 3 5 6 7 0 2 1`, `head = 4`, so the line is `4 7 1 3 6 2 5`. The dummy is `8`, `nxt[8] = 4`.

```text
size  before  counted      cnt  rule        turn              stitches             new before
1     8       4            1    full        4                 nxt[8]=4, nxt[4]=7   4
2     4       7 1          2    full        7 1 -> 1 7        nxt[4]=1, nxt[7]=3   7
3     7       3 6 2        3    full        3 6 2 -> 2 6 3    nxt[7]=2, nxt[3]=5   3
4     3       5            1    short, odd  stop              -                    -
```

We return `nxt[8] = 4`. The walk is `4 → 1 → 7 → 2 → 6 → 3 → 5`, and we print `4 1 7 2 6 3 5`. It matches.

Look at the size 2 row closely. Before the turn, the chain is `4 → 7 → 1 → 3`. The loop runs two rounds: `nxt[7] = 0`, then `nxt[1] = 7`, leaving `prev = 1` and `cur = 3`. The stitches write `nxt[4] = 1` and `nxt[7] = 3`. Now the chain reads `4 → 1 → 7 → 3`, and cadet 7, which was the group's first, is its last and leads on to 3. That is why the next `before` is 7.

The second line: `next[1..5] = 4 5 1 0 3`, `head = 2`, the line `2 5 3 1 4`, dummy `6`.

```text
size  before  counted      cnt  rule         turn             stitches             new before
1     6       2            1    full         2                nxt[6]=2, nxt[2]=5   2
2     2       5 3          2    full         5 3 -> 3 5       nxt[2]=3, nxt[5]=1   5
3     5       1 4          2    short, even  1 4 -> 4 1       nxt[5]=4, nxt[1]=0   1
```

After size 3, `before = 1` and `nxt[1] = 0`, so the loop ends. We return 2, and the walk `2 → 3 → 5 → 4 → 1` prints `2 3 5 4 1`.

Now the third line of sample 2, `9 8 7 6 5 4 3 2 1`, which ends with a short odd group bigger than 1. The groups of 1, 2 and 3 turn: `9`, then `8 7` becomes `7 8`, then `6 5 4` becomes `4 5 6`. With `before` on cadet 6 (the old first of the size-3 group, now its last), the count for size 4 walks `3`, `2`, `1` and meets `0`: `cnt = 3`. Three is less than four and odd, so the loop stops and `3 2 1` keeps its order. The answer is `9 7 8 4 5 6 3 2 1`. This is the line that catches "always reverse", because a short group of 3 looks different when reversed.

> **Note:** In every line so far the first cadet stayed first, as we predicted. The dummy still earns its place: it gives the group of size 1 a `before` like every other group, so there is no special first round.

**A second way: count once.** You can also walk the whole line once to get `n`, and then work out the group sizes from `n` before touching any arrow: take away 1, 2, 3, … while the rest is at least the next size; what is left is the short group, and its parity tells you whether it turns. For `n = 14`: `14 − 1 − 2 − 3 − 4 = 4`, which is less than 5, so the short group has 4 cadets and turns. Then the drill needs no per-group count, only the reversal and the stitches. Both ways visit each cadet a constant number of times, so both are `O(n)`. We count per group because it needs no extra pass and works even when the length is not given.

Why is this always right? Before each round of the outer loop, this sentence is true: **from the dummy to `before`, every group so far has been handled by the rule, and from `nxt[before]` the rest of the line is untouched, in its old order; `size` is the size the next group should have.** At the start, nothing is handled and `size = 1`. A round counts the next group, and either stops (a short odd group, which stays as it is, so the sentence describes the final line) or turns that group in place, stitches it between `before` and the rest, and moves `before` to the group's last cadet with `size` one bigger. When nothing remains after `before`, the whole line is handled.

Now some wrong turns worth seeing.

**Wrong turn 1: always reverse the last group.** A learner reverses whatever `cnt` cadets are there, without the even check. Short groups of even size come out right, and so do short groups of 1. But on `9 8 7 6 5 4 3 2 1` the short group `3 2 1` turns into `1 2 3`. **Lesson: when a rule has a condition, write a test where the condition is false and the difference shows. A short group of 1 hides this bug.**

**Wrong turn 2: never reverse a short group.** The learner remembers the lesson's k-group rule, "a short last group stays", and stops at any short group. On `2 5 3 1 4` the group `1 4` should turn and does not. **Lesson: read the rule of this problem, not the one you remember. The same loop serves many rules.**

**Wrong turn 3: `before = prev`.** After turning a group, the learner moves `before` to `prev`. But `prev` is the group's **new first** cadet. The next group is then counted from the middle of the group just turned, and stitched in at the wrong place. On the first sample line it prints `4 1 6 5 2 7 3`. **Lesson: after a reversal, the old first node is the new last node. The next part always hangs on the last node.**

Let's see wrong turn 3 go wrong on the first sample line. Groups 1 and 2 are fine at first: after group 2 the chain is `4 → 1 → 7 → 3 → …`. But `before` moves to `prev = 1` instead of `first = 7`. The count for size 3 then starts at `nxt[1] = 7` and takes `7 3 6`, a "group" that mixes the end of group 2 with the start of group 3. Turning it and stitching it after cadet 1 breaks both groups, and the mistakes grow from there. The output `4 1 6 5 2 7 3` has every cadet once, so it looks plausible, which is why such bugs survive casual testing.

**Wrong turn 4: rebuild per group.** Idea 1. Correct and simple, and **TLE** in Python on `10^5` cadets. **Lesson: the work per group should depend on the group, not on the whole line.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `nxt[dummy]` point to `head`, with `before = dummy` and `size = 1`? Yes.
- Does the counting stop at `size` cadets or at the end of the line, whichever comes first? Yes.
- Is the stop condition exactly "short and odd"? Yes: `cnt < size` and `cnt % 2 == 1`.
- Does the reversal run `cnt` rounds, not `size`? Yes: a short even group has fewer than `size`.
- Are both stitches there? Yes.
- Does `before` move to `first`? Yes.
- Does `size` grow by one per group? Yes.
- Is the array `n + 2` long, for the dummy? Yes.

[[code-tabs]]

The function is one counting loop, one reversal loop, and two stitches, repeated. The care went into the rule and into where `before` moves.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is a group turned and stitched in; the frame at the end of the first line shows the short odd group that keeps its order.

[[visual:groups-dry-run]]

### What is the time complexity?

The counting walk visits each cadet once, plus one extra step per group to see where the group ends. The reversal turns each cadet's arrow at most once. Stitches are `O(1)` per group, and there are about `√(2n)` groups. So the time complexity is `O(n)` per line, and `O(sum of n)`, at most `10^5`, for the whole input. Idea 1 was `O(n · √n)`, about `9 · 10^7` steps on one long line.

### What is the space complexity?

A fixed number of names and one spare slot: `O(1)` extra space. Idea 1 and the checker needed a list of `n` cadets.

### Interesting observations

- The head never changes, because the first group has one cadet. The dummy is still worth it: it removes the special case for the first group, and the same code works if the first group size changes.
- The short group is decided by `n` alone. If you count the whole line first, you know in advance how big the last group is and whether it turns, and you can skip the per-group count. Both ways are `O(n)`; counting per group needs no extra pass and also works when you do not know `n`.
- With a fixed size `k` for every group and the rule "short stays", this is the classic k-group reversal. Only two lines differ: `size += 1` and the stop condition.
- After the reversal loop, `cur` is the same cadet as `p` from the counting loop: both are the first cadet after the group. The counting walk already found the place where the second stitch must point. You could stitch to `p` directly; we use `cur` so the reversal block reads exactly like the one in the lesson.
- Turning a group of size 1 does nothing but still runs one round and two stitches. That is harmless and keeps the loop uniform.
- The groups grow, so there are only about 447 of them for `10^5` cadets. Any `O(n)` work per group is affordable in C++ but not in Python, which is exactly what our timing tests show.

### Common mistakes

- Applying the lesson's rule (short group stays) instead of this problem's rule.
- Reversing every short group, odd or even.
- Reversing `size` cadets in a short group, walking past the end of the line.
- Moving `before` to `prev` instead of `first`.
- Starting `size` at 0 or 2, which shifts every group.
- Forgetting `nxt[first] = cur`, which cuts the line after the first group.
- Counting without the `cnt < size` bound, so the count runs to the end of the line every time: correct answers, but `O(n)` per group again.
- Checking `size % 2` instead of `cnt % 2` for the short group: the rule is about the cadets who are there, not the cadets who should be.
- Rebuilding or re-walking the line for every group.

### Testing against the brute force

The list-and-slices brute force is the natural partner for a stress test. Generate lengths of every kind: triangular lengths (all groups full), lengths that leave a short odd group, and lengths that leave a short even group. Make sure the short odd groups include sizes 3 and more, because a short group of 1 cannot reveal the "always reverse" bug. Shuffle the cadet numbers so a program that reads the order from the numbering fails.

### How the timing tests are built

Idea 1 does about `2n` steps per group. To make that visible, the timing tests use single lines of about `10^5` cadets, the most the input allows, so there are about 447 groups and about `9 · 10^7` steps. We give them each ending: all groups full, a short odd group and a short even group, so the same tests also check the rule at full size. A correct `O(n)` solution finishes them in well under a second in every language, including Python.

### Edge cases our tests check

One, two and three cadets, six and ten cadets (all groups full), four cadets (short group of 1), five and eight cadets (short groups of 2), nine cadets (short group of 3), fourteen cadets (short group of 4), fifteen cadets (five full groups), lines of 1 to 7 cadets in one input, a backwards line of eleven, `10^4` tiny lines, and single lines of about `10^5` cadets with full, short odd and short even endings.

### Interview follow-ups

- "Reverse only the groups at even positions." Keep a counter of groups; turn on even counts, and for the others only move `before` forward by `cnt`.
- "What if the short group should turn only when it is at least half of its size?" Change only the stop condition to `cnt < size and 2 * cnt < size`. Every rule of this kind lives in that one line.
- "Make the group sizes follow any given list." Replace `size += 1` with the next size from the list; the rest is unchanged.
- "Also print how many groups turned around." Add a counter in the loop; it is the number of full groups, plus one if the short group is even. With the table above you can even compute it from `n` alone.
- "Do it recursively." Handle one group and recurse on the rest. The depth is the number of groups, about `√(2n)`, which is small, so here recursion is safe, unlike a full recursive reversal of `10^5` nodes.

**Reflection: group reversal is always the same three moves, count, turn, stitch, so get the rule for the short group from the statement, and remember that after a turn the old first node is the new last, where the next group hangs on.**
