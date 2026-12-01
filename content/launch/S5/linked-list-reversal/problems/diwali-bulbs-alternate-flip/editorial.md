## Problem

**A string of bulbs is a chain from the plug end `h` (`next[i]` = the bulb after `i`, `0` = none). Cut it into groups of `k` from the plug end, flip groups 1, 3, 5, … by relinking, keep groups 2, 4, 6, …, let a short last group follow its turn, and print the new order.**

```text
Input                 Output
2                     8 2 6 1 4 7 5 3
8 3 6                 1
4 8 5 7 0 2 3 1
1 1 1
0
```

The first string is `6 2 8 1 4 7 3 5` with `k = 3`. Group 1, `6 2 8`, is flipped to `8 2 6`. Group 2, `1 4 7`, is kept. Group 3, `3 5`, has only two bulbs, but it is a flip turn, so it becomes `5 3`. The second string has one bulb.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about the last group first: "If the last group is short, is it flipped?" In the plain k-group problem the short group stays. Here it **follows its turn**. One sentence of the statement changes one line of the code, and it is the line most people copy from the problem they solved before.

Let's break the statement into its **key parts**:

- The string is a **chain of links**: `h` first, then `next` after `next`.
- Groups are cut **from the plug end**, `k` bulbs each.
- Odd-numbered groups are **flipped**; even-numbered groups are **kept**.
- A **short last group** is flipped if its number is odd and kept if it is even.
- Groups keep their **places** in the string.
- We must **relink**, not copy into a new list.
- The **plug end changes** (unless `k = 1`): the old `k`-th bulb comes first. This is important.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int flipAlternate(vector<int>& nxt, int head, int k) {
    // flip = true
    // for each group from the plug end:
    //     if flip: turn up to k arrows, fix both borders
    //     else:    walk over up to k bulbs
    //     flip = !flip
    // return the new plug-end bulb
}
```

We don't know every line yet. But we know what goes in (the links, the plug-end bulb, `k`) and what comes out (the new plug-end bulb). Every other change happens inside `nxt`.

### Questions about the input

- Can `k` be 1? **Yes.** Then a "flipped" group has one bulb, which does not change, so nothing changes.
- Can `k` be `n`? **Yes.** Then there is one group, a flip turn, and the whole string flips.
- Can the last group be short on a flip turn? **Yes.** Then it is flipped, however short.
- Can it be short on a keep turn? **Yes.** Then it stays.
- How big? **Up to `10^4` strings, `10^5` bulbs in total, and `k` up to `n`.**

### Questions about the output

- What do we print? **All `n` bulb numbers**, from the plug end.
- Can a bulb be dropped? **No.** Each line has `n` numbers.
- Can two answers be right? **No.** The new order is fully fixed.

> **Note:** Every answer above is a test. The short last group gives two different tests, one on each turn. A solution can be right on one and wrong on the other.

### Choosing what to store

The input is an **array pool**: bulb `i` is node `i`, `nxt[i]` is its arrow, and `0` is `null`. With real nodes, each bulb is a `Node` with one `next` pointer, and the steps are the same.

As in the k-group problem, slot `0` of `nxt` becomes a **dummy** in front of the plug end: `nxt[0] = head`. Then the first group also has a "bulb before it", and the front needs no special case.

We need these names:

- `group_prev`: the last bulb **before** the current group (the dummy at the start);
- `flip`: `true` on a flip turn, `false` on a keep turn;
- `first`: the first bulb of a flip group, before the flip;
- `prev`, `cur`, `after`: the three pointers of the reversal loop;
- `count`: how many bulbs of the current group we have handled.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
string 1 2 3 4 5 6, k = 1         ->  1 2 3 4 5 6
```

**Why this example?** Flipping a group of one bulb changes nothing, so the whole string stays. A good method needs no special case for it.

```text
string 7 6 5 4 3 2 1, k = 2       ->  6 7 5 4 2 3 1
```

**Why this example?** Pairs make the pattern easy to see: flip, keep, flip, and the short last group `1` is group 4, a keep turn, so it stays.

```text
string 6 2 8 1 4 7 3 5, k = 3     ->  8 2 6 1 4 7 5 3
```

**Why this example?** It has a flip, a keep, and a **short group on a flip turn**: `3 5` must become `5 3`. A solution that copies the "short group stays" rule fails exactly here. We will use it for the hand run.

Some observations:

- A flip turn is the same job as one group of the k-group problem: turn up to `k` arrows and fix two borders.
- A keep turn changes **no** arrow. We only need to walk `group_prev` over the group, so that the next flip knows the bulb before it.
- Because a short group is flipped too, we do **not** need to count a group before flipping it. We flip until we have done `k` bulbs or the string ends, whichever comes first.
- Every bulb is visited once: either turned or walked over. That is `O(n)`.

### Brute force

A direct way to flip a group, if you do not think of three pointers, is to take its bulbs from the back: find the **last** bulb of the group, hang it after the part already done, then find the last of the bulbs that are left, hang it next, and so on. On a singly linked chain, "find the last" means a walk from the group's first bulb every time.

```cpp
int tail = groupPrev;
int left = size;
int start = first;
while (left > 0) {
    int p = start;
    for (int step = 1; step < left; step++) p = nxt[p];
    nxt[tail] = p;
    tail = p;
    left--;
}
nxt[tail] = rest;
```

It is correct, and it uses `O(1)` memory. But a group of size `s` costs `(s − 1) + (s − 2) + … + 0`, about `s^2 / 2` steps. If `k` is about `n / 2 = 5 · 10^4`, the first group alone takes about `1.25 · 10^9` steps. Too slow.

Our **checker** is simpler still: walk the string into a list, flip blocks `0, 2, 4, …` of `k` items, keep blocks `1, 3, 5, …`, and print. It is `O(n)` but changes no link.

Here is a complexity check. Can we do better?

- Every bulb in a flip group must get a new arrow, and every bulb in a keep group must at least be passed over, because we must find where the next flip group starts. So `O(n)` is the least we can hope for.
- The three-pointer loop turns a whole group in one pass, `O(s)` for a group of size `s`. Walking over a keep group is `O(s)` too.

### Optimal

We go group by group with `group_prev` and the flag `flip`.

**A flip turn.** Let `first = nxt[group_prev]`. Run the reversal loop from `first`, with `prev = 0`, for as long as `cur != 0` and `count < k`:

```python
first = nxt[group_prev]
prev = 0
cur = first
count = 0
while cur != 0 and count < k:
    after = nxt[cur]
    nxt[cur] = prev
    prev = cur
    cur = after
    count += 1
nxt[group_prev] = prev
nxt[first] = cur
group_prev = first
```

After the loop, `prev` is the group's new first bulb (its old last), and `cur` is the first bulb **after** the group (or `0`). Two borders need fixing:

- the front border: the bulb before the group must lead into the new first: `nxt[group_prev] = prev`;
- the back border: the old first bulb, now the group's last, points to `0` from the first turn; it must lead on to the rest: `nxt[first] = cur`.

Then the old first bulb is the last bulb of the finished part: `group_prev = first`.

Notice the loop condition `cur != 0 and count < k`. If the string ends inside the group, `cur` becomes `0` early and the loop stops after fewer than `k` turns: the short group is flipped, as the rule wants, with no extra code.

**A keep turn.** No arrow changes. Walk `group_prev` forward over up to `k` bulbs:

```python
count = 0
while nxt[group_prev] != 0 and count < k:
    group_prev = nxt[group_prev]
    count += 1
```

Now `group_prev` is the last bulb of the kept group, which is exactly the "bulb before" the next group. A short kept group simply ends the walk early.

**The switch.** After each group, `flip = not flip`. The whole loop runs while `nxt[group_prev] != 0`, that is, while some bulb is left after the finished part.

```text
before:  [0] -> 6 -> 2 -> 8 -> 1 -> 4 -> 7 -> 3 -> 5 -> 0
        dummy  first      cur ends at 1
flip 1:  [0] -> 8 -> 2 -> 6 -> 1 -> 4 -> 7 -> 3 -> 5 -> 0
                         gp
keep 2:  [0] -> 8 -> 2 -> 6 -> 1 -> 4 -> 7 -> 3 -> 5 -> 0
                                        gp
flip 3:  [0] -> 8 -> 2 -> 6 -> 1 -> 4 -> 7 -> 5 -> 3 -> 0
                                                  gp
```

Let's run the first string of sample 1 by hand. `next[1..8] = 4 8 5 7 0 2 3 1`, `head = 6`, `k = 3`, so the string is `6 2 8 1 4 7 3 5`. We start with `nxt[0] = 6`, `group_prev = 0`, `flip = true`.

Group 1, a flip turn: `first = 6`, `prev = 0`, `cur = 6`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur  count
1      6    2                 nxt[6] = 0       6     2    1
2      2    8                 nxt[2] = 6       2     8    2
3      8    1                 nxt[8] = 2       8     1    3
joins: nxt[0] = 8 (front), nxt[6] = 1 (back); group_prev = 6
```

Group 2, a keep turn: `group_prev` walks `6 → 1 → 4 → 7`. Three bulbs, no arrow changed. Now `group_prev = 7`.

Group 3, a flip turn: `first = nxt[7] = 3`, `prev = 0`, `cur = 3`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur  count
1      3    5                 nxt[3] = 0       3     5    1
2      5    0                 nxt[5] = 3       5     0    2
joins: nxt[7] = 5 (front), nxt[3] = 0 (back); group_prev = 3
```

The loop stopped because `cur` became `0` after two turns: the short group was flipped. Now `flip` is `false`, and `nxt[3] = 0`, so the outer loop ends.

We return `nxt[0] = 8`. The walk is `8 → 2 → 6 → 1 → 4 → 7 → 5 → 3 → 0`, and we print `8 2 6 1 4 7 5 3`. It matches. The second string, one bulb with `k = 1`, flips onto itself: one turn sets `nxt[1] = 0`, the joins set `nxt[0] = 1` and `nxt[1] = 0`, and we print `1`.

Now sample 2's last string, `7 6 5 4 3 2 1` with `k = 2`: flip `7 6` to `6 7` (and `7` now leads to `5`), keep `5 4` (`group_prev` walks to `4`), flip `3 2` to `2 3` (and `4` now leads to `2`, `3` to `1`), and the short group `1` is group 4, a keep turn: `group_prev` walks onto it and the loop ends. We print `6 7 5 4 2 3 1`.

One more hand run, for the other kind of short group. Take the string `2 5 4 1 3` with `k = 3`, from our tests (`next[1..5] = 3 5 0 1 4`, `head = 2`). Group 1 is a flip turn: three turns set `nxt[2] = 0`, `nxt[5] = 2`, `nxt[4] = 5`, the loop stops with `count = 3` and `cur = 1`, and the joins set `nxt[0] = 4` and `nxt[2] = 1`. Group 2, `1 3`, is short and falls on a keep turn: `group_prev` walks from `2` to `1` and then to `3`, and stops because `nxt[3] = 0`. No arrow changed. We print `4 5 2 1 3`. The two short groups we have seen, `3 5` on a flip turn and `1 3` on a keep turn, were handled by the same two loops with no `if` for "short".

> **Note:** Here `prev` starts at `0`, and the back border is fixed after the loop with `nxt[first] = cur`. In the plain k-group problem we started `prev` at the bulb after the group instead. That needed a counting walk first, to find that bulb. Here we do not count, so we cannot know that bulb in advance; `cur` tells us at the end. Both ways are correct; each fits its own rule for the short group.

Why is this always right? Before each group, this sentence is true: **the bulbs from the dummy to `group_prev` are exactly the groups done so far, each flipped or kept according to its turn and linked in order; `nxt[group_prev]` is the first bulb of the next group, and from there the string is untouched; `flip` says the turn of that next group.** A flip turn takes the next `min(k, bulbs left)` bulbs, turns their arrows (so they are in the opposite order), hangs them after `group_prev` and hangs the untouched rest after them, then moves `group_prev` to the group's new last bulb. A keep turn changes nothing and moves `group_prev` over the same number of bulbs. In both cases the sentence holds one group further, and the flag switches with it. When nothing is left after `group_prev`, every group is done.

Compare the work with the plain k-group problem. There, each group cost a counting walk of `k` steps **and** `k` turns, so every bulb was visited about twice. Here a flip group costs only its turns, and a keep group only its walk: every bulb is visited about once. The counting walk was the price of the rule "a short group stays"; with the rule "a short group follows its turn", we do not pay it. A small change in the statement removed a whole loop.

What if `k` is large, say more than `n / 2`? Then there are at most two groups: a full flip group and a short keep group. The flip loop does `k` turns, the keep walk passes the remaining `n − k` bulbs, and the loop ends. If `k > n`, which our input never has, the first group would be the whole string and short, and the loop condition `cur != 0` would stop the flip at the end of the string: the whole string flipped, which is what "a short group follows its turn" says. So the code is safe even outside the constraints.

Now some wrong turns worth seeing.

**Wrong turn 1: the short flip group left alone.** If you solved "reverse in groups of `k`" first, it is natural to copy its code: count `k` bulbs, and if fewer are left, stop. Here that leaves `3 5` as it is, and the first sample prints `8 2 6 1 4 7 3 5`. It passes every test where the short group lands on a keep turn, or where `n` is a multiple of `k`. **Lesson: when a problem looks like one you solved, read its rule for the edge again; that is where the two problems differ.**

**Wrong turn 2: walking `k − 1` bulbs on a keep turn.** A loop `while count < k - 1`, often from thinking "`group_prev` already stands on one bulb", stops one bulb early. The last bulb of the kept group then becomes the first bulb of the next flip group. On `7 6 5 4 3 2 1` with `k = 2` the keep walk passes only `5`, so the next flip takes `4 3` and the line becomes `6 7 5 3 4 2 1`. **Lesson: `group_prev` stands on the bulb before the group, not on its first bulb; to pass a group of `k` you need `k` steps.**

**Wrong turn 3: forgetting the back join.** With `prev = 0`, the old first bulb points to `0` after the flip. Without `nxt[first] = cur`, everything after the first group disappears: the first sample prints `8 2 6`. **Lesson: when `prev` starts at `0`, the back border is always a separate line.**

**Wrong turn 4: switching the flag in the wrong place.** If `flip = not flip` sits inside the `if flip:` branch only, a keep turn never switches it back, and from the second group on every group is kept. If it sits in both branches **and** after them, it switches twice and never changes. **Lesson: one switch per group, after the branch, in one place.**

**Wrong turn 5: flipping by repeated walks.** It is the brute force: correct and simple, but `O(k^2)` per group. With `k` about `5 · 10^4` it does billions of steps. **Lesson: to reverse a stretch of a singly linked chain, turn the arrows in one pass; never fetch "the last one" again and again.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `nxt[0]` hold the head, does `group_prev` start at `0`, and does `flip` start as `true`? Yes.
- On a flip turn, does the loop stop on `cur == 0` **or** `count == k`? Yes.
- After the flip loop, do we set `nxt[group_prev] = prev`, then `nxt[first] = cur`, then `group_prev = first`? Yes.
- On a keep turn, does `group_prev` move `k` times (or until the string ends)? Yes.
- Is the flag switched exactly once per group? Yes.
- Do we return `nxt[0]`? Yes.

The C and JavaScript versions write the keep walk as a `for` loop; it is the same walk.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: a frame for each arrow turned, one for each flipped group joined in, and one for each bulb walked over on a keep turn.

[[visual:bulbs-dry-run]]

### What is the time complexity?

Every bulb is handled once: on a flip turn it gets one arrow turn, on a keep turn `group_prev` passes over it once. Each flip group adds two joins. Printing walks the string once. So the time complexity is `O(n)` per string, and `O(sum of n)`, at most `10^5`, for the whole input, whatever `k` is. The repeated-walk brute force was `O(n · k)`.

### What is the space complexity?

A handful of variables (`group_prev`, `flip`, `first`, `prev`, `cur`, `after`, `count`): `O(1)` extra space. The dummy uses slot `0`. The list checker needs `O(n)`.

### Interesting observations

- With `k = 1` every flip turns one arrow and joins it right back, and nothing changes; with `k = n` there is one flip turn and it is the full reversal.
- The kept groups are never written to. Only the links at the borders of flipped groups change.
- Reversing every **other** group is cheaper than reversing every group: about half the bulbs keep their arrows.
- The flag can be replaced by the group number: flip when it is odd. The flag is just that number's last bit.
- If the rule were "flip groups 2, 4, 6, …", only the first value of `flip` would change.
- The answer for a string depends only on the positions of its bulbs, not on their numbers. So a stress test can use the string `1 2 3 … n` in order and still find every bug, but shuffled strings are better: they catch code that confuses a bulb's number with its position.
- Every flipped group is joined twice (front and back), and every kept group not at all. So the number of links written is about `n / 2` turns plus two per flipped group: far fewer than `n` when `k` is large.
- With real nodes the flip turn reads `while (cur && count < k) { after = cur->next; cur->next = prev; prev = cur; cur = after; count++; } gp->next = prev; first->next = cur; gp = first;`.

### Common mistakes

- Leaving a short flip group unflipped (the rule of the plain k-group problem).
- Walking `k − 1` bulbs on a keep turn.
- Forgetting `nxt[first] = cur`, so the rest of the string is lost.
- Forgetting `nxt[group_prev] = prev`, so the bulbs of the flipped group are skipped.
- Switching the flag in only one branch, or twice.
- Moving `group_prev` to `prev` (the new first) instead of `first` (the new last) after a flip.
- Rebuilding groups with walks from their start, `O(k^2)` per group.
- Testing only with `n` a multiple of `2k`, where there is no short group at all, so both short-group rules look the same.

### Testing against the brute force

The list checker is a perfect stress partner. Generate shuffled strings with `n` from 1 to 30, and pick `k` so that every shape appears: `n` a multiple of `k`, a short last group on a flip turn (with at least two bulbs, or the flip changes nothing), a short last group on a keep turn, `k = 1`, `k = n`. The short-flip bug only shows in the second shape, and the off-by-one keep walk needs at least one keep turn followed by a flip turn, so `n ≥ 2k + 1`. For speed, one string of `10^5` bulbs with `k` about `n / 2` stops the repeated-walk solution.

When a stress test fails, shrink the input by hand before you debug. Almost every bug here shows on a string of at most `2k + 2` bulbs, and with `k = 2` that is six bulbs: small enough to draw. Draw the string as boxes and arrows, write the group number under each box, and mark which groups flip. Then run your code one group at a time and compare the arrows after each group with your drawing. The first group where they differ points at the bug: a wrong front border, a wrong back border, or a `group_prev` that stopped on the wrong bulb.

### Edge cases our tests check

One bulb; two bulbs with `k = 1` and `k = 2`; `k = n`; `k = n − 1`; a flip of two and a kept bulb; a short flip of one bulb; three full groups ending on a flip; a short group of two on a flip turn and one on a keep turn; the same string with `k = 1, 2, 3`; `10^4` short strings; and strings of `10^5` bulbs with `k = 1`, `k = n`, `k` about `n / 2`, and random `k`.

### Interview follow-ups

- "Flip groups 2, 4, 6 instead." Start with `flip = false`.
- "Flip each group of `k`, but keep groups of `m` in between." Use `k` on flip turns and `m` on keep turns; the code is the same with two sizes.
- "Group sizes grow: 1, 2, 3, …, and every group is flipped." Keep a size counter and use it in place of `k`; the borders are fixed in the same way.
- "Do it recursively." Flip the first group, skip the next, and call the function on the rest; hang the result after the kept group. The depth is about `n / (2k)`, which is fine for large `k` but too deep for `k = 1` and `10^5` bulbs in some languages.

**Reflection: reversing alternate groups is the k-group loop with a switch; what makes it right is reading the edge rule (a short group follows its turn), letting the loop condition handle it, and fixing both borders of every flipped group.**
