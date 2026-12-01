## Problem

**`n` friends sit in a circle. In round `i`, the count starts at the friend whose turn it is (he says 1), and the friend who says `k_i` leaves; the next round starts at the friend after him. Print the order in which the friends leave.**

```text
Input              Output
7                  3 1 7 4 5 6 2
3 5 10 2 7 1 4
```

Round 1 counts 3 from friend 1 and reaches friend 3. Round 2 starts at friend 4; with 6 friends left, chit 5 lands on friend 1. Round 3 starts at friend 2; with 5 friends left, chit 10 is the same as chit 5 and lands on friend 7. Then 4, 5 and 6 leave, and friend 2 is the winner.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three questions matter most: "does the starting friend count as 1?", "where does the next round start?" and "how big can a chit be?"

Let's break the statement into its **key parts**:

- The friends form a **circle**, in seat order `1, 2, ..., n`, and the circle **shrinks** by one friend every round.
- The friend whose turn it is says **1**, so chit `k` lands `k - 1` places to his right.
- The chit is **different every round**: `k_1, k_2, ..., k_n`.
- The next round starts at the friend **right after** the one who left.
- We print **all** `n` friends in the order they leave; the last is the winner.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> leaveOrder(int n, const vector<long long>& chits) {
    // build the circle
    // for each round: find the leaver, remove him, move the start
}
```

We don't know every line yet. But we know there is one round per chit, and each round does three things: find, remove, move on.

### Questions about the input

- Can `n` be 1? **Yes.** The only friend leaves in round 1 and is the winner.
- Can a chit be 1? **Yes.** Then the friend who starts the count leaves.
- How big can a chit be? **Up to 10^9**, far more than the friends in the circle.
- How many friends? **Up to 6 · 10^4.**
- Is there a promise about the chits? **Yes**: walking the shorter way, the total walk is at most `2 · 10^6` steps.

### Questions about a round

- Does the count go right or left? **Right**, along `next`.
- If the chit is bigger than the circle, do we go round again? **Yes**, as many times as needed.
- After a friend leaves, who says 1 next? **The friend right after him.**
- Does the last round matter? **Yes**: with 1 friend left, any chit lands on him, and he is printed last.

### Questions about the output

- One line? **Yes**, `n` numbers separated by spaces.
- Can a friend appear twice? **No.** Each friend leaves exactly once.

> **Note:** "Walking the shorter way" is the hidden idea of this problem. The statement hints at it, and the promise on the total walk only holds if you use it. A solution that always walks to the right is correct but can be far too slow.

Let's say the task once more in our own words: **"`n` times: reduce the chit to the circle we have now, find that friend from the current starter, take him out, and let his right neighbour start the next count."** If an explanation of a simulation fits in one sentence like this, the code usually fits in a few lines.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write the circle in seat order and mark the friend who says 1 with brackets.

```text
circle [1] 2 3 4 5    chit 2    count: 1 says 1, 2 says 2    -> 2 leaves
circle 1 [3] 4 5      chit 2    count: 3 says 1, 4 says 2    -> 4 leaves
```

**Why this example?** It fixes the counting rule: the starting friend says 1, so chit 2 is **one** place to the right, not two. And the next round starts right after the friend who left.

```text
circle [1] 2 3 4 5    chit 13   13 - 1 = 12 places right; 12 mod 5 = 2   -> 3 leaves
```

**Why this example?** The chit is bigger than the circle. Twelve places to the right on a circle of 5 is two full rounds plus 2 places. Only `(k - 1) mod r` matters.

```text
circle [1] 2 3 4 5 6 7 8 9 10    chit 10   9 places right = 1 place left   -> 10 leaves
```

**Why this example?** Walking 9 places to the right reaches friend 10. But friend 10 sits **right next to** friend 1, on his left. On a circle, `m` places right is the same seat as `r - m` places left. Here that is 1 step instead of 9.

We will use the first sample for the hand run: it has a short walk right, two short walks left, a chit bigger than the circle, and chits that make the starting friend leave.

Some observations:

- Each round needs three things: the friend `m = (k - 1) mod r` places to the right of the start, removing him, and the friend after him.
- On a circle of `r` friends, the same seat is `m` places right **and** `r - m` places left. The shorter of the two is at most `r / 2`.
- Removing a friend from the middle of a row is expensive in an array but O(1) in a linked list, if we hold the node.
- To walk **left**, every node needs a link to the friend on its left. So the list must be **doubly** linked. To go round and round, it must be **circular**.

### Building the circle

Before the first round we fill the two arrays. Friend `p` has `p + 1` on his right and `p - 1` on his left, except at the ends of the numbering, where the circle closes: friend `n` has friend 1 on his right, and friend 1 has friend `n` on his left. Two formulas cover all cases:

```python
nxt[p] = p % n + 1          # n -> 1, every other p -> p + 1
prv[p] = (p - 2) % n + 1    # 1 -> n, every other p -> p - 1
```

Check them on the ends. For `p = n`, `n % n + 1 = 1`. For `p = 1`, `(1 - 2) % n + 1 = (-1) % n + 1`, which in Python is `n - 1 + 1 = n`. In C, C++, Java and JavaScript, `%` of a negative number is negative, so those versions write `(p - 2 + n) % n + 1` instead. For `n = 1` both formulas give 1: the only friend is his own neighbour on both sides, a circle of one.

### Brute force

The most direct idea is a Python list of the friends still in the circle, in seat order, and the index `start` of the friend who says 1:

```python
alive = list(range(1, n + 1))
start = 0
for k in chits:
    idx = (start + k - 1) % len(alive)
    order.append(alive.pop(idx))
    start = idx % len(alive) if alive else 0
```

After the pop, the friend who was right after the leaver slides into index `idx`, so the next round starts at `idx` (wrapped round to 0 if the leaver was the last in the list). This is correct, and the index arithmetic is O(1). The cost is `pop(idx)`: it shifts every entry after `idx`, up to `n` of them. Over `n` rounds that is about `n² / 2` shifts, `1.8 · 10^9` for `n = 6 · 10^4`. Python's `pop` shifts in fast C code, but it is still a quadratic idea. And a learner who rebuilds the list each round, as in `alive = [p for p in alive if p != victim]`, pays that quadratic cost in slow Python steps.

### Better: a circular list, walking right

Let's keep the circle as a **circular linked list**: `nxt[p]` is the friend on `p`'s right. We hold a pointer `cur`, the friend who says 1. A round:

1. `m = (k - 1) % r`.
2. Walk `m` steps: `cur = nxt[cur]`, `m` times.
3. `cur` leaves. Unlink him, and set `cur` to the friend after him.
4. `r = r - 1`.

Removal is O(1) now. But the walk is `m` steps, and `m` can be as big as `r - 1`. If the chits keep landing just to the **left** of the starting friend, every round walks almost the whole circle: about `n² / 2` steps again. Our anti tests do exactly that.

### Optimal

Make the list **doubly linked** as well: `prv[p]` is the friend on `p`'s left. Now each round can walk either way:

- if `m ≤ r - m`: walk `m` steps right with `nxt`;
- else: walk `r - m` steps left with `prv`.

Both walks end on the same friend. Then unlink him in O(1):

```python
before = prv[victim]
after = nxt[victim]
nxt[before] = after
prv[after] = before
cur = after
```

The promise says the sum of `min(m, r - m)` over all rounds is at most `2 · 10^6`. That is exactly the total walk of this solution, so it is fast no matter how big the chits are.

Why is "m right" the same seat as "r - m left"? Number the seats from the starting friend: he is at place 0, the friend on his right at place 1, and so on up to place `r - 1`, the friend on his left. Walking right `m` places reaches place `m`. Walking left one place from place 0 reaches place `r - 1`; walking left `j` places reaches place `r - j`. With `j = r - m`, that is place `m`. The two walks meet.

> **Note:** A circular list needs no sentinels here. No node is ever "the first" or "the last", and every friend always has two real neighbours, even when only one friend is left: then `nxt[p] = prv[p] = p`, and unlinking him changes nothing that is used later.

### The unlink, then a hand run

Removing the leaver is five short lines, and here any order of them is safe, because we saved both neighbours first. Picture friends `a`, `v`, `b` in a row, with `v` leaving:

```text
before:   a <-> v <-> b
nxt[a] = b:   a -> b, but b still points back at v
prv[b] = a:   a <-> b   (v is out of the circle)
```

We do **not** clear `nxt[v]` or `prv[v]`. Nobody can reach `v` any more, because no link points at him; his own outgoing links are harmless. Then `cur = b`: friend `b` says 1 in the next round. When only one friend is left, `a`, `v` and `b` are all the same friend, and the two writes just set his links to himself again, which changes nothing.

Let's run the first sample by hand. Seats `1..7`, `cur = 1`.

```text
round  r  chit  m = (k-1) mod r  r - m  walk            leaver  next cur
1      7  3     2                5      2 right: 1->2->3   3      4
2      6  5     4                2      2 left:  4->2->1   1      2
3      5  10    4                1      1 left:  2->7      7      2
4      4  2     1                3      1 right: 2->4      4      5
5      3  7     0                3      0 steps            5      6
6      2  1     0                2      0 steps            6      2
7      1  4     0                1      0 steps            2      -
```

A few rows need a closer look.

- **Round 2.** After friend 3 left, the circle is `1 2 4 5 6 7`. Counting starts at 4: four places right is `5, 6, 7, 1`. Two places left from 4 is `2, 1`. Same friend, half the walk.
- **Round 3.** The circle is `2 4 5 6 7`, start at 2. Chit 10 is `9 mod 5 = 4` places right; one place left of 2 is 7, because 1 has left and 7 now sits next to 2.
- **Round 4.** Start at 2 again: after 7 left, the friend after 7 is 2. One place right of 2 is 4 (3 left long ago).
- **Rounds 5 to 7.** Each `m` is 0, so the friend who starts the count is the one who leaves.

The order is `3 1 7 4 5 6 2`, the same as expected. The walks were 2, 2, 1, 1, 0, 0, 0 steps: 6 in total. A walk-right-only version would take 2, 4, 4, 1, 0, 0, 0: 11 steps.

Let's check the second sample too, because its chits are huge:

```text
round  r  chit         m  r - m  walk           leaver  next cur
1      5  1000000000   4  1      1 left: 1->5      5       1
2      4  5            0  4      0 steps           1       2
3      3  6            2  1      1 left: 2->4      4       2
4      2  999999999    0  2      0 steps           2       3
5      1  1            0  1      0 steps           3       -
```

`999999999 mod 5 = 4`, so round 1 is one step left, to friend 5. The order `5 1 4 2 3` matches. Nobody walked `10^9` steps; nobody even walked two.

One more hand run, on a case that looks scary for a walk-right solution: six friends and the chits `6 5 4 3 2 1`. In every round the chit equals the number of friends left, so `m = r - 1`: the leaver is the friend just to the **left** of the starting friend.

```text
round  r  chit  m  walk           leaver  next cur
1      6  6     5  1 left: 1->6      6       1
2      5  5     4  1 left: 1->5      5       1
3      4  4     3  1 left: 1->4      4       1
4      3  3     2  1 left: 1->3      3       1
5      2  2     1  1 right: 1->2     2       1
6      1  1     0  0 steps           1       -
```

Friend 1 starts every round, and the friends leave in the order `6 5 4 3 2 1`. The shorter-way walk costs 5 steps in total. Walking right only would cost `5 + 4 + 3 + 2 + 1 = 15` steps; on `6 · 10^4` friends the same pattern costs about `1.8 · 10^9` steps. In round 5, `m = 1` and `r - m = 1` are equal; our rule `m <= r - m` picks the right walk, and either choice is fine.

### Wrong turns

A wrong turn worth seeing: "the chit is reduced modulo the size of the circle, and the circle has `n` friends".

```java
long m = (k - 1) % n;     // n never changes
```

In round 1 it is right. From round 2 on the circle has fewer friends, and `(k - 1) mod n` is no longer the right number of places. On the first sample, round 3 has 5 friends and chit 10: `9 mod 7 = 2`, but the right value is `9 mod 5 = 4`. The walk lands on friend 5 instead of friend 7. **Lesson: the circle shrinks; every modulo must use the size it has now.**

A second wrong turn is about where the next round starts:

```python
cur = before    # should be: cur = after
```

The links are updated correctly, but the count starts one seat early. On the first sample, round 2 would start at friend 2 instead of friend 4, and from there every answer shifts. **Lesson: after removing a node, decide which neighbour the story continues from, and say it in a comment.**

The third wrong turn is the slow one: walking right only. It prints the right answers. On tests where the chits land just to the left of the starting friend, each round walks nearly the full circle. With `n = 6 · 10^4`, that is about `1.8 · 10^9` steps, which runs out of time even in C++.

The fourth is the rebuild: `alive = [p for p in alive if p != victim]`. It is correct and easy to trust, but it is `O(r)` Python work per round.

### Can a singly list walk left?

A curious learner may ask: on a circular **singly** list, isn't "one step left" just "`r - 1` steps right"? It is, and that is exactly the problem. Without `prv`, the only way to reach the friend on the left is to go all the way round. The seat is the same; the cost is not. The second arrow does not give us any seat we could not reach before. It gives us a **cheaper road** to the seats that are close on the left. That is the whole reason this problem asks for a doubly list.

### Checking your own solution

Simulations like this one are easy to get almost right. A good habit is a **stress test**: write the brute force (the array with `pop`), generate many small random cases (say `n` from 1 to 8 and chits from 1 to 20), and compare the two outputs. Most of the wrong turns above show up within a few hundred random cases: the modulo by `n` on the first case with a chit bigger than the circle, the restart-before on almost any case with `n ≥ 3`. Small random tests are cheap, and they find bugs that hand runs miss because we tend to pick "nice" examples by hand.

### Why the promise is needed

Is "walk the shorter way" always fast? No. If every chit landed on the seat **opposite** the starting friend, both walks would be `r / 2` steps, and all rounds together would cost about `n² / 4` steps. The promise in the constraints rules that out: the chits in the tests keep `Σ min(m, r - m) ≤ 2 · 10^6`. Without such a promise, a list alone cannot do it; you would need a tree that finds "the `m`-th friend still in the circle" in `O(log n)`, as in the follow-ups below. In this chapter, the point is to see that a second arrow turns a long walk into a short one.

### How the tests use the promise

The large tests are built round by round. For each round the test maker first picks a short distance `x` and a side, then sets `m = x` (land `x` places right) or `m = r - 1 - x` (land `x + 1` places left), and finally writes the chit as `m + 1 + r · j` for a random `j`, so that most chits are huge even though the walk is short. The anti tests pick the left side every time: for a walk-right solution, each of those rounds is almost a full circle. The sum of the short walks is checked to stay within `2 · 10^6`, so your solution can trust the promise completely; it never needs a fallback.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `nxt[n] = 1` and `prv[1] = n`, so the list is circular? Yes.
- Is `m` computed with the **current** `r`, not `n`? Yes.
- Do we compare `m` with `r - m` and walk the shorter way? Yes.
- Does the next round start at `after`, the friend right of the leaver? Yes.
- Do we decrease `r` after each round? Yes.
- Is `k` stored in a type that holds `10^9`? Yes; `k - 1` and `m` fit in 32 bits, but we use 64-bit types to be safe in C, C++ and Java.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, round by round: each frame shows the chit, the reduced value `m`, which way the code walks and how far, and who leaves.

[[visual:antakshari-dry-run]]

### What is the time complexity?

Building the circle is `O(n)`. Each round does one `%`, a walk of `min(m, r - m)` steps and an O(1) unlink. The time complexity is `O(n + Σ min(m_i, r - m_i))`, which the promise keeps at most about `6 · 10^4 + 2 · 10^6` steps.

Compare the other ideas on the anti tests, where the chits land just left of the start:

- array with `pop`: about `n² / 2 = 1.8 · 10^9` shifts;
- circular list, walking right only: about `1.8 · 10^9` steps;
- circular doubly list, shorter way: at most `2 · 10^6` steps.

In seconds: the shorter-way walk takes a few milliseconds in C++ and well under a second in Python. The two quadratic ideas need several seconds in C++ and many minutes in Python on the same input.

### What is the space complexity?

Two arrays of size `n + 1` and the answer: `O(n)`.

### Interesting observations

- The walks are short on average, but a single round can still walk up to `r / 2` steps; the promise is about the total, not about each round.

- With every chit equal to 2, this is the classic elimination circle of the lesson. With a different chit each round, there is no neat formula for the winner, so we simulate.
- The friend who starts the count leaves when `m = 0`, that is when `k` is a multiple of `r` plus 1.
- The chit's size never matters, only `(k - 1) mod r`. A chit of `10^9` costs the same as a chit of 3.
- JavaScript numbers are exact up to `2^53`, so `k - 1` and the `%` are safe there too; C and C++ read the chits as `long long` only to be safe if the limits grow.
- The doubly list is used here for a different reason than in most problems: not for O(1) delete (a singly circular list can delete in O(1) if you walk with a "previous" pointer), but for walking **left**.

### Common mistakes

- Reducing the chit modulo `n` instead of the friends left.
- Counting the starting friend as 0 instead of 1 (walking `k` steps instead of `k - 1`).
- Starting the next round at the friend before the leaver, or at the leaver's old seat.
- Walking only to the right, which is correct but too slow on the anti tests.
- Rebuilding an array of the friends still in the circle every round.
- Mixing up the two neighbours when walking left: walking left uses `prv`, and after the unlink the next start is still `nxt[victim]`, on the right.
- Forgetting that with one friend left, `nxt[p] = prv[p] = p`; code that assumes two different neighbours can break there.

### Edge cases our tests check

`n = 1` with chits 1 and `10^9`, `n = 2`, chits equal to the friends left (the friend on the left of the starter leaves), chits of 1 (the order is `1, 2, ..., n`), chits one more than the friends left (the starter leaves), every-second-friend rounds, chits that are several full rounds, and `6 · 10^4` friends with walks mostly to the left.

### Interview follow-ups

- "Drop the promise: the chits are any numbers." Use a Fenwick tree over the seats, with 1 for a friend still in the circle. "The friend `m` places right of the start" becomes "the `j`-th friend still present", which a Fenwick tree finds in `O(log n)` with a binary-lifting walk. Total `O(n log n)`.
- "Print only the winner." You still need the whole simulation, because the chits change; with one fixed chit there is a well-known recurrence for the winner.
- "Some chits say 'count to the left'." The doubly list already walks left; only the formula for `m` changes direction.
- "Friends can also join the circle between rounds." Inserting a node next to a held node is O(1) in a doubly list; the size `r` grows by one.
- "Answer, after every round, who is sitting opposite the starter." Without the promise that needs the same Fenwick tree; with a list, it is a walk of `r / 2` steps, too slow to do every round.

- "Many games run at once, each with its own circle and chits." Run the same function per game; the promise would then be per game, and the total time is the sum.

**Reflection: on a circle, `m` steps one way is `r - m` steps the other way, and a second arrow per node is all it takes to use that; before you optimise the walk, ask whether you can walk less.**
