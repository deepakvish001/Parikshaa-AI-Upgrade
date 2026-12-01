## Problem

**A teacher collects `n` attendance slips. Each slip has a roll number from 1 to 10^6, and a student may hand in 2 slips by mistake. Print the smallest positive roll number that is on no slip.**

```
Input:
6
4 2 7 1 2 5

Output:
3
```

Rolls 1 and 2 are on slips (2 is even on 2 slips), but no slip has 3. So the answer is 3, even though 4, 5 and 7 are present.

We will solve it with the 4 steps of this chapter: understand, plan, code, check.

## Understand The Problem

**Step 1: understand.** First restate the task in plain words.

> **Note:** Restated: "among 1, 2, 3, …, find the first number that does not appear in the list". The word "smallest" tells us to try the candidates in order, starting at 1.

Break the statement into parts:

- **Rolls can repeat.** 2 slips may carry the same roll. A repeat does not fill any gap.
- **Rolls can be large.** A slip can say 10^6 even when there are only 4 slips.
- **One answer.** Print one number.

### Questions about the input

- How many slips? **1 to 10^5.**
- How large is a roll? **1 to 10^6.** Never 0 or negative.
- Are the slips sorted? **No.** They come in any order.

### Questions about the output

- Can the answer be larger than every roll on the slips? **Yes.** If the slips are 1, 2 and 3, the answer is 4.
- How large can the answer get? This is the key question, and step 2 answers it.

## Coming Up With The Solution

**Step 2: plan.** Small examples, edge cases, a brute force, and then an observation.

**Example 1:** slips `3 1 2 5 4` → 6.

**Why this example?** Every roll from 1 to 5 is present. The answer is 6, a number that is not on any slip. A program that only looks inside the list misses it.

**Example 2:** slips `2 2 3 1 1` → 4.

**Why this example?** There are 5 slips but only 3 different rolls. A program that assumes "5 slips means rolls 1 to 5" gets it wrong.

**Example 3:** slips `9 9 12 1000000` → 1.

**Why this example?** Roll 1 itself is missing. The large rolls do not matter at all.

Edge cases found in this step:

- Every roll from 1 to `n` present: the answer is n + 1.
- Repeats: they take up slips but fill no gaps.
- Roll 1 missing: the answer is 1.
- Only 1 slip: the answer is 1 or 2.

### Brute force

Try 1, then 2, then 3, and so on. For each candidate, scan all the slips:

```
c = 1
while c is on some slip:     // a scan of all n slips
    c = c + 1
print c
```

It is correct: we stop at the first candidate that no slip has. But each check scans up to `n` slips. If the slips are 1 to 10^5, we check 10^5 candidates, and each scan is long. That is about n²/2 = 5 · 10^9 comparisons, far too slow.

### Optimal

**Observation 1:** the answer is at most n + 1. There are only `n` slips, so they can cover at most `n` of the `n + 1` numbers 1, 2, …, n + 1. At least 1 of those numbers is missing. So any roll above n + 1 can never change the answer.

**Observation 2:** the scan asks the same question again and again: "is `c` on a slip?" We can answer it once for every roll. Make an array `seen` of size n + 2, all false. For each slip with roll `r ≤ n + 1`, set `seen[r]` to true. Then walk `c = 1, 2, 3, …` while `seen[c]` is true.

Let's walk through the sample `4 2 7 1 2 5` with `n = 6`:

- Mark 4, 2, 1, 2 (again) and 5. Is 7 too big to matter? No: 7 = n + 1, so we mark it too.
- Walk: `seen[1]` is true, `seen[2]` is true, `seen[3]` is false. Answer 3.
- The walk took 3 steps, and the marking took 6. That is the whole cost.

A tempting shortcut is: sort the slips, then walk them expecting 1, 2, 3, … and stop at the first slip that is not the expected number. **But this gives the wrong answer!** On `2 2 3 1 1`, sorted as `1 1 2 2 3`, the second 1 is not the expected 2, so it stops and prints 2. The real answer is 4. A repeat is not a gap.

> **Note:** Observation 1 also keeps the array small: n + 2 cells, not 10^6 + 1. Both sizes are fine here, but the habit of asking "how big can the answer be?" pays off in harder problems.

## Writing The Solution

**Step 3: code.** Pseudocode first:

```
read n and the rolls
seen = array of n + 2 falses
for each roll r:
    if r <= n + 1: seen[r] = true
c = 1
while seen[c]: c = c + 1
print c
```

Put the work in a helper, `smallestMissing(n, rolls)`, so `main` only reads and prints. Sanity checks:

- Is the array size **n + 2**? Index n + 1 must exist, and the walk must be able to stop there.
- Do we **skip** rolls above n + 1? Without the check, `seen[1000000]` is outside the array: a crash in C++, an exception in Java.
- Does the walk start at **1**, not 0?
- In C++, use `cin` with `ios::sync_with_stdio(false)`. In Java, use `StreamTokenizer` or a `BufferedReader`, not `Scanner`: 10^5 numbers are read here.

[[code-tabs]]

> **Note:** No value here comes near 2^31, so `int` is safe in C++ and Java. Step 1 is where you check that; it is not a guess.

## Testing / Reflection

**Step 4: check.** Run the 3 samples. Then the edge cases from step 2. Then stress test: generate many small random lists, for example 8 slips with rolls from 1 to 10, and compare the marker array with the brute force. Small rolls make repeats and gaps very common, so bugs show up fast.

Let's watch the code on the slips `3 1 9 1 2`.

[[visual:missing-roll-dry-run]]

**Time complexity:** O(n): one pass to mark, and a walk of at most n + 1 steps. The brute force was O(n²).

**Space complexity:** O(n) for the `seen` array.

What each step gave us:

- **Understand** showed that rolls repeat and can be huge.
- **Plan** found the edge case n + 1, the repeat trap, and the bound "answer ≤ n + 1".
- **Code** kept the reading and the logic apart.
- **Check** compared the result with a brute force on small lists full of repeats.

Common mistakes:

- Forgetting the case where all of 1 to `n` are present.
- Treating a repeated roll as a gap.
- Making the array too small and writing past its end.

Related problems in this chapter: `handshake-count` (reading the limits first) and `longest-flat-stretch` (another single pass over a list).

Interview follow-ups:

- What if you may use only O(1) extra memory? You can reuse the input array itself as the marker, by swapping each value `r` into position r − 1.
- What if rolls can be 0 or negative? Ignore them; they never fill a positive gap.

**The answer can never pass n + 1: one bound turned a slow search into a single pass.**
