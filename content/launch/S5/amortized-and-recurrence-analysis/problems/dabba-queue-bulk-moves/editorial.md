## Problem

**A first-come, first-served line is kept in two stacks (crates). Dabbas are carried from crate A to crate B only when one is needed and B is empty. Commands add or remove up to `10^9` dabbas at once, or ask for the oldest one. Print each answer, the total moves, and the most moves of one command.**

```text
Input              Output
8                  2
+ 3                5
- 1                EMPTY
+ 2                5 3
?
- 3
?
- 1
?
```

`- 1` carries all 3 dabbas (3 moves). `- 3` empties B and then carries the 2 dabbas of A (2 moves). The questions read dabbas 2 and 5, and then nothing. Moves: 5; the biggest single command: 3.

## Understand The Problem

Let's not jump to code. This is the two-crate queue of `dabba-line-two-stacks`, but at rush hour: a command can bring or take a billion dabbas. Moving them one by one is out of the question. So the real question is: **what is the smallest description of the two crates that still lets us follow the rules exactly?**

> **Note:** In an interview, when a data structure gets "bulk" operations, ask what the cost of one operation depends on. Here it depends only on **how many** items are in each stack, never on which items they are. That one observation turns a simulation of items into a simulation of counts.

Let's break the statement into its **key parts**:

- New dabbas go on top of **crate A**.
- Dabbas leave from the top of **crate B**.
- When a dabba is needed and **B is empty**, **all** of A is carried to B, one move per dabba. Never earlier, never partly.
- `+ k` adds `k` dabbas; `- k` gives out the `k` oldest; `?` reads the oldest, carrying first if B is empty.
- Dabbas are numbered `1, 2, 3, ...` in arrival order.
- At the end: **total moves**, and the **largest moves of one command**.

Before any logic, let's write the shape of the functions we will fill in:

```python
def add_dabbas(k):
    ...                     # k dabbas onto crate A

def remove_dabbas(k):
    ...                     # the k oldest leave; carry A only if B runs out

def peek_oldest():
    ...                     # number of the oldest, or -1; carry first if B is empty
```

### Questions about the input

- Can `- k` ask for more dabbas than are waiting? **No**, the input guarantees it.
- Can `?` come when nothing is waiting? **Yes**: then `EMPTY`, and nothing moves.
- How big are the numbers? **`k ≤ 10^9`**, up to `5 · 10^4` commands, so up to `5 · 10^13` dabbas in all.

### Questions about the rules

- Does a `- k` that empties B exactly carry A? **No.** Carrying happens only when a dabba is **needed** and B is empty. If the last needed dabba was the last one in B, nothing is carried yet.
- Can one `- k` carry twice? **No.** After one carry, all waiting dabbas are in B, and `k` never exceeds them.
- Does `?` remove the dabba? **No**, it only reads the number. But its carry is real and counts.

### Questions about the output

- How big can the moves be? At most the number of dabbas added, `5 · 10^13`: **64-bit**. The dabba numbers printed by `?` can be just as big, because they count every dabba that ever arrived.
- What number does `?` print? The oldest waiting dabba. Since dabbas leave in arrival order, it is simply **(dabbas given out so far) + 1**.
- What is "the most moves of one command"? The moves made inside a single `+`, `-` or `?` command; only `-` and `?` ever move anything.

### Questions about the method

- May we store every dabba? **No**: there can be `5 · 10^13` of them.
- Do we need the numbers on the dabbas? Only for `?`, and the oldest number is determined by how many dabbas have left.
- Is a loop over carries acceptable? **Yes**, if a carry is one arithmetic step. A carry of a billion dabbas is `moves += a`, not a billion steps.

The questions about the method show the plan already: keep counts, carry with one addition, and answer questions from the counts. What is left is to place every carry at exactly the right moment.

Let's restate the task in our own words: **simulate the two-crate queue on counts, carry exactly when the rule says, and record how many dabbas each command carries.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We track only three numbers: `a` (dabbas in A), `b` (dabbas in B) and the moves.

```text
+ 3     a 3  b 0
- 1     B is empty, a dabba is needed: carry 3 -> a 0 b 3, moves 3; take 1 -> b 2
+ 2     a 2  b 2
?       b > 0: no carry; the oldest is dabba 2
```

**Why this example?** It is the start of the first sample. The carry happens inside `- 1`, and its cost is the whole of crate A, 3, not the 1 dabba asked for.

```text
+ 4     a 4  b 0
- 2     carry 4 -> b 4, moves 4; take 2 -> b 2
+ 3     a 3  b 2
- 2     b >= 2: take 2 -> b 0. Nobody needs another dabba: no carry.
end     moves 4, biggest command 4
```

**Why this example?** It is the second sample. Crate B becomes empty, but the 3 dabbas in A are never asked for, so they are never carried. Carrying "early" would add 3 moves that the rule never makes.

```text
- 3 with a 2, b 2:   the 2 in B leave (no move), then B is empty and 1 more is needed:
                     carry 2 -> b 2, moves +2; take 1 -> b 1
```

**Why this example?** A single `- k` can use up B and then need a carry in the middle. It carries **all** of A (2), not just the 1 dabba still needed, because the needed one is at the bottom of crate A.

Some observations:

- The state is fully described by `a`, `b`, the number of dabbas gone, and the moves. Which dabba is where follows from the counts: B holds the oldest `b` waiting dabbas, A the newest `a`.
- A carry moves exactly `a` dabbas, and every dabba is carried **at most once**: nothing ever goes from B back to A.
- So the total moves are at most the total dabbas added.

### Brute force

The brute force keeps real stacks of dabba numbers and moves them one at a time:

```python
for _ in range(k):          # "- k"
    if not B:
        while A:
            B.append(A.pop())
            cost += 1
    B.pop()
```

It is a faithful copy of the rules, and a good checker on small tests. But with `k` up to `10^9`, the stacks would hold billions of numbers and the loops would take hours. Even keeping only counts but still looping once per dabba is `5 · 10^13` steps.

### Optimal

Replace every loop over dabbas by arithmetic on the counts.

```python
def remove_dabbas(k):
    global b, gone
    gone += k
    if b < k:
        k -= b          # the b dabbas in B leave without any move
        b = 0
        carry_all()     # the next dabba is needed and B is empty: carry all of A once
    b -= k

def carry_all():
    global a, b, moves
    moves += a
    b += a
    a = 0
```

Adding is one line, `a += k`. A question checks `a + b == 0` for `EMPTY`, carries if `b == 0`, and answers `gone + 1`.

Let's also run the brute force on a tiny case, to see what the counts replace. Take `+ 3`, `- 1` with real numbers:

```text
A = [1, 2, 3]   B = []
- 1: B empty -> carry 3 (B = [3]), carry 2 (B = [3, 2]), carry 1 (B = [3, 2, 1]); pop 1
A = []          B = [3, 2]     moves 3
```

The counts version does the same in two lines: `moves += 3; b = 3; a = 0`, then `b -= 1`. The order inside B, oldest on top, is guaranteed by the reversal of carrying; we never need to look at it, because `gone + 1` already names the dabba on top.

Why is a single carry enough inside one `- k`? After the carry, `b` equals all waiting dabbas, and `k` (what is still needed) is at most that, so `b - k ≥ 0` and B never runs out again within this command.

Why do the counts tell us exactly which dabbas are where? Because of an **invariant** that holds after every command: crate B holds the oldest `b` waiting dabbas, oldest on top, and crate A holds the newest `a`, newest on top. A `+ k` puts newer dabbas on A, which keeps it. A removal takes the oldest from the top of B, which keeps it. A carry reverses A onto an empty B, so the oldest of A ends on top of B, which keeps it too. So the pair `(a, b)` plus `gone` describes the crates completely.

Why is the answer to `?` equal to `gone + 1`? The queue gives dabbas out in arrival order, and they are numbered in arrival order. After `gone` dabbas have left, the oldest waiting one is number `gone + 1`. We do not need to know where it is, only that it is waiting, and the carry rule makes sure it is on top of B when we "read" it.

For the second number of the last line, remember `moves` before each command and compare with `moves` after it:

```python
before = moves
# ... run the command ...
best = max(best, moves - before)
```

Let's run it by hand on the first sample, from the first command:

```text
cmd    a   b   gone   moves   printed   moves of this command
+ 3    3   0   0      0                 0
- 1    0   2   1      3                 3      (b 0 < 1: carry 3, take 1)
+ 2    2   2   1      3                 0
?      2   2   1      3       2         0      (b > 0: no carry)
- 3    0   1   4      5                 2      (b 2 < 3: 2 leave, carry 2, take 1)
?      0   1   4      5       5         0
- 1    0   0   5      5                 0      (b 1 >= 1)
?      0   0   5      5       EMPTY     0
end                   5 3
```

The printed lines are `2`, `5`, `EMPTY` and `5 3`, as expected. Notice the `- 3` line: it is the only command where all three things happen at once, B running dry, a carry, and more dabbas taken after the carry. It is the line to check first when your code disagrees with the brute force.

And the second sample:

```text
cmd    a   b   gone   moves   moves of this command
+ 4    4   0   0      0       0
- 2    0   2   2      4       4      (b 0 < 2: carry 4, take 2)
+ 3    3   2   2      4       0
- 2    3   0   4      4       0      (b 2 >= 2: no carry)
end                   4 4
```

The 3 dabbas that arrived last are still in A when the day ends. They were never needed, so they never travelled. A program that printed 7 here would be simulating a different, eager structure; the values it gives out would be correct, but its cost would not be the cost of Ganpat kaka's corner.

Now, is this fast? Every command does a constant amount of work: a comparison, a few additions, at most one carry, and a carry is just three assignments however big `a` is. So the whole input is `O(q)`. The billion dabbas never appear one by one.

And are the moves bounded? Yes, by the classic argument of the lesson: each dabba is carried at most once in its life, so the total moves are at most the dabbas added. The **biggest single command** can still be huge, `10^9` in the boundary test, but it can happen only after `10^9` dabbas were added cheaply. That is the difference between the two numbers on the last line: the first is small **per dabba**, the second shows that one command alone can be expensive.

### From items to counts: a recipe

This problem is an example of a useful recipe. When a structure holds **many identical-looking items** and every rule depends only on **how many** items are in each part, replace the items by counts:

1. List the parts of the structure: here crate A and crate B.
2. For each rule, write how the counts change: `+ k` adds to `a`; a carry moves `a` into `b`; a removal subtracts from `b`.
3. Check that every question can be answered from the counts: the oldest number is `gone + 1`.
4. Check that each count-step matches something the real structure could do: a carry moves **all** of A, because a crate opens only at the top.

Step 4 is where the second wrong turn below fails. The recipe makes bulk operations free, but only if every arithmetic step is a faithful summary of real single steps.

A wrong turn worth seeing: "carry as soon as B becomes empty, so the next request is fast".

```python
b -= k
if b == 0:
    carry_all()     # too early: maybe nobody will ever ask
```

On the second sample, the last `- 2` empties B, and this code carries the 3 dabbas of A at once: 7 moves instead of 4. The rule says "when a dabba is needed", and no dabba was needed. **Lesson: lazy and eager versions of a data structure can return the same values but do different work. When the task counts the work, follow the exact moment the rule gives.**

> **Note:** The other wrong turn is "carry only the dabbas the command still needs". With counts alone it looks harmless: `a -= need`, `moves += need`. But a crate only opens at the top, and the dabbas we need are the **oldest** ones in A, at the **bottom**. To reach them, every dabba above them must be carried first. Counting code can describe impossible actions; always check that each step is possible with the real structure. On the first sample this version happens to reach the same total, 5, because every dabba is carried sooner or later, but its biggest command is 2 instead of 3: it spreads the carry of crate A over several commands, which the crates cannot do. On other tests the totals differ too.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `- k` carry only when `b < k`, and then all of `a`? Yes.
- Does `?` carry only when `b == 0` and something is waiting? Yes: `a + b == 0` gives `EMPTY` with no carry.
- Is `gone` increased by the whole `k` of a removal? Yes, before the carry logic, so `gone + 1` is always the oldest waiting number.
- Are `a`, `b`, `gone`, `moves` and the per-command difference 64-bit? Yes. In JavaScript they stay below `2^53`, so `Number` is exact.
- Is the last line printed even when there was no `?`? Yes.

Reading the input needs one small care: a `?` line has no number after it. Read the first token of each command, and read `k` only for `+` and `-`. In C, `scanf("%3s", op)` and then `scanf("%lld", &k)` only when `op[0]` is `+` or `-`; in Java and Python, read tokens one at a time, as the references do.

[[code-tabs]]

Notice how short this part is. The real work was in seeing that counts are enough, and in placing the carry at exactly the right moment. All three functions together are about ten lines; most of the program is reading the input and printing the answers.

## Testing / Reflection

Let's watch the code on the first sample: every frame shows `a`, `b`, `gone` and `moves`. Only two frames carry; the other commands are pure arithmetic.

[[visual:dabba-bulk-dry-run]]

Watch `moves` in the picture: it jumps only twice, by 3 and by 2, at the two carry frames. Every other frame changes `a`, `b` or `gone` without touching `moves`. That is the amortized story in miniature: long cheap stretches, and a few expensive steps that empty crate A.

### What is the time complexity?

`O(1)` per command, `O(q)` in total, independent of `k`. The brute force is `O(sum of k)`, up to `5 · 10^13`.

### What is the space complexity?

`O(1)`: five numbers. The dabbas themselves are never stored.

### The amortized view, with coins

The lesson's bank argument explains why the total moves stay small, even though the queue did not need it for speed here (counts made every command `O(1)` anyway). Let every dabba pay 2 coins when it arrives: one for its push onto A, and one saved for its future carry. A carry of `a` dabbas spends the `a` saved coins. A dabba is carried at most once, so the bank never goes below 0, and the moves are at most the dabbas added. The second number of the last line, the biggest single command, is exactly the "expensive step" that the bank pays for in advance.

### The potential view

Take `Φ = a`, the number of dabbas in crate A. A `+ k` raises `Φ` by `k`. A carry costs `a` moves and lowers `Φ` by `a` to 0: real cost plus change in `Φ` is 0. Removals from B and questions without a carry do not change `Φ`. So the total moves are at most the total rise of `Φ`, the dabbas added. The potential is simply "the dabbas still waiting for their carry".

### Why record the biggest single command?

The total moves alone would hide the most interesting fact of this structure: some commands are **very** expensive. In the boundary test the single `- 1000000000` makes `10^9` moves, while the whole day makes only `10^9` moves too. On our long random tests of `5 · 10^4` commands, the total is around `10^13`, and the biggest single command between about `10^10` and `10^11`: far more than any single `k`, because many cheap `+` commands filled crate A first. Amortized analysis does not promise that every command is cheap; it promises that the expensive ones are rare and paid for. Printing both numbers makes that visible.

### Comparing with the small version

In `dabba-line-two-stacks` every command moved one dabba at most, and the honest simulation with real stacks was already `O(q)`, because each dabba was pushed, carried and popped once. Here the same honest simulation would be `O(sum of k)`, because a command can carry a billion dabbas. The amortized bound still holds for the moves, but it no longer makes the **program** fast. What makes the program fast is the second idea, counts instead of items. Bulk input is often like this: the analysis stays the same, the representation must change.

### Which test catches which mistake

- **One by one**: only the big tests, with `k` near `10^9`; small tests are fast for every method.
- **Carrying early**: tests that end with many dabbas in A and B empty, and the second sample.
- **Carrying only what is needed**: any removal that runs B dry while A has more dabbas than needed, like the first sample.
- **32-bit counters**: the boundary test where three billion dabbas arrive; the moves and the last dabba number both pass `2^31`.
- **Forgetting the carry in `?`**: a question right after B runs dry, like the edge test `+ 2, - 1, + 5, - 1, ?`, where the question carries 5 dabbas.

### Interesting observations

- The total moves equal the dabbas that were ever carried: every dabba that was given out, plus those carried but still waiting in B, but never the ones still lying in A at the end.
- A dabba can wait in A for a long time while B serves older dabbas; the second sample shows three dabbas that never travel at all.
- The biggest single command can be as large as all the dabbas added so far, but it can only happen once per "batch": after it, A is empty.
- The answers to `?` do not depend on the carry rule at all; any correct queue gives the same numbers. Only the move counts tell the two-crate queue apart from, say, a ring buffer.
- The number of carries in a day is small: each one needs B to be empty, so between two carries every dabba that was in B must have left. On our anti tests there are between about 1300 and 12000 carries for 50000 commands. Each of them is one line of arithmetic, however many dabbas it carries.
- Between two carries, crate B only shrinks and crate A only grows. The moment of a carry is fully decided by when B runs dry while a dabba is needed.

### Common mistakes

- Looping over dabbas: correct, but far too slow for the big tests.
- Carrying when B becomes empty instead of when a dabba is needed.
- Carrying only the needed part of A.
- Forgetting that `?` can carry, or carrying on `?` when nothing is waiting.
- Updating `gone` after the carry with a partly changed `k`: print `gone + 1` from the full count.
- 32-bit counters: three `+ 10^9` already pass `2^31`.

### How to test your own code

Write the brute force with two real lists of numbers and compare on thousands of random short command lists with small `k` (1 to 70): mix `+`, `-` and `?`, include lists that end with a full A, and lists with questions on an empty line. Then time `5 · 10^4` commands with `k = 10^9`: it must be instant. Also print, for each test, the number of carries your code made: it can never be more than the number of `-` and `?` commands, and a much bigger number means a carry inside a loop. Finally check the boundary: three `+ 10^9`, then `- 10^9`, `- 10^9` and `- 999999999` must print `3000000000` for the question and `3000000000 3000000000` at the end.

### Edge cases our tests check

A question with no dabba, one dabba in and out, a question that carries, the largest command, totals above `2^31`, B running dry exactly at the end of a removal, questions that must not carry twice, dabbas left in A forever, one carry that pays for several removals, single dabbas carried one at a time, and long tests with waves, many questions, and a full crate A at the end.

### Interview follow-ups

- "Give out dabbas from both ends" (a deque from two stacks). When one stack runs dry, move **half** of the other one, not all of it, so both ends stay cheap; the amortized cost is still `O(1)`.
- "Add a `min` query over all waiting dabbas, where each dabba has a weight." Keep in each crate the minimum of the dabbas below each position (a min-stack); with bulk equal weights you can store runs of equal weights as `(weight, count)` pairs.
- "Can one command be guaranteed cheap, not only on average?" Carry a few dabbas in advance at every command (the incremental technique); the counts version shows how many would be needed, but the real structure needs care.
- "Each carry also costs a fixed 10 units to open the crates." Count the carries too: a carry happens only when B is empty and a dabba is needed, so the number of carries is at most the number of `-` and `?` commands.
- "What is the most expensive command possible after `n` dabbas were added?" `n` moves, if all of them sit in A and B runs dry; that can happen only once until A fills again.
- "Several delivery boys ask at the same moment; each `?` must be answered without carrying more than necessary." Answer all of them from one carry: after the first carry, the oldest dabba stays on top of B until a removal.
- "Return the number of the **newest** waiting dabba." It is the number of dabbas ever added, kept in one more counter; no carry is needed, because the question does not touch the crates.

**Reflection: the rules talk about single dabbas, but the cost of every rule depends only on how many dabbas each crate holds. Once the state is written as counts, every command is a few additions; and the classic "each item is carried at most once" argument tells us, in one line, why the total stays small while a single command can still be huge.**
