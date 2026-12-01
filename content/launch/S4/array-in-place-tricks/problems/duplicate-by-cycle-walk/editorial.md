## Problem

**Given `n + 1` numbers `a[0..n]`, each between 1 and `n`, where exactly 1 value appears more than once (2 times or many times), print that value. The slips must not be reordered or marked.**

```
Input:
7
5 1 4 2 6 7 3 6

Output:
6
```

Number 6 is on the 5th slip and on the 8th slip. Every other number from 1 to 7 is on exactly 1 slip. So the answer is 6.

## Understand The Problem

Let's slow down before writing anything. The task itself is easy to say: find the repeated number. What makes it interesting is the **rule in the story**: the nurse may not shuffle the slips and may not write on them. In interview language that is "**the array is read-only**". Interviewers usually add a second rule: "**use only O(1) extra memory**". Our judge cannot check either rule. A solution that copies the numbers into a seen array passes every test, and we will write that version too. But the reason this problem exists is the trick that obeys both rules, and that trick is what this editorial teaches.

The shape of the input and output first:

```
read n -> read n + 1 numbers a[0..n], each in 1..n -> print 1 number: the one that repeats
```

Here is Sample 1 as a table. The top row is the slot (the position, counted from 0), the bottom row is the number on the slip:

| slot i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 5 | 1 | 4 | 2 | 6 | 7 | 3 | 6 |

Number 6 sits in slot 4 and in slot 7. Nothing else repeats.

**Why must some number repeat?** There are `n + 1` slips and only `n` different numbers that can be printed. Put each slip into a box labelled with its number: `n + 1` slips into `n` boxes means some box gets at least 2 slips. This is the **pigeonhole principle**. The statement adds a promise on top of it: exactly 1 number repeats. So the answer always exists and is unique.

### Questions about the input

- How big is `n`? **From 1 to 1.4 · 10^5.** So there are up to 140,001 slips.
- What range are the numbers in? **From 1 to `n`.** Never 0 and never more than `n`. This detail is the key to the fast trick, so remember it.
- How many times can the repeated number appear? **2 times, or more.** With `n = 4` all 5 slips can show 4, as in Sample 3.
- If it appears 3 times, what happens to the other numbers? **Some numbers are missing.** `n + 1` slips, the repeated value uses `k` of them, the other `n + 1 - k` slips hold different numbers, so `n - 1 - (n + 1 - k) = k - 2` numbers are on no slip at all.
- Can 2 different numbers both repeat? **No.** The input promises exactly 1.
- Does the order matter? **Not for the answer.** The answer is a value, not a position. But the order is the "record of the jam", so we must not change it.

### Questions about the output

- How many numbers to print? **Exactly 1**, the repeated value, on its own line.
- Can it be 1? **Yes.** Can it be `n`? **Yes.** Our tests check both ends.
- Do we print where it appears? **No.** Only the value.

> **Note:** When an interviewer says "find the duplicate", always ask 3 things before you code: "Can I change the array?", "How much extra memory may I use?" and "Does the duplicate appear exactly twice?". Each answer changes which solution is right. This problem is the hardest combination: read-only, O(1) memory, and any number of copies.

## Coming Up With The Solution

Let's collect a few examples by hand first.

**Example 1:** `n = 7`, slips `5 1 4 2 6 7 3 6` → `6`.

**Why this example?** It is the plain case: the value repeats exactly twice and every other number appears once. Every correct method must handle it, and it is the one we will trace step by step later.

**Example 2:** `n = 5`, slips `2 4 2 1 2 3` → `2`.

**Why this example?** Number 2 appears 3 times and number 5 is on no slip. It breaks every method that assumes "exactly twice", most of all the sum formula below.

**Example 3:** `n = 4`, slips `4 4 4 4 4` → `4`.

**Why this example?** The extreme case: one value fills every slip, and 3 of the 4 numbers are missing. It also makes the answer equal to `n`, the largest allowed value.

**Example 4:** `n = 5`, slips `1 2 3 4 5 5` → `5`.

**Why this example?** Look at slot 5: it holds 5, its own slot number. We will soon read slots as arrows, and this slot is an arrow that points to itself, a loop of length 1. Such small loops are where several wrong solutions accidentally pass, so they are worth keeping in mind.

**A wrong turn first.** Many of us remember a neat trick from an earlier chapter: if the numbers 1 to `n` are all present and 1 of them is extra, then the extra one is `sum(a) - (1 + 2 + ... + n) = sum(a) - n(n + 1)/2`. On Example 1: the sum is `5 + 1 + 4 + 2 + 6 + 7 + 3 + 6 = 34` and `7 · 8 / 2 = 28`, so the trick says `34 - 28 = 6`. Correct! Now Example 2: the sum is `2 + 4 + 2 + 1 + 2 + 3 = 14` and `5 · 6 / 2 = 15`, so the trick says `-1`. **But this gives the wrong answer!** The answer is 2. The sum formula silently assumes that every number from 1 to `n` is present. With 3 copies of 2, the number 5 is missing, and the difference mixes "one extra 2, one more extra 2, minus a missing 5" into a single number that means nothing. **Lesson: a formula that compresses the whole array into 1 or 2 numbers only works when you know exactly what is missing and what is extra. Here we don't.**

A second idea: **sort the slips**, then the repeated value sits next to itself. That is correct and takes O(n log n). But sorting reorders the slips, which the story forbids; sorting a copy needs O(n) extra memory. It is a fine checker (our brute solution in Python does exactly this), but it breaks both rules.

### Brute force

The idea that obeys both rules with no cleverness at all: compare every pair of slips.

```
for i = 0 .. n:
    for j = i + 1 .. n:
        if a[i] == a[j]: print a[i] and stop
```

It is clearly correct: the repeated value is on at least 2 slips, so some pair `(i, j)` matches, and no other value can match. It only reads the array and uses 2 index variables, so it is read-only and O(1) memory. Both rules are kept.

How slow is it? The number of pairs among `n + 1` slips is `(n + 1) · n / 2`. For `n = 1.4 · 10^5` that is about `9.8 · 10^9` comparisons. The loop stops at the first match, so a lucky input finishes early, but when the 2 copies are the last 2 slips, it reads almost every pair. Our C++ version of this takes more than 3 seconds on such a test, against a limit of 1 second.

Where is the waste? Each slip is compared with all the slips after it, again and again, and the only thing we learn from each comparison is "equal or not". We never use the most special fact of this input: **every value is between 1 and `n`**.

### Better

Use the values as indexes. Make an array `seen` of size `n + 1`, all false. Go through the slips; for value `v`, if `seen[v]` is already true, `v` is the answer; otherwise set `seen[v] = true`.

```
seen = [false] * (n + 1)
for v in a:
    if seen[v]: print v and stop
    seen[v] = true
```

That is O(n) time and **it passes every test of this problem**. If you only want the green tick, this is enough, and in a contest it is what you should write. But it uses O(n) extra memory.

There is a famous in-place version from the lesson of this chapter: **mark with the sign**. Instead of a separate `seen`, flip `a[v]` to negative the first time you meet value `v`; if `a[v]` is already negative, `v` is the answer. Read each value with `abs`, because the slot you read may have been flipped earlier. That needs O(1) extra memory, but it **writes on the slips**, which breaks the read-only rule. You could flip the signs back at the end, but then the array is still changed while the code runs, and an interviewer who said "read-only" will not accept it.

So we have 3 ideas and each one breaks a rule: pairs are too slow, `seen` uses memory, sign marking writes. Is there a way to get O(n) time, O(1) memory and no writes at the same time? Yes, and the key is a picture.

### Optimal

**Read every slot as an arrow.** Slot `i` holds the number `a[i]`, which is between 1 and `n`. Slots go from 0 to `n`. So `a[i]` is itself a valid slot number, and we can draw an arrow from slot `i` to slot `a[i]`. Each slot has exactly 1 arrow going out. That is the same structure as a linked list where `a[i]` is the "next" pointer of node `i`.

Sample 1 as arrows:

```
slot:   0 -> 5 -> 7 -> 6 -> 3 -> 2 -> 4 -> 6 -> 3 -> ...
```

Start at slot 0: `a[0] = 5`, so go to slot 5. `a[5] = 7`, go to 7. `a[7] = 6`, go to 6. `a[6] = 3`, go to 3. `a[3] = 2`, go to 2. `a[2] = 4`, go to 4. `a[4] = 6`, and we are back at slot 6, which we visited before. From now on the walk goes round `6 -> 3 -> 2 -> 4 -> 6` forever. (Slot 1 is never visited: `a[1] = 1` is a little arrow pointing to itself, off the path. That is fine.)

The walk has the shape of the Greek letter rho: a **tail** `0 -> 5 -> 7`, then a **loop** `6 -> 3 -> 2 -> 4 -> 6`. Let's collect what we can prove.

**Observation 1: the walk from slot 0 must end in a loop.** Every slot has an outgoing arrow, so the walk never stops. There are only `n + 1` slots, so after at most `n + 1` steps some slot repeats, and from then on the walk repeats too.

**Observation 2: slot 0 is not on the loop.** No arrow points to slot 0, because no slip shows 0. A slot on the loop is entered by the loop itself, so slot 0 is always on the tail. The tail has at least 1 step.

**Observation 3: the slot where the loop starts has 2 arrows coming in.** Call it `e` (for "entrance"). One arrow comes from the last slot of the tail (call it `p`), the other from the last slot of the loop (call it `q`). They are different slots, because `p` is on the tail and `q` is on the loop. Both point to `e`, so `a[p] = a[q] = e`: **the value `e` is on 2 slips**. Exactly 1 value repeats, so `e` is the answer.

In Sample 1: the entrance is slot 6. The tail ends at slot 7 (`a[7] = 6`) and the loop ends at slot 4 (`a[4] = 6`). Slots 4 and 7 both hold 6. That is the duplicate.

So the problem is now: **find the start of the loop in a linked list, without marking anything.** That is a classic, and the classic answer is **Floyd's cycle walk**, also called the tortoise and the hare.

**Phase 1: find any slot on the loop.** Put 2 walkers at slot 0. `slow` takes 1 step per round, `fast` takes 2 steps per round. Both get stuck in the loop. Once both are in it, `fast` gains 1 slot on `slow` every round, so the gap closes by 1 each round and they must land on the same slot within at most 1 trip round the loop. Call that slot the meeting point.

**Phase 2: find the entrance.** Put `slow` back at slot 0, keep `fast` at the meeting point, and now move **both 1 step per round**. The slot where they meet is the entrance.

Why does phase 2 work? Let the tail have `T` steps (from slot 0 to the entrance) and the loop have length `C`. Number the slots along the walk: position 0 is slot 0, position `T` is the entrance, and from there the positions go round the loop, so positions `x` and `x + C` (both at least `T`) are the same slot.

- In phase 1, after `k` rounds `slow` is at position `k` and `fast` at position `2k`. They are on the same slot when both are on the loop (`k ≥ T`) and the gap `2k - k = k` is a multiple of `C`. So they meet after `k` rounds, where `k` is a multiple of `C`.
- In phase 2, `slow` starts at position 0 and `fast` at position `k`. After `T` rounds `slow` is at position `T`, the entrance, and `fast` is at position `k + T`. Since `k` is a multiple of `C`, position `k + T` is the same slot as position `T`. **They both stand on the entrance after exactly `T` rounds.**
- They cannot meet earlier: before round `T`, `slow` is still on the tail and `fast` is on the loop, and no slot is on both.

Let's run Sample 1, with `T = 3` (tail `0 -> 5 -> 7`, then 6) and `C = 4` (loop `6 3 2 4`).

Phase 1. Our code starts with `slow = a[0] = 5` (1 step from slot 0) and `fast = a[a[0]] = a[5] = 7` (2 steps):

| round | slow | fast |
|---|---|---|
| start | 5 | 7 |
| 1 | a[5] = 7 | a[a[7]] = a[6] = 3 |
| 2 | a[7] = 6 | a[a[3]] = a[2] = 4 |
| 3 | a[6] = 3 | a[a[4]] = a[6] = 3 |

They meet at slot 3 after 4 steps of `slow`, and 4 is the smallest multiple of `C = 4` that is at least `T = 3`, as the proof says. Note that 3 is **not** the answer.

Phase 2. `slow = 0`, `fast = 3`:

| round | slow | fast |
|---|---|---|
| start | 0 | 3 |
| 1 | a[0] = 5 | a[3] = 2 |
| 2 | a[5] = 7 | a[2] = 4 |
| 3 | a[7] = 6 | a[4] = 6 |

They meet at 6 after `T = 3` rounds. Print 6.

Let's also check Example 3, slips `4 4 4 4 4`. Every arrow points to slot 4. The walk is `0 -> 4 -> 4 -> ...`: a tail of 1 step and a loop of length 1 (slot 4 points to itself). Phase 1 starts with `slow = a[0] = 4` and `fast = a[a[0]] = a[4] = 4`: they are already equal, so phase 1 does no rounds. Phase 2: `slow = 0`, `fast = 4`; 1 round gives `slow = a[0] = 4` and `fast = a[4] = 4`. Print 4. Correct.

And Example 2, slips `2 4 2 1 2 3` (slots 0 to 5). Walk: `0 -> 2 -> 2 -> ...`. Slot 2 holds 2, so the loop is just slot 2, and the tail is `0 -> 2`. Phase 1: `slow = a[0] = 2`, `fast = a[a[0]] = a[2] = 2`, equal at once. Phase 2: `slow = 0`, 1 round, `slow = 2`, `fast = a[2] = 2`. Print 2. The 3 copies of 2 did not confuse anything: Observation 3 only needs "at least 2 arrows into the entrance", and with 3 copies there are just more arrows coming in.

**Another wrong turn: printing the meeting point.** After phase 1 it is tempting to stop, because "we found where they meet, and the duplicate is where things repeat". On Sample 1 that prints 3. **But this gives the wrong answer!** The meeting point is just some slot on the loop, decided by where `slow` happened to be when the gap closed. Only the entrance has 2 arrows coming in. **Lesson: phase 1 proves that a loop exists and puts a walker on it; phase 2 is what finds the duplicate.**

**One more wrong turn: restarting phase 2 at `a[0]`.** Our phase 1 started `slow` at `a[0]`, so it feels natural to restart there too. Then in phase 2 `slow` is 1 step ahead of where the proof needs it. After `T - 1` rounds `slow` reaches the entrance while `fast` is 1 slot before it, and from then on they chase each other round the loop at the same speed, always 1 slot apart. **They never meet** (unless the loop has length 1, where "1 slot apart" is the same slot), and the program loops forever. **Lesson: phase 2 must start exactly where phase 1 started counting: slot 0, before any step.**

> **Note:** Our code starts phase 1 with `slow = a[0]` and `fast = a[a[0]]` instead of both at 0. That is the same as doing the first round before the loop, and it lets the loop test be a plain `while (slow != fast)`. If you start both at 0, you need a `do ... while` loop, or the condition is true before anything moves.

**Complexity boxes.** The brute force is O(n^2), the `seen` array is O(n) time with O(n) memory, sorting is O(n log n) and reorders. What could O(n) time with O(1) memory look like? It must read each slip a constant number of times and remember only a few numbers. "Follow the arrows with 2 pointers" is exactly that shape. And we cannot beat O(n), because any slip we never look at could be the second copy.

## Writing The Solution

The plan in code: read `n` and the `n + 1` slips into `a[0..n]`, run phase 1, reset `slow` to 0, run phase 2, print `slow`.

**C++.**

```cpp
int slow = a[0];
int fast = a[a[0]];
while (slow != fast) {
    slow = a[slow];
    fast = a[a[fast]];
}
slow = 0;
while (slow != fast) {
    slow = a[slow];
    fast = a[fast];
}
cout << slow << '\n';
```

Every value is at most `1.4 · 10^5`, so `int` is plenty. `a[a[fast]]` is safe: `a[fast]` is between 1 and `n`, a valid index of a vector of size `n + 1`. That is the whole reason the "values in 1..n" rule matters: **every value is also a valid index**.

**Java.**

```java
int slow = a[0];
int fast = a[a[0]];
while (slow != fast) {
    slow = a[slow];
    fast = a[a[fast]];
}
slow = 0;
while (slow != fast) {
    slow = a[slow];
    fast = a[fast];
}
System.out.println(slow);
```

The same 2 loops. The array is `int[] a = new int[n + 1]`, and it is only read: nothing in the program writes to `a` after the input is loaded. That is the read-only promise kept.

Sanity checks before submitting:

- **Is `a` really of size `n + 1`?** There are `n + 1` slips. Reading only `n` loses the last slip, and in Sample 1 that is the second copy of 6.
- **Does phase 2 start at slot 0, not at `a[0]`?** Restarting at `a[0]` loops forever when the loop is longer than 1.
- **Do we print `slow` after phase 2, not `fast` after phase 1?** `slow` and `fast` are equal at the end of phase 2, so either works there. After phase 1 neither is the answer.
- **Does phase 2 move `fast` 1 step, not 2?** With 2 steps the proof breaks and the walkers can meet at the wrong slot or never meet.
- **Does the code ever write to `a`?** It should not. That is the point of this solution.

**What if you only want to pass?** The `seen` array from "Better" is accepted too. In C++ it is `vector<char> seen(n + 1, 0);` and a loop over the slips; in Java `boolean[] seen = new boolean[n + 1];`. Say in an interview that you know it, and then say why you would still prefer Floyd when memory or write access is restricted.

[[code-tabs]]

The C++ and Java versions match line by line. The Python version is the same 2 loops; its `while` loops run at most about `3 · 1.4 · 10^5` steps in all, far below the time limit. The C version reads with `scanf` into a `malloc`'d array and prints with `printf`; the JavaScript version reads all of standard input at once and uses the same pointer moves.

## Testing / Reflection

Let's watch the code on Sample 1. Follow the 2 walkers through phase 1 until they meet at 3, then watch `slow` go back to slot 0 and both walkers reach slot 6 together.

[[visual:token-cycle-dry-run]]

Phase 1 moves `slow` through 7, 6, 3 and `fast` through 3, 4, 3: they meet at 3. Phase 2 moves `slow` through 5, 7, 6 and `fast` through 2, 4, 6: they meet at 6, which is printed.

**Time complexity:** O(n). In phase 1 `slow` takes `k` steps, where `k` is the smallest multiple of `C` that is at least `T` (and at least 1), so `k ≤ T + C ≤ n + 1`; `fast` takes `2k`. In phase 2 both take `T ≤ n` steps. That is at most about `4(n + 1)` array reads, about `5.6 · 10^5` for the largest input, against about `10^10` comparisons for the pair check.

**Space complexity:** O(1) extra: 2 integers, `slow` and `fast`. The input array itself is O(n), but we need it anyway to hold the slips, and we never write to it.

Interesting observations:

- **Values in 1..n are a hidden pointer structure.** Whenever an array's values are valid indexes of the same array, you can read it as a linked list (more exactly, a functional graph: every node has exactly 1 outgoing arrow).
- **Slot 0 is the safe starting point.** No value is 0, so nothing points to slot 0. That guarantees slot 0 is on the tail and the entrance has a tail arrow and a loop arrow. If the values were `0..n-1` in an array of size `n + 1`, you would start from the slot that no value can name, slot `n`.
- **The duplicate is the entrance, not just any slot on the loop.** Other slots on the loop have 1 incoming arrow from the walk.
- **Many copies do not hurt.** More copies only mean more arrows into the entrance; the walk from slot 0 still meets the loop at that value.
- **Floyd never writes and never remembers more than 2 positions.** That is why it is the answer to the interview version, and why sign marking or a `seen` array is not.

How we tested it:

- The brute force (sorting a copy) checked every small test.
- Small hand-made inputs: `n = 1`, all slips equal, the copies at both ends, a loop of length 1 (`a[i] = i`), and a loop through every number.
- Inputs with 3, 4, 50 and 70,000 copies catch the sum formula.
- Long tails with short loops and short tails with long loops make the meeting point differ from the entrance, which catches printing the meeting point and catches restarting at `a[0]`.
- 1.4 · 10^5 slips with the 2 copies as the last slips make the pair check read almost every pair and run far over the time limit.
- Answers 1 and `n` check both ends of the value range.

Common mistakes:

- Printing the meeting point of phase 1.
- Restarting phase 2 at `a[0]` (an endless loop) or moving `fast` 2 steps in phase 2.
- Reading only `n` numbers instead of `n + 1`.
- Using the sum formula, which needs "exactly twice and nothing missing".
- Starting both walkers at 0 with a plain `while (slow != fast)`, so phase 1 never runs.
- Comparing every pair: correct, but O(n^2).

Related problems in this chapter: `all-twice-badges` (several values appear twice; there the array may be changed, so sign marking is the tool), `mark-visited-rooms` (marking "seen" in place with the sign), `first-missing-positive-shelf` (index as hash with cyclic swaps) and `two-lost-seat-numbers` (2 missing values found with XOR, another O(1) memory trick).

Interview follow-ups:

- **What if 2 or more different values repeat?** The entrance still has 2 incoming arrows, so Floyd still prints a repeated value, but only 1 of them, the one the walk from slot 0 happens to reach. To list all of them you need a different tool, such as sign marking when writes are allowed.
- **What if you may change the array?** Then sign marking or cyclic placement (put value `v` into slot `v`) also give O(n) time and O(1) memory, and they can find every duplicate and every missing value in one pass.
- **Can we find the length of the loop too?** Yes: after phase 1, keep `fast` still and walk `slow` round the loop counting steps until it returns. That gives `C`.
- **Is there a version with fewer steps?** Brent's algorithm also finds a loop with O(1) memory, and usually with fewer array reads. Floyd is the one to explain on a whiteboard, because its proof fits in 3 lines.
- **Where else does this walk appear?** Detecting a loop in a linked list, finding the start of a loop in a linked list, and checking whether repeating a function (like "sum of squares of digits") ever comes back to a value.
- **What if the numbers do not fit in memory at all?** Then a binary search on the value works: count how many slips are at most `m`; if more than `m`, the duplicate is at most `m`. That reads the input O(log n) times and keeps O(1) memory, at O(n log n) time.

**Revision card:** slot `i` is an arrow to `a[i]`; the walk from slot 0 enters a loop whose start has 2 incoming arrows, the duplicate; phase 1 slow 1 step and fast 2 steps until equal; phase 2 slow from slot 0, both 1 step, meet at the answer; O(n) time, O(1) memory, read-only.

**When every value of an array is also a valid index, read the array as arrows: a repeated value becomes the place where a walk closes into a loop.**
