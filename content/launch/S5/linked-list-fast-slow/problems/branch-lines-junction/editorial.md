## Problem

**Two linked lists start at stations `a` and `b`. Each station `i` has a code `val[i]` and a next station `nxt[i]`, with `0` as the end. If the two lists share stations (a Y shape), print the number of the first shared station; otherwise print `-1`. Compare station numbers, never codes, and use only a few variables.**

```text
Input                        Output
2                            1
8 3 6                        -1
12 40 25 12 33 25 18 33
5 8 7 0 0 1 1 4
3 2 3
7 7 7
0 1 0
```

In pair 1 the goods train goes `3 → 7 → 1 → 5` and the passenger train goes `6 → 1 → 5`. Station 1 is the first station on both lines. In pair 2 the lines `2 → 1` and `3` share nothing, so the answer is `-1`, even though every station has code 7.

## Understand The Problem

Let's not jump to code. This problem has a word trap ("same station") and a shape trap (lines of different lengths), and we want both clear before we think about pointers.

> **Note:** "Do the two lists share a node?" and "do they contain the same value?" are different questions. Interviewers ask the first one and watch whether you answer the second.

Let's break the statement into its **key parts**:

- Each line is a **linked list** stored in arrays: station `i` has the value `val[i]` and the arrow `nxt[i]`; `0` is null.
- Once two lines reach a common station, **everything after it is common**, because each station has only one arrow. So two lines look like a **Y**: two arms that join into one tail. Or like two separate lines, an **I I**.
- We want the **first** common station, the point where the arms join.
- "Same station" means the same **number**. Codes can repeat, and equal codes mean nothing.
- The lines never loop.
- The aim is **`O(1)` extra memory**.

Before any logic, let's write the shape of the function:

```cpp
int firstCommon(const vector<int>& nxt, int a, int b) {
    // two pointers, one per line
    // move them so that they reach the junction at the same moment
    // return the junction, or -1
}
```

The middle comment is the whole problem. If both arms had the same length, moving the pointers together would be enough. They usually don't.

### Questions about the input

- Can `a` and `b` be the same station? **Yes.** Then the answer is `a`.
- Can `b` lie on the line from `a`? **Yes.** Then `b` itself is the first common station.
- Can the arms have very different lengths? **Yes**, one can be 0 stations long and the other thousands.
- Do we need the codes `val`? **No.** We read them and ignore them. They are there to tempt us.
- How big? **The sum of `n` is up to `5 · 10^4`.**

### Questions about the lines

- Can a line be a single station? **Yes**: if `nxt[a] = 0`, line A is just station `a`.
- Can the lines cross and then split again, like an X? **No.** A station has one arrow, so after a common station both trains take the same track to the end. Only Y and "no meeting" are possible.
- Can stations off both lines point into a line? **Yes**, and it does not matter: we only follow arrows from `a` and from `b`.

### Questions about the output

- Junction exists: **its station number**.
- No junction: **`-1`**.
- If the lines share only their last station, is that a junction? **Yes**: it is a common station, and it is the first one.

Let's name the parts, as in the other problems of this chapter. Line A has **`p`** stations of its own before the junction, line B has **`q`** of its own, and the shared tail has **`c`** stations. If the lines never meet, `c = 0`. In pair 1: `p = 2` (stations 3 and 7), `q = 1` (station 6) and `c = 2` (stations 1 and 5). So line A has `p + c = 4` stations and line B has `q + c = 3`.

Here is pair 1 drawn as the Y:

```text
  line A:   3 → 7 ↘
                    1 → 5 → end        shared tail: c = 2
  line B:       6 ↗

  arm of A: p = 2 (3, 7)     arm of B: q = 1 (6)
  off both lines: 2 → 8 → 4 → end  (never reached from a or b)
```

The junction is where the arms meet the tail. Stations 2, 8 and 4 are in the table but on neither line, so they never matter.

> **Note:** Naming the lengths turns "the arms are different" into a sentence you can calculate with: the arms differ by `p − q`. Every method below is a way to cancel that difference.

Now the time budget. With `5 · 10^4` stations, `O(n)` is instant. A method that compares every station of A with every station of B is up to `2.5 · 10^4 · 2.5 · 10^4 ≈ 6 · 10^8` steps, too slow.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
A: 3 → 7 → 1 → 5        B: 6 → 1 → 5          answer: 1   (p = 2, q = 1, c = 2)
```

**Why this example?** The arms have different lengths, so two pointers that start together are out of step: when A's pointer is at 7, B's is already at 1. It also has two stations with the same code (3 and 6, code 25) at the very start.

```text
A: 4 → 3 → 2 → 1        B: 2 → 1              answer: 2   (p = 2, q = 0, c = 2)
```

**Why this example?** `b` is on line A, so line B has no arm of its own (`q = 0`). The answer is `b` itself. Methods that look for "the station after which they agree" can skip it.

```text
A: 1 → 2 → 3 → 5        B: 4 → 5              answer: 5   (p = 3, q = 1, c = 1)
```

**Why this example?** The lines share only their last station. It shows that "they end at the same station" is a test for **whether** they join, and that the last station is the answer only when `c = 1`.

Some observations:

- **Observation 1.** Two lines join if and only if they end at the same last station. (Once joined, they stay joined to the end.) This tells us **whether**, not **where**.
- **Observation 2.** If the arms had equal length (`p = q`), two pointers moving together would land on the junction at the same step.
- **Observation 3.** The number of stations each pointer must walk before the junction is `p` for A and `q` for B. To make them arrive together, we must make up the difference `p − q`.

### Brute force

The direct method uses marks. Walk line A and mark every station in an array `onA`. Then walk line B from `b`; the first station that is marked is the junction. If B reaches `0` first, there is none.

```python
onA = [False] * (n + 1)
cur = a
while cur != 0:
    onA[cur] = True
    cur = nxt[cur]
cur = b
while cur != 0 and not onA[cur]:
    cur = nxt[cur]
answer = cur if cur != 0 else -1
```

This is `O(p + q + c)` time and correct. It needs `n + 1` marks; with our limits that is nothing, so it passes every test. It is also a good checker for your fast code. The reason to go further is the interview version, "now without the extra array", and real cases where the nodes belong to someone else and you cannot attach marks to them.

Without the array, the brute idea becomes: for each station of A, walk all of B and see whether it appears. That is `O(lenA · lenB)`. Our `anti` tests have two arms of about `2.5 · 10^4` stations each, which is over `6 · 10^8` steps, and this idea gets **TLE**.

### Optimal

**First idea: line them up by length.** Count `lenA = p + c` and `lenB = q + c` in one walk each. The difference `lenA − lenB` equals `p − q`, because the shared part cancels. Move the pointer on the longer line forward by that difference. Now both pointers are the same number of stations away from the junction, so move them together until they are equal. If they reach `0` together, there is no junction.

That works, uses `O(1)` memory and `O(lenA + lenB)` time. It needs three loops (two counts, one walk) and care with the difference. There is a shorter way that does the same thing without counting.

Let's run the length idea on pair 1 so the switch idea has something to compare with:

```text
count A: 3, 7, 1, 5          lenA = 4
count B: 6, 1, 5             lenB = 3
difference 4 − 3 = 1: move the A pointer 1 station ahead: pa = 7, pb = 6
together:  (7, 6) → (1, 1)   equal: the junction is 1
```

The difference `lenA − lenB = 1` is exactly `p − q = 2 − 1`. After the head start, both pointers are one station from the junction, and one step together lands both on it.

A set of station numbers instead of the `onA` array? It is the same idea with a different container: `O(lenA)` extra memory, just with hashing. It does not meet the "few variables" goal either.

**Second idea: switch lines.** Let `pa` walk line A, and when it falls off the end, continue from `b`. Let `pb` walk line B, and when it falls off, continue from `a`. Stop when `pa == pb`.

```python
pa, pb = a, b
while pa != pb:
    pa = nxt[pa] if pa != 0 else b
    pb = nxt[pb] if pb != 0 else a
```

Why does this work? Count the steps. Stepping onto `0` (the end) is one step, and stepping from `0` to the other start is one more.

- `pa` needs `p + c` steps to walk line A and land on `0`. One more step puts it **on** `b`. From `b`, it needs `q` steps to walk B's arm and stand on the junction. Total `p + c + 1 + q`.
- `pb` by the same count reaches the junction after `q + c + 1 + p` steps.

The totals are **equal**. So both pointers stand on the junction after exactly `p + q + c + 1` steps, at the same moment.

Could they meet earlier, at a wrong station? Suppose they stand on the same station `X` at some step. If `X` is the `i`-th station of arm A (counting from 0), then `pa` stands on it only at step `i`, on its first pass, and `pb` only at step `q + c + 1 + i`, on its second pass. Those steps are different, so they are never on `X` together. The same holds for arm B. So `X` must be on the shared tail, and two pointers that stand on the same tail station at the same step also stood on the junction together a few steps earlier. So the first time `pa == pb` is the junction. (When `p = q` this happens on the first pass, after only `p` steps.)

And if the lines never meet (`c = 0`)? Then `pa` needs `p + 1 + q` steps to fall off line B, and `pb` needs `q + 1 + p` steps to fall off line A. Equal again: both are `0` at the same step, `pa == pb == 0`, and the loop stops. We return `-1`. The loop can never run for ever.

Another way to see it: glue the two lines into two long walks. Walk 1 is "line A, then the end, then line B". Walk 2 is "line B, then the end, then line A". Both walks have the same total length, `lenA + lenB + 1` steps, and both **finish** with the same piece: the shared tail. Two walks of equal length that end with the same piece must enter that piece at the same step. That entry is the junction.

> **Note:** The switch trick is the "line them up" idea with the counting hidden inside: each pointer walks both arms, so each walks `p + q` arm stations in total, and the difference `p − q` cancels by itself.

Let's run it by hand on pair 1 of the first sample: `a = 3`, `b = 6`, `nxt[1..8] = 5 8 7 0 0 1 1 4`. So line A is `3 → 7 → 1 → 5` and line B is `6 → 1 → 5`.

```text
step   pa    pb    note
start   3     6
1       7     1
2       1     5
3       5     0    pb fell off line B
4       0     3    pa fell off line A; pb jumped to a = 3
5       6     7    pa jumped to b = 6
6       1     1    equal: the junction is station 1
```

Six steps, and `p + q + c + 1 = 2 + 1 + 2 + 1 = 6`. Pair 2: `a = 2`, `b = 3`, `nxt[1..3] = 0 1 0`, so line A is `2 → 1` and line B is `3`.

```text
step   pa    pb
start   2     3
1       1     0
2       0     2
3       3     1
4       0     0    both at the end together: -1
```

Four steps, and `p + 1 + q = 2 + 1 + 1 = 4`.

One more hand run, for the case where one start is on the other line: `A: 4 → 3 → 2 → 1`, `B: 2 → 1`, so `p = 2`, `q = 0`, `c = 2`.

```text
step   pa    pb
start   4     2
1       3     1
2       2     0
3       1     4
4       0     3
5       2     2    equal: the answer is b = 2 itself
```

Five steps, and `p + q + c + 1 = 2 + 0 + 2 + 1 = 5`. Notice that at step 2 the pointers were "at" station 2 and the end, one step apart; only after both have walked both arms do they line up.

**Which method should you use?** Both are `O(lenA + lenB)` time and `O(1)` memory, so either is a full answer. The length method is easier to explain to someone seeing it for the first time, because each line of code matches a sentence: count, give a head start, walk together. The switch method is three lines and has no arithmetic to get wrong, but you must be able to prove it, because it looks like magic. In an interview, a good plan is to describe the length method first, then say "the same idea can be written without counting" and show the switch. That shows you understand why the trick works, not only that it does.

Now the wrong turns, each one a real bug from real code.

**Wrong turn 1: comparing codes.** In the switch loop, write `while val[pa] != val[pb]` instead of `while pa != pb`. On pair 1 it stops at once: stations 3 and 6 both have code 25, and it prints 3. On pair 2 every code is 7, so it stops at once again. **Lesson: the identity of a node is its address (here, its number), not the data inside it. Two `Rampur` stations are two stations.**

**Wrong turn 2: moving together from the starts.** "Walk both lines one station at a time until the pointers are equal." On pair 1: `(3, 6)`, `(7, 1)`, `(1, 5)`, `(5, 0)`. They pass the junction at different moments, and the loop ends with `-1`. It only works when `p = q`. **Lesson: two pointers moving together keep their distance. If the distance is wrong at the start, it stays wrong; you must fix it first.**

**Wrong turn 3: the last common station.** Observation 1 says the lines join if they end at the same station. Some solutions then print that last station. On pair 1 that prints 5, not 1. It is right only when the shared part is one station long, like in the third example. **Lesson: a test for "whether" is not an answer to "where".**

> **Note:** All three wrong turns pass some tests. That is what makes them dangerous: they look right on easy cases. When you test, build the cases that separate the ideas: equal codes on different stations, arms of different length, and a shared tail longer than one station.

> **Note:** A useful study habit for tricks like this one: close the editorial and write the step counts `p + c + 1 + q` and `q + c + 1 + p` from memory, then rebuild the code from them. Recalling the reason, not the code, is what lets you rebuild the code on a bad day.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we compare **station numbers** (`pa != pb`), never codes? Yes.
- When `pa` is `0`, does the next step go to **`b`** (the other line's start), not back to `a`? Yes. Going back to `a` keeps the arms out of step for ever.
- Does the step **onto** `0` count as a step? Yes: we write `pa = nxt[pa]` even when it gives `0`, and only the next step jumps. Jumping straight from the last station to `b` (skipping the `0` step) breaks the "no junction" case: the pointers never become `0` together and the loop never ends.
- Is `a == b` handled? The loop does not run, and we return `a`.
- After the loop, `pa == 0` means no junction: print `-1`.
- Do we read the `val` line even though we ignore it? Yes, or the arrows would be read from the wrong place.

The input gives both lists inside one array pool: many stations, two starts. That is how judges pass linked lists. If you prefer, build real nodes (`struct Station { int code; Station* next; }`) and run the same loop with `pa = pa ? pa->next : headB`. Comparing two pointers in C++ (or two references with `==` in Java) compares addresses, exactly like our station numbers.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at the moment each pointer falls off its line and jumps to the other start; after that, they are in step.

[[visual:junction-dry-run]]

### What is the time complexity?

Each pointer walks at most `p + c + 1 + q + c + 1` steps: its own line, the jump, and the other line. So the loop runs at most `lenA + lenB + 2` times. The time complexity is `O(lenA + lenB)` per pair, and `O(sum of n)` over the input.

### What is the space complexity?

Two pointers: `O(1)` extra space. The brute force uses an array of `n + 1` marks, and the length-difference method uses two counters. On the judge all three fit easily in memory; the difference matters when the lists are huge, shared with other code, or not yours to mark, and that is the situation interviewers have in mind when they ask for `O(1)`.

### Interesting observations

- The switch method needs no lengths, but it does the same arithmetic as the length method: `p + c + 1 + q = q + c + 1 + p`.
- When `p = q`, the switch loop never switches: both pointers reach the junction on their first pass, after `p` steps, exactly like the "move together" idea. The switch only matters when the arms differ.
- The `0` step is essential. It plays the role of a shared "last station" for the case with no junction, so that both pointers can be equal there.
- The values in the nodes never matter for this problem. In many linked-list problems the values are only labels, and the structure is the arrows.
- The answer depends only on the arrows from `a` and from `b`. Changing any code, or any arrow of a station on neither line, never changes the answer.
- If the lines could loop, this method would not stop. Then you first use Floyd from `ring-road-loop-entry` to find each line's loop, and compare those.

### Common mistakes

- Comparing values (`val[pa] == val[pb]`) instead of the nodes.
- Walking both lines from their starts without lining them up.
- Printing the last common station.
- Jumping to the other start directly from the last station, which skips the `0` step and makes the no-junction case loop for ever.
- Jumping to your own start (`a` for `pa`) instead of the other one, which never fixes the difference.
- Forgetting the case `a == b`, or the case where one start is on the other line.

### How to check your answer by hand

For a small test, write both lines out in full. Then find the first station of line B that also appears in line A. That is the answer by definition, and it takes a minute. Then count `p`, `q`, `c`, and check that your switch loop needs exactly `p + q + c + 1` steps (or `p + q + 1` with no junction). If the step count is off, your handling of the `0` step is off.

### Reading the input safely

Each pair has three lines, and the middle one, the codes, is never used by the answer. It is still part of the input, so read it and throw it away; skipping it by mistake shifts every number that follows, and then the "arrows" you read are codes. In C and C++ a simple loop of reads into a dummy variable is enough; in Python, move the read position past `n` numbers. Also note that one input can hold up to 10,000 pairs, so do not build anything of size `5 · 10^4` per pair: allocate only what the pair needs.

### Edge cases our tests check

One station shared by both starts; two separate one-station lines with the same code; one start running into the other; lines of very different arm lengths; lines that join only at the last station; many stations with equal codes at the same distance from both starts (so comparing codes stops early); lines that never meet, including when every code is equal; thousands of tiny pairs; and two arms of `2.5 · 10^4` stations each, where comparing every pair is too slow.

### Why the tests look the way they do

The "twin" tests give stations at the same position on both lines the same code, so the value comparison stops at the first step on a station that is not the junction. Tests with very different arm lengths separate the "move together" idea from the right one, because with `p = q` both give the same answer. Long shared tails expose the "last station" answer. And the large tests with two long arms make the pair-check idea do hundreds of millions of steps.

### Interview follow-ups

- "Can you do it with the lengths instead?" Yes: count both lengths, move the longer one ahead by the difference, then walk together. Same time, same memory.
- "What if the lists might have loops?" Detect each loop with Floyd first (`ring-road-loop-entry`); two lists that both loop share a node only if they share the loop.
- "What if you may change the lists?" One trick reverses one list and measures lengths again; it works, but it changes data, and the switch trick needs no changes. The next chapter is about reversal.
- "Three trains from `a`, `b` and `c`: the first station on all three lines?" Find `j = firstCommon(a, b)`; the line from `j` is exactly the shared tail of A and B. Then `firstCommon(j, c)` is the first station on all three (or `-1` if either call gives `-1`).
- "How long is the shared part?" After the loop, walk from the junction to the end and count: that is `c`. Then `p = lenA − c` and `q = lenB − c` if you need them.
- "Compare the second half of a list with its first half." Again two pointers must be brought into step before comparing; `mirror-coach-colours` does it with a middle pointer.

**Reflection links a new idea to an old one: Floyd made two pointers meet by giving them different speeds; here they have the same speed, so we give them the same total distance instead, and two walks of equal length that end on the same road must step onto that road at the same moment.**
