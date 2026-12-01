## Problem

**There are `n + 1` slips `a[1] … a[n + 1]`, each with a roll number from `1` to `n`. Exactly one roll number appears more than once (maybe many times). Find it without changing the array and with only a few extra variables.**

```text
Input          Output
2              5
5              1
2 5 1 5 4 3
1
1 1
```

In box 1, roll number 5 is on slips 2 and 4. In box 2 there is one student and two slips, both saying 1.

## Understand The Problem

Let's not jump to code. This problem looks like an array problem and is really a linked-list problem in disguise. Seeing the disguise is the whole skill.

> **Note:** When an array holds numbers that are also valid **indices** of the same array, you can read it as a graph: each index points to the index stored in it. Keep this in your pocket; it turns many "find the duplicate" and "find the cycle" puzzles into problems you already know.

Let's break the statement into its **key parts**:

- There are **`n + 1` slips** and only **`n` possible numbers**, so by the pigeonhole principle at least one number repeats. The statement promises **exactly one** number repeats.
- The repeated number can appear **many** times, and then some other numbers are **missing**.
- We must not **change** the array: no sorting in place, no writing marks into it.
- We may use only **`O(1)` extra memory**: no `seen` array of size `n`.
- The judge can check only the answer, not the two rules. They are the point of the exercise.

Before any logic, let's write the shape of the function:

```cpp
int findRepeat(const vector<int>& a, int n) {
    // read a as arrows i -> a[i]
    // find where the chain from some start enters its loop
    // that slip number is the repeated roll number
}
```

The `const` in the signature is the "do not change" rule written in C++.

### Questions about the input

- Can the repeated number appear more than twice? **Yes.** In the second sample, 2 is on four slips.
- Can some roll numbers be missing? **Yes**, exactly when the repeat appears three or more times.
- Can a slip hold its own position, like `a[1] = 1`? **Yes.** That is an arrow from slip 1 to itself.
- Can any slip hold `n + 1`? **No.** Numbers are `1 … n`. This fact is the key to the start.
- How big? **The sum of `n` is up to `10^5`.**

### Questions about the arrows

- How many arrows leave a slip? **Exactly one**, to slip `a[i]`.
- How many arrows can enter a slip? **Any number.** Slip `x` gets one arrow for every slip that holds `x`. So the repeated number gets two or more, missing numbers get none, and the rest get exactly one.
- Is there a "null"? **No.** Every value is a real slip number, so a walk never ends. This is the one big difference from the linked lists earlier in this chapter.

### Questions about the output

- One number per box, the repeated value. It is always there and always unique.
- Do we print how many times it repeats, or where? **No**, only the value itself.

### Why the two rules matter

A judge sees only your output, so a `seen` array or a sort passes. Then why does the statement insist? Because in real programs the array is often not yours to touch or copy. It may be shared with other code that expects the original order; it may be a huge read-only file mapped into memory, where a second copy does not fit; or many threads may read it at once. "Find the duplicate, read-only, `O(1)` space" is the interview form of exactly those situations. We keep the rules honestly here so that the method is ready when it matters.

Now the time budget: `10^5` slips. `O(n)` or `O(n log n)` is fine. Comparing every pair of slips is about `5 · 10^9` comparisons on one big box: too slow.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1, slips: 1 1                          answer: 1
```

**Why this example?** The smallest box. Two slips, one number. Any method must handle `n = 1`.

```text
n = 4, slips: 2 2 2 2 1                    answer: 2
```

**Why this example?** The repeat is on four slips and 3, 4 are missing. Tricks that assume "every number once, one number twice" break here.

```text
n = 3, slips: 1 3 3 2                      answer: 3
```

**Why this example?** Slip 1 holds 1, so slip 1 points to itself: a loop of one slip that has nothing to do with the repeat. A method that starts walking at slip 1 is trapped in that loop.

Some observations:

- **Observation 1.** Draw an arrow from each slip `i` to slip `a[i]`. Every slip has **exactly one** arrow going out, like a node with one `next`. So walking the arrows from any slip is walking a linked list.
- **Observation 2.** The walk can never end (there is no `0`, every arrow lands on a real slip), and there are only `n + 1` slips. So the walk must repeat a slip, and from then on it loops: the rho shape `ρ` of this chapter, a tail and a loop.
- **Observation 3.** Two slips that hold the **same** number point to the **same** slip. So the repeated number is the one slip with **two or more arrows coming in**. Every other number has at most one arrow coming in.
- **Observation 4.** No slip holds `n + 1`, so **no arrow comes into slip `n + 1`**. A walk that starts there can never come back to it: slip `n + 1` is on the tail, never on a loop.

Let's draw box 1 of the first sample, `a[1..6] = 2 5 1 5 4 3`:

```text
slip:    1  2  3  4  5  6
a[slip]: 2  5  1  5  4  3

walk from slip 6:  6 → 3 → 1 → 2 → 5 → 4 → 5 → 4 → …
tail: 6, 3, 1, 2   (mu = 4)        loop: 5 → 4 → 5   (lam = 2)

arrows into slip 5: from slip 2 (a[2] = 5) and from slip 4 (a[4] = 5)
```

The loop is entered at slip 5, and slip 5 has two arrows in: one from the tail (slip 2) and one from the loop (slip 4). Both hold the number 5. That is not luck.

**The key claim.** Start the walk at slip `n + 1`. Let `e` be the first slip of the loop. Then `e` is the repeated roll number.

**Proof.** The walk reaches `e` twice: once coming from the tail, from some slip `p`, and once coming round the loop, from some slip `q` (the last slip of the loop). Because slip `n + 1` is never on the loop (Observation 4), the tail has at least one slip, so `p` exists, and `p` is on the tail while `q` is on the loop: `p ≠ q`. Both point to `e`, so `a[p] = a[q] = e`. Two different slips hold `e`, so `e` repeats. Only one number repeats, so `e` is the answer.

So the problem is exactly "find where the loop starts" from `ring-road-loop-entry`, on the list `i → a[i]` with head `n + 1`.

### Brute force

Keep a `seen` array of ticks. Read the slips; the first number that is already ticked is the answer.

```python
seen = [False] * (n + 1)
for x in a[1..n+1]:
    if seen[x]:
        return x
    seen[x] = True
```

`O(n)` time, never changes `a`, and passes every test: `10^5` ticks are nothing for a 256 MB limit. But it breaks the memory rule. Another simple idea, sorting, finds the repeat as two equal neighbours, but sorting **in place** changes the array, and sorting a **copy** needs `O(n)` memory again.

What if we keep both rules and just compare? For each slip, look at every later slip and check for the same number. That is `O(1)` memory and changes nothing, but it is `O(n^2)`. When the two copies are the last two slips, the loop runs almost to the end: about `5 · 10^9` comparisons for `n = 10^5`. **TLE.**

Why does the sum trick look right so often? If the slips are exactly `1 … n` plus one extra copy of `d`, then `sum(a) = n(n + 1)/2 + d`, and subtracting gives `d`. The moment `d` appears three times, one number `m` must be missing, and the sum becomes `n(n + 1)/2 + 2d − m`: no longer `d`. The trick answers a different, easier problem.

There is also a clever middle road worth knowing. Count how many slips are `≤ mid`. If there are more than `mid`, the repeat is in `1..mid` (pigeonhole again), otherwise it is in `mid + 1..n`. Binary search on `mid` gives the answer in `O(n log n)` time and `O(1)` memory, without changing the array. It is a correct and fast enough answer here. Floyd does better: `O(n)`.

Let's see the counting idea on `2 2 2 2 1` (`n = 4`):

```text
lo = 1, hi = 4
mid = 2: slips <= 2 are 2, 2, 2, 2, 1  -> 5 slips > 2, so the repeat is in 1..2
mid = 1: slips <= 1 are 1              -> 1 slip, not > 1, so the repeat is in 2..2
answer 2
```

Why does "more than `mid` slips are `≤ mid`" prove the repeat is in `1..mid`? Those slips hold only `mid` different possible values, so two of them must share a value. Each round halves the range and reads all `n + 1` slips once: `O(n log n)` in total.

### Optimal

Run Floyd's method on the list `i → a[i]`, starting at slip `n + 1`. Moving one step means `x = a[x]`; moving two steps means `x = a[a[x]]`.

**Phase 1.** `slow = fast = n + 1`. Repeat: `slow = a[slow]`, `fast = a[a[fast]]`, until `slow == fast`. Because the walk always enters a loop (Observation 2), they always meet, and there is no "end of list" to check: an arrow always exists.

**Phase 2.** Put `slow` back on `n + 1`, keep `fast` on the meeting slip, and move both one step at a time until they are equal. The proof from the ring-road problem applies word for word: the meeting slip is `k` steps past the entry, `mu + k` is a whole number of laps, so after `mu` steps both stand on the entry.

**Answer.** Return the slip number where they meet, `slow`. Not `a[slow]`: the entry is the slip that **is pointed to** twice, and its own number is the repeated roll number.

Let's run it on box 1: `n = 5`, `a[1..6] = 2 5 1 5 4 3`.

```text
Phase 1        slow   fast
start            6      6
round 1          3      1      slow = a[6] = 3,  fast = a[a[6]] = a[3] = 1
round 2          1      5      slow = a[3] = 1,  fast = a[a[1]] = a[2] = 5
round 3          2      5      slow = a[1] = 2,  fast = a[a[5]] = a[4] = 5
round 4          5      5      slow = a[2] = 5,  fast = a[a[5]] = 5   -> meet at slip 5

Phase 2        slow   fast
reset            6      5
move 1           3      4
move 2           1      5
move 3           2      4
move 4           5      5      -> they meet at slip 5: the answer is 5
```

Here `mu = 4` and phase 2 took exactly 4 moves. The pointers met in phase 1 on slip 5, which happens to be the entry too; phase 2 still walks the full `mu` steps, with `fast` going round the loop of 2 twice.

Box 2: `n = 1`, `a[1..2] = 1 1`. Start at slip 2. Phase 1: `slow = a[2] = 1`, `fast = a[a[2]] = a[1] = 1`: they meet at once on slip 1. Phase 2: `slow = 2`, one move gives `slow = 1`, `fast = a[1] = 1`. Answer 1.

Now the trap example, box 2 of the second sample: `n = 3`, `a[1..4] = 1 3 3 2`.

```text
walk from slip 4:  4 → 2 → 3 → 3 → …     tail 4, 2; loop 3 → 3; entry 3   (correct)
walk from slip 1:  1 → 1 → 1 → …         no tail; loop 1 → 1; entry 1   (wrong)
```

From slip 4, the entry 3 has two arrows in, from slip 2 and from slip 3 itself, and indeed `a[2] = a[3] = 3`. From slip 1 the walk never leaves a loop of one slip, so "the entry" is slip 1, which has only one arrow in (its own). The proof needed a real tail, and a start inside a loop has none.

**Which starts are safe?** Any slip that is **not on a loop** works: the walk from it has a tail of at least one slip, so the entry has a tail arrow and a loop arrow, and the proof goes through. Slip `n + 1` is simply the one slip we can be **sure** about without looking, because no arrow comes into it at all.

**The same problem, 0-indexed.** The 0-indexed form stores the slips in `a[0 … n]` with values `1 … n`. Then index 0 is the slip nobody points to, and the walk starts at 0. Our 1-indexed version starts at `n + 1` for exactly the same reason. If you remember the reason ("start where no arrow comes in"), you will never copy the wrong start.

One more run, on the box where the repeat is on four slips: `n = 4`, `a[1..5] = 2 2 2 2 1`.

```text
Phase 1        slow   fast
start            5      5
round 1          1      2      slow = a[5] = 1,  fast = a[a[5]] = a[1] = 2
round 2          2      2      slow = a[1] = 2,  fast = a[a[2]] = 2   -> meet at slip 2

Phase 2        slow   fast
reset            5      2
move 1           1      2
move 2           2      2      -> the answer is 2
```

The walk is `5 → 1 → 2 → 2 → …`: tail `5, 1`, loop `2 → 2`. Slips 3 and 4 are never visited, although they also hold 2. The method does not need to see every copy; one tail arrow and one loop arrow into the same slip are enough.

Now the wrong turns. Each one is a real bug, and each is caught by our tests.

**Wrong turn 1: the sum formula.** "The slips are `1 … n` plus one extra, so the answer is `sum(a) − n(n + 1)/2`." That is true only if the repeat appears exactly twice and every other number appears once. In the second sample, `2 2 2 2 1` sums to 9, and `9 − 10 = −1`. The same goes for the XOR trick. **Lesson: read the promise exactly. "Exactly one number repeats" is not "one number appears twice and the rest once".**

**Wrong turn 2: start at slip 1.** In the 0-indexed form, with values `1 … n` in an array of size `n + 1`, the walk starts at index 0, which no value points to. Copying that code into a 1-indexed array as "start at 1" changes everything: slip 1 **can** be pointed to, and it can even sit on a loop that has nothing to do with the repeat. In the second sample's box 2, `a[1] = 1`, so the walk from slip 1 is `1 → 1 → 1 …`: the entry is slip 1, and the code prints 1 instead of 3. **Lesson: the start must be a slip with no arrow coming in; that is what guarantees a real tail and makes the proof work. Here it is `n + 1`.**

**Wrong turn 3: return `a[slow]`.** After phase 2, `slow` **is** the entry slip, and its number is the answer. `a[slow]` is the number written on the entry slip, which is just the next slip on the loop. In box 1 it prints `a[5] = 4`. **Lesson: in "index as pointer" problems, keep clear which is the node (the index) and which is the arrow (the value).**

> **Note:** These three bugs share a root: each one mixes up the **model**. The sum trick models the slips as "a full set plus one", the start-at-1 bug models the start wrongly, and `a[slow]` mixes nodes with arrows. When a clever trick fails, go back to the model and say it in one sentence.

> **Note:** A good test of understanding is to explain, without notes, why the start is `n + 1` and not 1. If you can, you own the idea; if you can only recite the code, try drawing the arrows for `1 3 3 2` again tomorrow. Spacing the practice out over days makes it last much longer than repeating it many times today.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the walk start at **slip `n + 1`**? Yes, and the array has room for index `n + 1`.
- Is there no null check in phase 1? Right: every slip has an arrow, and the walk always loops.
- Is the meeting test after the moves? Yes. Both start equal, so testing first would stop at once.
- Does phase 2 reset only `slow` to `n + 1`, and move both by one? Yes.
- Do we return `slow`, the slip number? Yes.
- Is the array left unchanged? Yes: we only read `a`.
- Does `n = 1` work? Yes: the walk is `2 → 1 → 1`, and the answer is 1.

In C++ we pass `const vector<int>&`, in Java the array is only read, and in C the parameter is `const int *`. That makes the "do not change" rule visible in the code, even though the judge cannot see it. In Python there is no `const`, so the discipline is yours: the function only ever reads `a[...]`, never assigns to it.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Watch the pointers on the `a` array: in phase 1 `fast` jumps two arrows at a time, and in phase 2 both pointers walk one arrow at a time and land on slip 5 together.

[[visual:roll-call-dry-run]]

### What is the time complexity?

The list from slip `n + 1` has at most `n + 1` different slips, so `mu + lam ≤ n + 1`. Phase 1 takes at most `mu + lam` rounds and phase 2 takes `mu` moves. The time complexity is `O(n)` per box and `O(sum of n)` overall, a few hundred thousand array reads.

Compare the four methods on one table of costs: the tick array is `O(n)` time and `O(n)` memory; sorting a copy is `O(n log n)` and `O(n)`; counting with binary search is `O(n log n)` and `O(1)`; Floyd is `O(n)` and `O(1)`. Only Floyd is best on both, and only Floyd needs the linked-list view.

### What is the space complexity?

Two variables: `O(1)` extra space, and the array is never written. The brute force uses `O(n)` ticks, sorting a copy uses `O(n)`, and the binary search on counts uses `O(1)` but `O(n log n)` time.

### Interesting observations

- No pointer, no node and no `next` appears in the input, and yet this is a linked-list problem. The array **is** the list.
- The missing numbers do not matter at all; the method never looks for them.
- The walk from `n + 1` may visit only a few slips, as in the `2 2 2 2 1` box. The running time is bounded by the length of the walk, not by `n`, although in the worst case the walk does pass every slip.
- Slips that are not on the walk from `n + 1` (like slip 1 in box 2 of the second sample) can form their own loops. We never visit them, which is exactly why the start matters.
- Reading the array as arrows does not depend on the story: any list of `n + 1` numbers in `1 … n` has this shape, so the method works for every input the constraints allow, not only for "nice" ones.
- The answer is a **node with two arrows in**, and Floyd's phase 2 finds exactly the node where the tail meets the loop. In a functional graph those two ideas are the same thing.

### Common mistakes

- Using the sum or XOR formula, which assumes exactly two copies and no missing numbers.
- Starting the walk at slip 1 in a 1-indexed array.
- Returning `a[slow]` instead of `slow`.
- Sorting the array in place: it gives the right answer, but breaks the rule, and in real code it changes data that others may need.
- Making the array of size `n + 1` instead of `n + 2` in a 1-indexed language setup, so slip `n + 1` falls outside it.
- Adding a null check like `while fast != 0 …` from the list problems: there is no null here, and with a 1-indexed array `a[0]` is not a slip.

### How to check an answer by hand

Write the slips with their positions, draw the arrows from slip `n + 1`, and stop at the first slip you reach twice. That slip's number must appear on two slips; check that directly in the row. For a box of six or seven slips this takes a minute, and it checks both your answer and your understanding of the model.

### Many boxes in one input

There can be up to 10,000 boxes. Make each box's array of size `n + 2` (index 0 unused, then `1 … n + 1`) and read exactly `n + 1` numbers into it; reading `n` numbers by habit shifts every later box. Nothing else carries over between boxes, because the method keeps no state outside its two variables.

### Edge cases our tests check

The smallest box `n = 1`; boxes where every slip holds the same number; a repeat on many slips with many numbers missing; slip 1 holding 1, or slips 1 and `j` pointing at each other, with a different repeat (the start-at-1 trap); a walk that runs through every slip before closing; copies placed as the last two slips (the slowest case for the pair check); the smallest and largest answers; and up to 10,000 boxes in one input.

### Why the tests look the way they do

Boxes with three or more copies separate the sum and XOR tricks from real solutions, because with exactly two copies and nothing missing those tricks happen to be right. The "slip 1 on its own loop" boxes exist for the start-at-1 bug. Almost every box catches `a[slow]`, because the entry's arrow points to a different slip unless the loop has one slip. And the big boxes with the copies at the end make the pair check do billions of comparisons.

### Interview follow-ups

- "Prove there is a repeat at all." Pigeonhole: `n + 1` slips, `n` values.
- "Do it in `O(n log n)` with `O(1)` memory, without the linked-list idea." The binary search on counts described above.
- "What if two different numbers could repeat?" The key claim breaks: the loop entry is **a** repeated number, but which one depends on the start, and you cannot find them all this way. Ask whether a hash set is allowed.
- "Same idea on a function instead of an array?" Floyd on `x → f(x)`: see `token-machine-repeat`.
- "Also list the missing numbers." That needs to know which numbers appear at all; with `O(1)` memory and a read-only array it costs `O(n)` per number checked, so ask whether a tick array is allowed after all.
- "Measure the tail and the loop too." Use the steps from `parikrama-path-lengths` on the same list.

**Reflection links a new idea to an old one: an array whose values are valid indices is a linked list in disguise, and the repeated value is simply the node where the tail meets the loop, so the ring-road method of this chapter finds it with two pointers and no extra memory.**
