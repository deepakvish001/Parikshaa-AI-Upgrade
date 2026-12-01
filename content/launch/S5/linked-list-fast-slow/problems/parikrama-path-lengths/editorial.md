## Problem

**Boards point to boards: `nxt[i]` is the board after board `i`, and `0` is an exit. From board `s`, count the boards before the loop (`mu`) and the boards on the loop (`lam`). If the trail ends at an exit, print the number of boards on the trail and `0`. Use only a few variables.**

```text
Input              Output
2                  2 3
6 4                2 0
0 5 2 6 3 2
3 2
2 3 0
```

Entry 1 walks `4 → 6 → 2 → 5 → 3 → 2 → 5 → …`. Boards 4 and 6 come before the loop, so `mu = 2`. The loop is `2 → 5 → 3`, so `lam = 3`. Entry 2 walks `2 → 3` and board 3 is an exit: 2 boards, no loop, so we print `2 0`.

## Understand The Problem

Let's not jump to code. Counting problems on linked lists are where off-by-one errors live, so we will be very exact about what we count.

> **Note:** Before writing a counting loop, say in one sentence what one unit of the count is. Here it is "one board". Not "one arrow", not "one round of two pointers".

Let's break the statement into its **key parts**:

- The trail is a **linked list** in an array: board `i` points to `nxt[i]`, and `0` is null.
- We start at **`s`**. Boards we never reach do not matter, even if they form their own loop.
- **`mu`** counts the **different boards before the first loop board**. If `s` is on the loop, `mu = 0`.
- **`lam`** counts the **boards on the loop**. A board pointing to itself gives `lam = 1`.
- With **no loop**, the answer is "boards on the trail" and `0`. The trail `2 → 3 → exit` has 2 boards, counting `s` and the exit board.
- We want **`O(1)` extra memory**: no marks array.

Before any logic, let's write the shape of the function:

```cpp
pair<int, int> tailAndLoop(const vector<int>& nxt, int s) {
    // 1. is there a loop? (and find one board on it)
    // 2. lam: walk once round the loop
    // 3. mu: find where the loop begins, counting the boards before it
}
```

We don't know every line yet. But the job is already three small questions, and each one returns a number we can check by hand.

### Questions about the input

- Can `s` be on the loop? **Yes**, and then `mu = 0`.
- Can a board point to itself? **Yes**: `lam = 1`.
- Can the whole trail be one board? **Yes**: `nxt[s] = 0` gives `1 0`, and `nxt[s] = s` gives `0 1`.
- How big? **Up to `10^5` boards** in one entry, and `10^5` over all entries.

### Questions about the trail

- Does every trail have a loop? **No.** Some end at an exit board.
- Can the loop be the whole trail? **Yes**: when `s` is on the loop, every board the family sees is on it, and `mu = 0`.
- Can two entries share boards? **Each entry is its own test** with its own `n` and its own arrows, so nothing carries over between them. But inside one entry, many boards can point to the same board, so a board can be "entered" from several sides.

### Questions about the output

- With a loop: **`mu lam`**, where `mu` can be 0 and `lam` is at least 1.
- Without a loop: **`length 0`**, where `length` is at least 1.
- Can we tell the two cases apart from the numbers? **Yes**: `lam = 0` only when there is no loop, because every real loop has at least one board.

> **Note:** Notice that `mu + lam` (or `length`) is always the number of **different** boards the family sees. That is a free sanity check for every answer you compute by hand.

### Reading the array

The second input line lists `nxt[1]`, `nxt[2]`, …, `nxt[n]` in that order. So the number at **position `i`** is the arrow **of board `i`**, not "the `i`-th board of the trail". Let's practise on `s = 4` and the line `4 3 2 1`: board 1 points to 4, board 2 to 3, board 3 to 2, board 4 to 1. From `s = 4` the family goes `4 → 1 → 4 → …`: a loop of 2 boards that starts at `s`, so the answer is `0 2`. Boards 2 and 3 form their own loop, but nobody entering at 4 ever sees it. If you read the line as "the trail in order", you would get a completely different answer, so always draw a few arrows before you trust your reading.

Now the time budget. The sum of `n` is `10^5`. A method that does `O(n)` work per entry is fine; one that does `O(n^2)` on a single long trail is about `5 · 10^9` steps and will not finish in time.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = 1, nxt = [1]                 1 → 1 → …              answer: 0 1
```

**Why this example?** The smallest loop, and it starts at `s`. Both numbers are at their edge: `mu = 0`, `lam = 1`. A lap counter that starts at the wrong value shows up here at once.

```text
s = 1, nxt = [2, 3, 4, 5, 6, 7, 7]
1 → 2 → 3 → 4 → 5 → 6 → 7 → 7 → …                      answer: 6 1
```

**Why this example?** A long approach and a tiny loop. We will see that slow and fast need 6 rounds to meet here, and 6 is **not** the loop length. This example kills a tempting shortcut.

```text
s = 4, nxt = [0, 1, 2, 3]        4 → 3 → 2 → 1 → exit    answer: 4 0
```

**Why this example?** No loop at all. The answer counts **boards**: 4, 3, 2, 1 are four boards, although only three arrows join them. Counting arrows gives 3, which is wrong.

Some observations:

- **Observation 1.** Every trail is a tail followed by a loop, or a plain line that ends at an exit. With a loop, the different boards are exactly `mu + lam`.
- **Observation 2.** Once a pointer stands on **any** loop board, walking until it returns to the same board takes exactly `lam` moves. So `lam` is easy once we have one loop board.
- **Observation 3.** If two pointers stand `lam` boards apart on the trail and move together, they stand on the same board exactly when the one behind has reached the loop. This gives `mu`.

Here is entry 1 of the first sample drawn as the shape every trail with a loop has:

```text
          5
        ↗   ↘
      2   ←   3       loop:     2 → 5 → 3 → 2    (lam = 3)
      ↑
      6               approach: 4 → 6            (mu = 2)
      ↑
      4  (entry s)

      1 → exit   (board 1 is never reached from 4)
```

The approach is the stick, the loop is the ring on top. `mu` measures the stick and `lam` the ring. Every method below is a way to measure these two parts without drawing the picture.

### Brute force

Walk from `s` and write down, for each board, the step at which we first reached it (`first[board] = step`). The first time we reach a board that already has a step written, the loop is closed:

```python
first = [-1] * (n + 1)
step, cur = 0, s
while cur != 0 and first[cur] == -1:
    first[cur] = step
    step, cur = step + 1, nxt[cur]
if cur == 0:  answer = (step, 0)
else:         answer = (first[cur], step - first[cur])
```

Why is this right? The board that comes back is the entry, and it was first reached after `mu` steps, so `first[cur] = mu`. The current step is the number of different boards seen, `mu + lam`, so the difference is `lam`. With no loop, `step` counts the boards. This is `O(n)` time and `O(n)` memory for `first`.

That memory is no problem for the judge: 256 MB is plenty for `10^5` numbers, so this solution passes. Use it to check your fast code. The point of the next method is the classic follow-up, "measure the loop **without** extra memory", which is how interviews ask this, and which matters when the "list" is a long sequence of numbers made by a rule, with nothing you can index.

What if we keep the brute idea but drop the array? At step `k`, to know whether the current board appeared before, and when, we walk `k` steps again from `s`. Each check costs up to `k`, so a trail of `10^5` boards needs about `5 · 10^9` moves. That is the **TLE** idea, and our `anti` tests have exactly such trails.

### Optimal

We build the answer in three short steps, each with its own reason.

**Step 1: find a loop board, or prove there is none.** This is Floyd's method from the lesson. `slow` and `fast` start at `s`; each round `slow` moves 1 board and `fast` moves 2. Before a round we check that `fast` can make both moves (`nxt[fast] != 0` and `nxt[nxt[fast]] != 0`). If it cannot, the trail ends within two boards and there is no loop. If there is a loop, both pointers end up on it, and the gap between them shrinks by exactly 1 per round, so they must land on the same board. Call it `m`, the meeting board.

If there is no loop, we still need the number of boards. One plain walk from `s` to the exit, counting boards, gives it. That walk is `O(n)` and uses one counter.

Why not count `lam` while the two pointers race? Because during the race we do not know when `slow` first stands on the loop, so we cannot start a count at the right moment. After the race we know one thing for sure: the meeting board is **on** the loop. That single certain fact is all step 2 needs. Good algorithms often work like this: first get one fact you can trust, then build the next fact on it.

**Step 2: count the loop.** From the meeting board, walk round until you are back:

```python
lam = 1
cur = nxt[meet]
while cur != meet:
    cur = nxt[cur]
    lam += 1
```

Look at the counter carefully. We start it at **1** because the move `cur = nxt[meet]` is already the first of the `lam` moves round the loop. For a self-loop, `nxt[meet] == meet`, the `while` never runs, and `lam = 1`. Correct.

**Step 3: count the tail with a gap.** Here we reuse the "k-th from the end" idea of this chapter. Put `ahead` exactly `lam` boards after `s`, and `behind` on `s`. Now move both by one board at a time, counting the moves, until they stand on the same board.

Why does that give `mu`? After `j` moves, `behind` has walked `j` boards and `ahead` has walked `j + lam`.

- While `j < mu`, `behind` is still on the tail. `ahead` is somewhere else: if it were on the same board, that board would be reached both at step `j` and at step `j + lam`, so it would be on the loop, but `behind` is on the tail. So they differ.
- When `j = mu`, `behind` stands on the entry. `ahead` is `lam` boards further, which is one full lap round the loop: also the entry. They meet.

So the number of moves is exactly `mu`. If `mu = 0`, `ahead` is `lam` boards after `s`, which is `s` itself, and the loop does zero moves.

> **Note:** This is the same trick as "the k-th node from the end": two pointers with a fixed gap, moving together. There the gap was k and the stop was null. Here the gap is `lam` and the stop is "they stand on the same board".

Let's run all three steps on entry 1 of the first sample: `s = 4`, `nxt[1..6] = 0 5 2 6 3 2`.

```text
Step 1         slow   fast
start            4      4
round 1          6      2     nxt[4] = 6, nxt[6] = 2
round 2          2      3     nxt[2] = 5, nxt[5] = 3
round 3          5      5     nxt[3] = 2, nxt[2] = 5   -> meet at 5

Step 2         cur    lam
start            3      1     cur = nxt[5] = 3
                 2      2
                 5      3     back at 5: lam = 3

Step 3         behind  ahead  mu
start            4       5     ahead = 4 → 6 → 2 → 5 (3 moves)
move 1           6       3     1
move 2           2       2     2   -> equal: mu = 2
```

The answer is `2 3`. Sanity check: `mu + lam = 5`, and the family sees boards 4, 6, 2, 5, 3: five different boards.

Entry 2 is `s = 2`, `nxt[1..3] = 2 3 0`. Before the first round, `nxt[2] = 3` and `nxt[3] = 0`, so `fast` cannot make two moves: no loop. Count the boards: 2, 3, then 0. Two boards: `2 0`.

Now the wrong turns, because each one is a real bug that our tests catch.

**Wrong turn 1: "the number of rounds is the loop length".** In entry 1 the pointers met after 3 rounds and `lam` is 3, so it looks right. But take `s = 1`, `nxt = [2, 3, 4, 5, 6, 7, 7]`: the approach has 6 boards and the loop has 1. `fast` reaches board 7 and stays there. `slow` needs 6 rounds to arrive. They meet after 6 rounds, and `lam` is 1. What the rounds really are: the meeting happens after `r` rounds where `2r − r = r` is a **multiple** of `lam`, the first such `r` that is at least `mu`. So `r = lam` only when the tail is short. **Lesson: step 1 tells you a multiple of the loop length, never the loop length. Walk the loop once.**

Let's see that example as a table, so the gap between "rounds" and "loop length" is plain:

```text
round   slow   fast
start     1      1
1         2      3
2         3      5
3         4      7
4         5      7
5         6      7
6         7      7    -> meet after 6 rounds, but the loop 7 → 7 has 1 board
```

`fast` reaches the loop after 3 rounds and then just waits on the only loop board, because a self-loop sends it back to 7 every time. The meeting is decided by `slow`, which needs `mu = 6` rounds to walk the approach. So on long approaches the round count measures the **tail**, more or less, not the loop.

**Wrong turn 2: counting arrows instead of boards.** For the no-loop trail `4 → 3 → 2 → 1 → exit`, a loop like `while nxt[cur] != 0: cur = nxt[cur]; length += 1` counts 3, the moves. The statement asks for boards, 4. **Lesson: decide the unit before the loop, and test a trail of 1 board, where boards = 1 and arrows = 0.**

**Wrong turn 3: the lap counter starts at 0.** If you write `lam = 0; cur = nxt[meet]; while cur != meet: cur = nxt[cur]; lam += 1`, you count the moves **after** the first one, so every loop comes out one short, and a self-loop comes out as 0. That `0` even looks like the "no loop" answer. **Lesson: run your counting loop on the smallest case, a self-loop, before anything else.**

**Another correct way for step 3.** You may also find `mu` the way the previous problem found the entry: put `slow` back on `s`, keep `fast` on the meeting board, and move both one board at a time, counting moves until they are equal. The proof there showed they meet at the entry after exactly `mu` moves. Both ways are `O(n)`; the gap way does not even need the meeting board once `lam` is known, which is why we show it here.

> **Note:** Two different correct methods for the same number are a gift: run both on random tests and compare. When they agree on thousands of cases, a bug would have to be in both in the same way, which is rare.

Which way should you write in an interview? Either, as long as you can say why it works. The reset way is shorter to code. The gap way is easier to prove in one sentence ("one lap apart, so they coincide exactly on the loop"), and it shows the interviewer that you see the link to the k-th-from-the-end problem. If you have time, mention both and pick one; that shows range without wasting minutes.

> **Note:** A good way to make these steps stick is to explain them out loud to a friend, or to yourself, without looking: "meet, lap, gap". Saying the reason for each step in your own words is one of the strongest ways to remember it; rereading is one of the weakest.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does step 1 check both moves of `fast` before making them? Yes, `nxt[fast]` and `nxt[nxt[fast]]`.
- Does the no-loop branch count **boards**, starting from `s` and stopping at `0`? Yes.
- Does the lap counter start at **1**? Yes, and a self-loop gives 1.
- Is `ahead` moved **exactly `lam`** times before step 3? Yes, with a `for` loop of `lam` turns.
- Does step 3 count moves, not boards? Yes: the number of moves until they are equal is `mu`, and 0 moves is a valid answer.
- Do we read all `n` numbers of every entry? Yes, even for boards off the trail.

As always in this chapter, the list arrives as an array because judges read text. The array index is the node, and `nxt[x]` is `x->next` in C++ or `x.next` in Java. If you prefer real nodes, build them from the array first; the three steps do not change.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Watch three phases: the two pointers meeting at board 5, the lap counter climbing to 3, and the pair `behind`, `ahead` closing on board 2.

[[visual:parikrama-dry-run]]

### What is the time complexity?

Step 1 takes at most `mu + lam` rounds. Step 2 takes `lam` moves. Step 3 takes `lam` moves to place `ahead` and `mu` moves together. The no-loop count takes `length` moves. Every part is at most a small multiple of the number of different boards, so the time complexity is `O(n)` per entry and `O(sum of n)` overall: a few hundred thousand pointer moves.

Compare this with the brute force: also `O(n)` time, so on time alone the two are equal. The difference is only memory, and that is exactly the trade this chapter teaches: we pay a few extra passes over the trail to avoid an array of marks.

### What is the space complexity?

`slow`, `fast`, `cur`, `ahead`, `behind` and three counters: `O(1)` extra space. The brute force uses `O(n)` for the `first` array.

### Interesting observations

- The sum `mu + lam` is the number of different boards on the trail, whether or not there is a loop (with `lam = 0` meaning "none").
- Floyd's meeting round `r` satisfies: `r` is a multiple of `lam`, and `mu ≤ r < mu + lam`. So `r = lam` exactly when `mu ≤ lam`; long tails make `r` a larger multiple.
- Step 3 is the gap technique of "k-th from the end" with `k = lam`. Ideas in this chapter reuse each other.
- `lam` does not depend on where you start on the loop: walking round from any loop board gives the same count. That is why the meeting board, wherever it is, works for step 2.
- The same three steps measure any sequence where each value decides the next one. The next problems use that for numbers and arrays.

### Common mistakes

- Taking the number of Floyd rounds as `lam`.
- Starting the lap counter at 0, which makes a self-loop look like "no loop".
- Counting arrows instead of boards on a trail with no loop.
- Moving `ahead` `lam − 1` or `lam + 1` times: then the two pointers are never a full lap apart, never meet, and the program loops for ever.
- Checking `slow == fast` before the first move, which "finds" a loop at `s` on every trail.
- Printing `lam mu` instead of `mu lam`. The order is part of the answer: approach first, then the loop.

### How to check by hand

For any answer `mu lam`, write the trail from `s` for `mu + lam + 1` boards. The last board must equal the board at position `mu` (counting from 0), and no earlier pair may be equal. For `2 3` on entry 1: positions 0..5 are `4 6 2 5 3 2`; position 5 equals position 2, and the first five are all different. This check catches almost every wrong answer in seconds.

### Many entries in one input

There can be up to 10,000 entries. Nothing in our method needs to be reset between them, because it keeps no arrays except the input itself: each call starts with fresh local variables. The brute force, in contrast, must make a new `first` array of size `n + 1` for each entry (or clear the old one); reusing a dirty array from the previous entry is a classic bug in multi-test problems. Also read the input fast: in Python, read everything at once and split; in Java, use the `In` reader at the bottom of the file, not `Scanner`.

### Edge cases our tests check

A single board as an exit and as a self-loop; two boards pointing at each other; long approaches with loops of 1 and 2 boards (where the round count is far from `lam`); loops the family never reaches; trails of even and odd length that end at an exit; loops that start at `s` with many boards pointing in; 10,000 tiny entries; trails of `10^5` boards with and without a loop, where re-walking from the start is too slow.

### Why the tests look the way they do

A wrong idea only fails on a case built for it. The long-approach, small-loop trails exist for the "rounds = lam" shortcut, because on balanced trails the rounds often equal `lam` by luck. Every sample has a no-loop entry, so counting arrows fails at once. Self-loops appear in the minimal, edge and boundary groups, because a lap counter that starts at 0 turns them into 0. And the `10^5`-board trails are there for the idea that re-walks from the start: it is correct, but billions of moves do not fit in the time limit.

### Interview follow-ups

- "Where does the loop start?" Return the board where `behind` and `ahead` meet; `ring-road-loop-entry` asks exactly that, with the closer too.
- "The sequence is not a list but numbers made by a rule." Same code with `f(x)` in place of `nxt[x]`; see `token-machine-repeat`.
- "An array of `n + 1` numbers in `1..n`; find the repeated one without extra memory." Treat each index as a node and its value as the arrow; see `roll-call-repeat-number`.
- "Only the loop length, please." Steps 1 and 2 are enough; step 3 is not needed.
- "Can you get `mu` with only one extra pass?" Yes: after step 1, reset one pointer to `s` and move both by one until they meet, counting moves. That replaces step 3 and does not need `lam`.

**Reflection links a new idea to an old one: the gap of "k-th from the end" and the race of "slow and fast" are the same tool, two pointers with a chosen distance, and once the loop length is known, the tail length is just a gap of one lap.**
