## Problem

**A train is a linked list of coaches: coach `i` has the colour code `val[i]` and the coach behind it is `nxt[i]`, with `0` after the last coach. Decide whether the codes read the same from both ends, using only a few variables, and leave the train exactly as it was. Print `YES` or `NO`, then the codes of the train from the first coach.**

```text
Input              Output
2                  YES
5 3                7 2 9 2 7
2 2 7 7 9          NO
5 4 1 0 2          5 8 6 5
4 2
6 5 5 8
3 4 0 1
```

Train 1 is `3 → 1 → 5 → 2 → 4`, with codes `7 2 9 2 7`: the same from both ends. Train 2 is `2 → 4 → 1 → 3`, with codes `5 8 6 5`: the ends match, but `8` and `6` do not. Each second line shows the train unchanged.

## Understand The Problem

Let's not jump to code. Checking "the same from both ends" on an array is a two-index loop. On a linked list it is a real problem, because a list only goes forwards.

> **Note:** When a linked-list problem feels like an easy array problem, ask what the array version needs that a list cannot give. Here the array version walks from the back. A singly linked list has no "back".

Let's break the statement into its **key parts**:

- The train is a **linked list** in arrays: `val[i]` is the value, `nxt[i]` the next coach, `0` the end.
- The list starts at coach **`h`**, and every coach is on it once. The **numbers are shuffled**: coach 1 is not the first coach.
- A **mirror train** reads the same forwards and backwards: a palindrome of codes.
- We may **change** the links while we work, but the train must be **restored**. The second output line checks that.
- We want **`O(1)` extra memory**: no copy of the codes.

Before any logic, let's write the shape of the functions:

```cpp
int reverseChain(vector<int>& nxt, int start) {
    // turn start → … → end into end → … → start, return the new first
}

bool isMirror(const vector<int>& val, vector<int>& nxt, int head) {
    // find the middle
    // reverse the second half
    // compare the halves
    // reverse the second half back
}
```

We don't know every line yet, but the plan is already four short steps.

### Questions about the input

- Can the train have one coach? **Yes.** One coach reads the same both ways: `YES`.
- Can codes repeat? **Yes**, of course; a mirror train needs repeats.
- Is coach `h` always coach 1? **No.** Always start from `h`.
- Are there coaches off the train? **No.** The chain from `h` visits all `n` coaches.
- How big? **The sum of `n` is up to `5 · 10^4`.**

### Questions about the changes we may make

- May we change the codes `val`? **We have no reason to.** The check only reads them, and the restore step only has to undo link changes.
- May we change the links `nxt`? **Yes, for a while**, as long as every link is back in place when the function returns.
- Could we build a second, reversed copy of the train? That is `O(n)` extra memory again, the same as copying the codes. The point is to reuse the links we already have.

### Questions about the output

- First line: **`YES` or `NO`**.
- Second line: **all `n` codes in train order**, from `h`. If we forget to restore the train, this line comes out short or wrong.
- Is an even length allowed to be a mirror? **Yes**: `9 9` and `1 2 2 1` are mirrors. There is no single middle coach then.

Why exactly is there no "back"? In an array, position `len − 1 − i` is one subtraction away. In a linked list, the only way to reach a coach is to start at the engine and follow `nxt` links, one by one. Each coach knows the coach behind it and nothing else; no coach knows the coach in front of it. So "the coach before this one" costs a whole walk from the engine. Every good method for this problem is a way to avoid paying that cost again and again.

Now the time budget. `5 · 10^4` coaches: `O(n)` is instant. A method that walks from the engine for every pair is about `n^2 / 2 ≈ 1.25 · 10^9` steps on one long train: too slow.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
codes in train order: 42                     answer: YES
```

**Why this example?** One coach. The "middle" is the only coach, the second half is empty, and nothing is compared. Code that assumes the second half has at least one coach crashes or prints nonsense here.

```text
codes in train order: 1 2 3 4 2 1            answer: NO
```

**Why this example?** Even length, and only the **two middle coaches** differ. The outer pairs `1-1` and `2-2` match. Any method that skips the middle pair says `YES`.

```text
codes in train order: 7 2 9 2 7              answer: YES
```

**Why this example?** Odd length. The middle coach (`9`) has no partner and must not be compared with anything. We will run this one by hand.

Some observations:

- **Observation 1.** A mirror check compares position `i` with position `len − 1 − i`, for `i` in the first half. The middle coach of an odd train has no partner.
- **Observation 2.** If we could walk the second half **backwards**, the check would be one loop: a pointer from the front, a pointer from the back, step together.
- **Observation 3.** We **can** make the second half walkable backwards: reverse its links. Reversing a chain needs only three variables. And because reversing twice gives back the original, we can undo it at the end.

Here is train 1 of the first sample drawn the way the coaches are really coupled, and the same train after step 2 of the plan below:

```text
before:   [3:7] → [1:2] → [5:9] → [2:2] → [4:7] → 0
           head            slow

after reversing the part after slow:
          [3:7] → [1:2] → [5:9] → [2:2] → 0
                                    ↑
          [4:7] ────────────────────┘          (4 → 2 → 0)
           second
```

Each box is `[coach number : code]`. After the reversal there are two chains: one from the engine, one from the guard van, and both end at coach 2. Walking them together compares the right pairs.

### Brute force

Copy the codes into an array in train order, then compare it with its reverse:

```python
codes = []
cur = head
while cur != 0:
    codes.append(val[cur])
    cur = nxt[cur]
answer = (codes == codes[::-1])
```

It is `O(n)` time, never touches the links, and it is correct. It uses `O(n)` extra memory for `codes`. With our limits, that passes every test. So why learn more? Because "check a list for a palindrome in `O(1)` space" is a standard interview question, and its answer trains the three skills of this chapter at once: the middle node, a pointer walk on two parts, and putting a list back.

What if we refuse the copy and refuse to change the links? Then to read position `len − 1 − i`, we walk from the engine every time. For each `i` in the first half, that is about `len` moves, so about `len^2 / 2` in all. On a mirror train of `5 · 10^4` coaches (where the loop never stops early) that is over a billion moves: **TLE**.

### Optimal

We follow the plan, one step at a time.

**Step 1: find the end of the first half.** This is the middle-node method from the lesson, with one careful choice. `slow` and `fast` start at `head`. While `fast` can make two moves (`nxt[fast] != 0` and `nxt[nxt[fast]] != 0`), move `slow` by 1 and `fast` by 2.

Which coach does `slow` stop on? Let's check both parities:

```text
odd, 5 coaches:   c1 c2 c3 c4 c5
  start  slow=c1 fast=c1
  round  slow=c2 fast=c3
  round  slow=c3 fast=c5    nxt[c5] = 0: stop      slow = c3, the middle

even, 4 coaches:  c1 c2 c3 c4
  start  slow=c1 fast=c1
  round  slow=c2 fast=c3    nxt[nxt[c3]] = 0: stop  slow = c2, the FIRST middle
```

So with this condition, `slow` stops on the **last coach of the first half**: the middle for an odd length, the first of the two middles for an even length. The second half starts at `nxt[slow]` in both cases, and it is never longer than the first half.

> **Note:** The loop condition decides which middle you get. `while fast and fast.next` (here: `fast != 0 and nxt[fast] != 0`) stops on the **second** middle for even lengths. Both are "the middle"; only one is the right one for a given job. Here we need the end of the first half.

**Step 2: reverse the second half.** Here is the small reverse loop. The next chapter studies it in depth; we need just this much now. Walk the chain with `cur`, keep the coach before it in `prev`, and turn each link around:

```python
def reverse_chain(nxt, start):
    prev = 0
    cur = start
    while cur != 0:
        after = nxt[cur]   # remember where to go next
        nxt[cur] = prev    # turn this coach's link around
        prev = cur         # step forward
        cur = after
    return prev            # the old last coach is the new first
```

The three variables are `prev`, `cur` and `after`. The order of the four lines matters: we must save `nxt[cur]` in `after` **before** we overwrite it, or we lose the rest of the chain.

Let's trace it on the chain `2 → 4` (coach 2 then coach 4, then `0`):

```text
          prev  cur  after   change
start       0    2
step 1      2    4     4     nxt[2] = 0
step 2      4    0     0     nxt[4] = 2
return 4: the chain is now 4 → 2 → 0
```

**Step 3: compare.** Put `p` on `head` and `q` on the new first coach of the reversed half. While `q != 0`, compare `val[p]` and `val[q]`, then move both. We loop on `q` because the reversed half is the **shorter** one (or equal): when it ends, every pair has been checked, and for an odd train `p` stops just at the middle coach, which needs no partner.

**Step 4: restore.** Reverse the second half again, and link it after `slow`: `nxt[slow] = reverse_chain(nxt, second)`. Reversing twice gives the original order, and the new first coach of the second reversal is the old first coach of the second half, exactly what `nxt[slow]` was at the start.

Why does `slow` still point somewhere sensible during the check? After step 2, `nxt[slow]` still holds the old first coach of the second half. That coach is now the **last** of the reversed half, and its `nxt` is `0`. So the first half, walked from `head`, is `head … slow`, then that one coach, then `0`. We never walk past `slow` with `p` in step 3 (we stop on `q`), so this odd state is harmless, and step 4 fixes it.

Let's run all four steps by hand on train 1 of the first sample: `h = 3`, `val[1..5] = 2 2 7 7 9`, `nxt[1..5] = 5 4 1 0 2`. The train is `3 → 1 → 5 → 2 → 4`, with codes `7 2 9 2 7`.

```text
Step 1     slow  fast   check
start        3     3
round 1      1     5    nxt[3] = 1, nxt[1] = 5
round 2      5     4    nxt[5] = 2, nxt[2] = 4
stop                    nxt[4] = 0          slow = 5 (code 9, the middle)

Step 2     reverse the chain from nxt[5] = 2:  2 → 4  becomes  4 → 2
           second = 4, nxt[4] = 2, nxt[2] = 0

Step 3     p (code)   q (code)
           3 (7)      4 (7)    same
           1 (2)      2 (2)    same
           5          0        q is 0: stop, every pair matched -> YES

Step 4     reverse 4 → 2 back to 2 → 4, set nxt[5] = 2
           the train is 3 → 1 → 5 → 2 → 4 again: prints 7 2 9 2 7
```

Train 2: `h = 2`, codes in train order `5 8 6 5` (coaches `2 → 4 → 1 → 3`). Step 1 stops `slow` on coach 4 (first middle). Step 2 reverses `1 → 3` into `3 → 1`. Step 3 compares coach 2 with coach 3 (`5` and `5`: same), then coach 4 with coach 1 (`8` and `6`: different). The answer is `NO`. Step 4 still runs and restores the train.

Now the even case with a trap, train 3 of the second sample: codes `1 2 3 4 2 1` in train order (coaches `6 → 5 → 4 → 3 → 2 → 1`).

```text
Step 1     slow  fast
start        6     6
round 1      5     4
round 2      4     2     nxt[2] = 1, nxt[1] = 0: stop      slow = 4 (code 3)

Step 2     reverse 3 → 2 → 1  into  1 → 2 → 3,  second = 1

Step 3     p (code)   q (code)
           6 (1)      1 (1)    same
           5 (2)      2 (2)    same
           4 (3)      3 (4)    different -> NO

Step 4     reverse 1 → 2 → 3 back and set nxt[4] = 3
```

The third pair is the middle pair, coach 4 with coach 3, and it is the only one that differs. Our loop reaches it because `slow` stopped on the **first** middle, so the second half is `3, 2, 1`: three coaches, the same count as the first half.

**Why does reversing twice give back the same train?** The reverse loop turns every arrow `x → y` inside the chain into `y → x`, and makes the old first coach point to `0`. Doing it again turns each `y → x` back into `x → y`, and makes the old last coach (now first) point to `0` again, as it did at the start. So the chain is exactly as before, and the function returns its old first coach, which we link after `slow`. Nothing else in the train was touched: step 2 only changed links inside the second half.

> **Note:** Restore on **every** path. A function that returns `NO` early, before step 4, leaves a broken train behind. In our code the loop only sets `ok = False` and breaks, so step 4 always runs.

Now the wrong turns. Each one is a bug from real code, and each one is caught by our tests.

**Wrong turn 1: forget to restore.** The answer line is right, but the second line walks the broken train: `head … slow`, then one coach, then `0`. On train 1 it prints `7 2 9 2`, not `7 2 9 2 7`: the last coach is lost. In an interview, the bug is silent: the function "works", and some other code breaks later. **Lesson: when you borrow a data structure, give it back as you found it, and test that you did.**

**Wrong turn 2: the second middle.** With the loop `while fast != 0 and nxt[fast] != 0`, on an even train `slow` stops on the **second** middle, and reversing `nxt[slow]` leaves the first middle unpaired with the second. On train 3 of the second sample (`1 2 3 4 2 1`) the middle pair `3` and `4` is never compared, and the code says `YES`. **Lesson: on even lengths, know which middle your loop gives, and draw the 4-coach case.**

**Wrong turn 3: loop on the wrong pointer.** Writing `while p != 0` instead of `while q != 0`. The walk from `head` during the check is **longer** than the reversed half: it still reaches the old first coach of the second half (now the tail of the reversed half), and for an odd train the middle coach too. When `q` is already `0`, the loop compares an extra coach with `val[0]`, which is not a real code, and says `NO` for every mirror train. **Lesson: loop on the shorter side, and know which side that is.**

> **Note:** Before you read the code below, try writing `reverse_chain` yourself from the four-line description, then trace it on a chain of three coaches. Producing the code from memory, even badly, and then fixing it teaches more than reading a correct version twice.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the middle loop condition `nxt[fast] != 0 and nxt[nxt[fast]] != 0`, so `slow` ends the first half? Yes.
- Does `reverseChain` save `nxt[cur]` before changing it? Yes, in `after`.
- Does `reverseChain(nxt, 0)` work for an empty second half (a 1-coach train)? Yes: the loop does not run, and it returns `0`.
- Does the compare loop run **while `q != 0`**? Yes.
- Is the second half reversed back and linked with `nxt[slow] = …` on every path, including `NO`? Yes.
- Is the output walk done **after** `isMirror` returns, from `h`? Yes, so it shows the real state of the train.

As always in this chapter, the list comes as arrays because judges read text: `nxt[x]` is `x->next` in C++ and `x.next` in Java. Changing `nxt[cur] = prev` is exactly changing a node's `next` pointer. With real nodes the code is the same, line for line.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Watch `slow` stop on the middle, the pairs being checked from both ends, and the last frame of each train, where the second half is put back.

[[visual:mirror-dry-run]]

### What is the time complexity?

Step 1 is `n / 2` rounds. Step 2 walks the second half once, step 3 at most once, step 4 once more. The final print walks the whole train. Each step is `O(n)`, so the time complexity is `O(n)` per train and `O(sum of n)` overall.

Let's count more exactly for a train of `n` coaches: step 1 makes about `n / 2` rounds, steps 2 and 4 each touch `n / 2` coaches, step 3 at most `n / 2` pairs, and the print `n` coaches. That is about `3n` pointer moves in all, a few hundred thousand for the whole input. The copy-based brute force makes about `2n` moves, so the two are equally fast in practice; the only difference is memory.

### What is the space complexity?

`slow`, `fast`, `p`, `q`, `ok`, and the three variables of the reverse loop: `O(1)` extra space. We do change the links, but only for a while, and only by reusing the `nxt` array we were given.

### Interesting observations

- The method "modifies, then restores". It is `O(1)` space only because changing links costs nothing; if the list were read-only, you would need the `O(n)` copy.
- In a program with several threads, another thread reading the list during the check would see a broken list. That is why some teams forbid this trick in shared code and accept the `O(n)` copy instead. Knowing both, and when each is right, is the real skill.
- The middle loop is the same as in the lesson; only the choice of middle matters here.
- Looping on `q` works for both parities: for an odd train the reversed half has one coach fewer than the walk from `head` up to `slow`, and for an even train it has the same count as the first half; either way it is never longer.
- After step 2, the list is briefly a **Y** turned on its side: two chains (`head … slow` and the reversed half) that both end at the old first coach of the second half. It is the same Y shape as `branch-lines-junction`, which is a nice way to picture it.

### What about recursion?

There is a well-known recursive trick: recurse to the end of the list, and on the way back compare each coach with a pointer that moves forward from the head. It does not change any link, and it is short. But each coach is one stack frame, so a train of `5 · 10^4` coaches needs `5 · 10^4` frames. That is `O(n)` hidden memory, which defeats the purpose, and in Python or in Java with a default stack it can crash with a stack overflow. For a list problem with a large `n`, an explicit loop is the safer choice.

### Common mistakes

- Forgetting to restore, or returning early before restoring.
- Choosing the second middle with `while fast and fast.next`.
- Looping on `p` instead of `q`.
- Overwriting `nxt[cur]` before saving it in the reverse loop, which cuts the chain.
- Starting from coach 1 instead of coach `h`.
- Comparing coach numbers instead of codes. (Here, unlike in the junction problem, we want **values**.)
- Printing the second line from the train as it was **read**, not as it is **now**. That hides a missing restore instead of showing it.

### A quick check by hand

For any small train, write the codes in train order and read them backwards; that is the answer by definition. Then write the train again as it should look after your function: it must be the same line. If your printed second line is shorter than `n` codes, your restore step is missing or runs on the wrong coach; if it is the right length but in a different order, your restore links the reversed half after the wrong coach.

### Which middle, when?

The middle loop appears in many problems, and the right middle depends on the job:

```text
job                                        loop condition                   slow stops on
end of the first half (this problem)       fast.next and fast.next.next     first middle
"return the middle node" (second middle)   fast and fast.next               second middle
split into halves, first half not shorter  fast.next and fast.next.next     first middle
```

For odd lengths both conditions give the same coach. Only even lengths tell them apart, which is why every test plan for a middle-node problem must have even-length lists.

### Many trains in one input

There can be up to 10,000 trains. Our method keeps no state between trains: each call builds nothing, and the arrays of one train are read fresh. The only thing to watch is the output: build it in one string (or a `StringBuilder` in Java) and print once, because printing 10,000 pairs of lines one call at a time can be slow in some languages.

### How to test your version

Write a checker that builds a random train from a list of codes, runs your function, then walks the train and compares it with the original list. Test lengths 1, 2, 3 and 4 by hand first: they cover "no second half", "one pair", "middle with no partner", and "two middles". Then try codes from a tiny range like `1..2`, where mirrors are common and near-mirrors (one coach changed) are common too.

### Edge cases our tests check

One-coach trains; two coaches, equal and different; three coaches; trains where only the outer pair differs; trains where only the two middle coaches differ (even length); a coach next to the middle that differs (odd length); every code equal; long mirror trains of even and odd length; codes at the limits 1 and 1000; and thousands of short trains, where any leftover from the previous train would show.

### Why the tests look the way they do

Every test prints the whole train again, so any solution that does not restore fails on almost every test. The "only the middle pair differs" trains exist for the second-middle bug, which compares every other pair correctly. Mirror trains exist in every group, because the "loop on `p`" bug says `NO` to all of them. And the long mirror trains make the walk-from-the-engine idea do over a billion moves, because a mirror train never stops the comparison early.

### Interview follow-ups

- "Can you do it without changing the list?" Not in `O(n)` time with `O(1)` space on a singly linked list in a simple way; use the `O(n)` copy, or recursion, which also uses `O(n)` stack.
- "What if the list is doubly linked?" Then walk from both ends with two pointers, no reversal needed.
- "Find the middle and split the list into two halves for good." The same step 1, then set `nxt[slow] = 0`.
- "Reorder the train as first, last, second, second-last, …" The same first two steps (middle, reverse the second half), and then weave the two halves together instead of comparing them.
- "Where do two lists meet?" A different pair of pointers that must be brought into step; see `branch-lines-junction`.

**Reflection links a new idea to an old one: the slow and fast pointers that detect loops in `ring-road-loop-entry` and measure them in `parikrama-path-lengths` here simply find the middle, and a short reverse loop turns a one-way list into something we can read from both ends, as long as we turn it back afterwards.**
