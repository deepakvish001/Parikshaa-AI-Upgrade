## Problem

**A line of students is a chain: `h` walks first and `next[i]` walks behind student `i` (`0` = nobody). Reverse the students at positions `l` to `r` by relinking, keep everyone else in place, and print the placards from the front.**

```text
Input                 Output
2                     5 31 40 26 12 7
6 4 2 5               9 8 4
12 40 7 5 31 26
6 5 0 1 3 2
3 2 1 3
9 4 8
0 3 1
```

The first line of students is `4 → 1 → 6 → 2 → 5 → 3`, and their placards read `5 12 26 40 31 7`. Positions 2 to 5 are students `1 6 2 5`. Turned around they are `5 2 6 1`, so the placards read `5 31 40 26 12 7`. The second line is `2 → 3 → 1` with placards `4 8 9`, and `l = 1`, `r = 3` turns the whole line around: `9 8 4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask: "Are `l` and `r` positions or node numbers?" and "Can `l` be 1?" Here they are positions, and yes, `l` can be 1. That second answer is the reason this problem needs a dummy node.

Let's break the statement into its **key parts**:

- The line is a **chain of links** from `h`. Student numbers are only names.
- `l` and `r` are **positions**, counted from the front, starting at `1`.
- Only the **stretch from `l` to `r`** turns around. The part before it and the part after it do not move.
- We must **relink**, not copy values into a new list.
- When `l = 1`, the **first student changes**. When `r = n`, there is **nothing after** the stretch.
- There are **many lines** in one input.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int reverseBetween(vector<int>& nxt, int n, int head, int l, int r) {
    // find the student just before position l
    // turn the arrows of positions l..r around
    // stitch both ends of the stretch back into the line
    // return the student who now walks first
}
```

What goes in: the links, the size, the first student, and the two positions. What comes out: the new first student. The links change inside `nxt`. The spare slot `nxt[n + 1]` is ours to use.

### Questions about the input

- Can `l` equal `r`? **Yes.** A stretch of one student does not change.
- Can `l` be `1`? **Yes.** Then the head changes.
- Can `r` be `n`? **Yes.** Then there is no student after the stretch.
- Can the whole line turn (`l = 1`, `r = n`)? **Yes.**
- Is the line `1, 2, 3, …`? **Not always.** Follow the links.
- How big? **At most `5 · 10^4` students over all lines, in up to `10^4` lines.**

### Questions about the output

- How many numbers per line? **Exactly `n`.** Nobody leaves the line.
- Placards or student numbers? **Placards**, `v[i]`.
- Can two outputs be right? **No.** The new line is fixed.

> **Note:** Three of those answers are three different traps: `l = 1` (the head changes), `r = n` (nothing to join at the back), and `l = r` (nothing changes). A good solution handles all three with the same lines of code and no `if`.

### Choosing what to store

The input is an **array pool**: student `i` is node `i`, `nxt[i]` is its arrow, `v[i]` is its data, and `0` is `null`. We will use four names, the same four as in the lesson:

- `before`: the student just before position `l`. Its arrow must point to the new start of the stretch.
- `first`: the student at position `l`. After the turn, it is the **last** student of the stretch.
- `prev` and `cur`: the usual reversal pair. After `r − l + 1` rounds, `prev` is the new start of the stretch and `cur` is the first student after it.

And one helper: a **dummy** node, which we put in the spare slot `n + 1`. It points to the head, so that there is always a node before position `l`, even when `l = 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
line 1 -> 2 -> 3 -> 4 -> 5, placards 10 20 30 40 50, l = 3, r = 3   ->  10 20 30 40 50
```

**Why this example?** A stretch of one student. Nothing changes. It checks that our stitches put the student back exactly where it was.

```text
line 3 -> 1 -> 4 -> 2, placards 7 6 3 2, l = 1, r = 2   ->  6 7 3 2
```

**Why this example?** Here `l = 1`, so there is nobody before the stretch, and the head changes from student 3 to student 1. Code without a dummy needs a special case here, and this is where it usually breaks.

```text
line 4 -> 1 -> 6 -> 2 -> 5 -> 3, placards 5 12 26 40 31 7, l = 2, r = 5   ->  5 31 40 26 12 7
```

**Why this example?** It has a student before the stretch (student 4) and a student after it (student 3), so both stitches matter. We will use it for the hand run.

Some observations:

- The part before position `l` is untouched, except for **one arrow**: the arrow of `before`, which must now point to the student at position `r`.
- The part after position `r` is fully untouched. Only the arrow **into** it changes: it now comes from the student at position `l`.
- Inside the stretch, every arrow turns, exactly as in a full reversal.
- So the job is: walk to `before`, run the reversal loop `r − l + 1` times, then fix two arrows. We call those two arrow fixes the **stitches**.

### Brute force

The simplest idea: copy the placards into a list in line order, reverse the slice, and print.

```python
order = []
cur = head
while cur != 0:
    order.append(v[cur])
    cur = nxt[cur]
order[l - 1:r] = order[l - 1:r][::-1]
```

It is correct and `O(n)`. It is our **checker**. But it changes no link. The chain in memory is still the old line. If the task is to change the line, this does not do it.

There is a slow way that does relink: for each position `p` from `l + 1` to `r`, walk from the head to position `p`, unlink that student, and insert it right after `before`. Each walk can be `n` steps, so the whole thing is `O(n · (r − l))`, which is `O(n^2)`, about `10^9` steps for one line of `5 · 10^4` students. We want one pass.

Here is a complexity check. Can we do better?

- To reach position `l` in a singly linked chain, we must walk `l − 1` steps. No way around that.
- Inside the stretch, every arrow must turn, so `r − l + 1` turns are needed.
- Two stitches are `O(1)`.

So `O(r)` work is the least we can do, and one pass from the head gives exactly that.

### Optimal

**Step 1: the dummy.** We set `nxt[dummy] = head`, where `dummy = n + 1`. Now the line is `dummy → h → …`, and position `p` is exactly `p` steps from the dummy. So the student before position `l` is `l − 1` steps from the dummy. When `l = 1`, that is 0 steps: `before` is the dummy itself. No special case.

Why not just an `if (l == 1)`? You can write one, and it works. But then the code has two paths: one where the new head is `prev` and the first stitch is skipped, and one where `head` stays and the first stitch is done. Two paths mean twice the places for a bug, and the `l = 1` path is the one that small hand tests often miss. The dummy turns both paths into one. The price is one spare slot, which the statement gives us for free.

**Step 2: walk.** `before = dummy`, then `l − 1` times `before = nxt[before]`. Then `first = nxt[before]`.

**Step 3: reverse the stretch.** Start with `prev = 0` and `cur = first`, and run the four lines `r − l + 1` times:

```text
after = nxt[cur];  nxt[cur] = prev;  prev = cur;  cur = after;
```

After the loop, `prev` is the student who was at position `r` (the new start of the stretch), and `cur` is the student who was at position `r + 1`, or `0` if `r = n`.

**Step 4: stitch.** Two arrows:

- `nxt[before] = prev`: the part in front now leads into the new start of the stretch.
- `nxt[first] = cur`: the old start of the stretch, now its end, leads into the part behind.

**Step 5: return `nxt[dummy]`.** If `l = 1`, the first stitch changed `nxt[dummy]` to the new first student. Otherwise it is still `head`. Either way, `nxt[dummy]` is right.

```python
def reverse_between(nxt, n, head, l, r):
    dummy = n + 1
    nxt[dummy] = head
    before = dummy
    for _ in range(l - 1):
        before = nxt[before]
    first = nxt[before]
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[before] = prev
    nxt[first] = cur
    return nxt[dummy]
```

Let's run the first line of sample 1 by hand. `next[1..6] = 6 5 0 1 3 2`, `head = 4`, `l = 2`, `r = 5`, so the line is `4 1 6 2 5 3`. The dummy is `7`, and `nxt[7] = 4`.

The walk takes `l − 1 = 1` step: `before = nxt[7] = 4`. Then `first = nxt[4] = 1`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      1    6                 nxt[1] = 0       1     6
2      6    2                 nxt[6] = 1       6     2
3      2    5                 nxt[2] = 6       2     5
4      5    3                 nxt[5] = 2       5     3
```

Now the stitches: `nxt[4] = 5` (before → new start) and `nxt[1] = 3` (old start → the rest). We return `nxt[7] = 4`. The walk is `4 → 5 → 2 → 6 → 1 → 3`, and the placards are `5 31 40 26 12 7`. It matches.

The second line: `2 → 3 → 1`, `l = 1`, `r = 3`. The dummy is `4`, `nxt[4] = 2`. The walk takes 0 steps, so `before = 4`, the dummy, and `first = 2`.

```text
round  cur  after  turn            prev  cur
1      2    3      nxt[2] = 0      2     3
2      3    1      nxt[3] = 2      3     1
3      1    0      nxt[1] = 3      1     0
```

Stitches: `nxt[4] = 1` and `nxt[2] = 0`. We return `nxt[4] = 1`, the new head. The walk is `1 → 3 → 2`, and the placards are `9 8 4`. The dummy took the place of "the student before the stretch", and the head change happened through it, with no special case.

And the `l = r` case, sample 2's first line with `l = r = 3`: `before` is the student at position 2, one round turns the arrow of `first` to `0`, then `nxt[before] = first` and `nxt[first] = cur` put back exactly the arrows that were there. Nothing changes, as it should.

> **Note:** The second stitch uses `first`, which we saved **before** the loop. During the loop `cur` moves past it and `prev` moves on, so nobody else remembers where the stretch began. Save the start of the stretch in its own variable.

Why is this always right? Before the loop, the line is `front → before → first … → back`. The loop is the full reversal loop run on the stretch, so after `r − l + 1` rounds, the stretch is reversed from `prev` back to `first`, and `cur` is the start of the back part. The front part never changed, except `before`'s arrow, and the back part never changed at all. The two stitches connect `before → prev` and `first → cur`, which is exactly the new line.

Now some wrong turns worth seeing.

**Wrong turn 1: no dummy, and return the old head.** Without a dummy, a learner handles "nobody before `l`" with an `if` around the first stitch, which is fine, but then returns `head`. When `l = 1` the old head is now at position `r`, so the printed line starts in the middle and loses the first `r − 1` students. On sample 1's second line that prints `4` instead of `9 8 4`. **Lesson: when the head can change, either use a dummy and return `dummy.next`, or return the new head explicitly.**

**Wrong turn 2: walking `l` steps instead of `l − 1`.** The walk lands `before` on position `l` itself, so the stretch `l + 1` to `r + 1` is reversed instead. On sample 1's first line that prints `5 12 7 31 40 26`. **Lesson: count steps on a tiny case. With the dummy, the node before position `p` is `p − 1` steps away.**

**Wrong turn 3: forgetting the second stitch.** Without `nxt[first] = cur`, the end of the stretch keeps the `0` it got in round 1, and everyone after position `r` disappears. On sample 1's first line that prints `5 31 40 26 12`. It passes whenever `r = n`, which is why tests with a back part are needed. **Lesson: a cut has two ends. After you reverse a block, stitch both of them.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `nxt[dummy]` point to `head` before the walk? Yes.
- Does the walk take exactly `l − 1` steps from the dummy? Yes.
- Is `first` saved before the loop? Yes.
- Does the loop run exactly `r − l + 1` times? Yes.
- Are both stitches there, `nxt[before] = prev` and `nxt[first] = cur`? Yes.
- Do we return `nxt[dummy]`, not `head`? Yes.
- Are the arrays allocated with `n + 2` slots, so the dummy fits? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in the four names and the two stitches.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one arrow turned inside the stretch; then a frame shows the stitches that tie the stretch back into the line.

[[visual:march-dry-run]]

### What is the time complexity?

The walk takes `l − 1` steps, the loop `r − l + 1` rounds, and the stitches `O(1)`. So changing the line is `O(r)`, which is at most `O(n)`. Reading and printing are `O(n)`. So the time complexity is `O(n)` per line, and `O(sum of n)`, at most `5 · 10^4`, for the whole input.

### What is the space complexity?

A handful of variables and one spare slot for the dummy: `O(1)` extra space. The brute force needed a list of all `n` placards.

### Interesting observations

- With `l = 1` and `r = n` this is the full reversal from the previous problem, plus two stitches that write the dummy and a `0`.
- With `l = 1` and any `r`, it is the "reverse the first `k`" job from the earlier chapter, with `k = r`. The dummy replaces the special join for the old head.
- The dummy never appears in the output. It is scaffolding: it exists so that "the node before position `l`" always exists.
- With real pointers you would write `Node dummy(0, head);` on the stack in C++, or `new Node(0, head)` in Java, and return `dummy.next`.
- Nothing after position `r` is ever read, except the one student `cur` lands on. So for a small `r` on a huge line, the work is tiny.

### Common mistakes

- Treating `l` and `r` as student numbers instead of positions.
- Walking `l` steps instead of `l − 1`.
- Forgetting to save `first` before the loop.
- Missing one of the two stitches.
- Returning `head` when `l = 1`.
- Allocating `n + 1` slots and then writing the dummy at `n + 1`: an out-of-bounds write.
- Running the loop `r − l` times, which leaves one student of the stretch in place.

### Testing against the brute force

The slice-and-reverse brute force is the natural partner for a stress test. Use shuffled lines, small values like `1` to `3`, and many tiny lines in one input. Mix every kind of stretch: `l = 1`, `r = n`, both, `l = r`, and random ones. The old-head bug shows only when `l = 1` and `r > 1`, the missing stitch only when `r < n`, and the extra step only when the stretch does not reach the end, so every kind must appear.

### Edge cases our tests check

One student, two students turned and not turned, the whole line, `l = 1` with `r < n`, `r = n` with `l > 1`, `l = r` at the front, middle and back, a straight line, equal placards, the largest placard `10^6`, `10^4` tiny lines in one input, and single lines of `5 · 10^4` students with long and short stretches.

### Interview follow-ups

- "Do it without the spare slot." Use a real dummy node, or keep a pointer to the link you must rewrite (`Node**` in C++), which is the head variable when `l = 1`.
- "Now many reversals, one after another." Each one is this function again on the changed line. If the stretches are long, the walk to `l` adds up; the next problems in this chapter look at that cost.
- "Reverse every block of `k`." Repeat steps 3 and 4 group after group, with `before` moving to the old `first` after each group.

**Reflection: to reverse a part of a chain, stand on the node before it (a dummy makes sure one exists), save the part's first node, run the usual loop, and stitch both ends.**
