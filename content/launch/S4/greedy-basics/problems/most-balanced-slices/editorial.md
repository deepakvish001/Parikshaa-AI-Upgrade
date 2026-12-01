## Problem

**A tape of `n` letters, each `L` or `R`, has as many `L` as `R`. Cut it into the most pieces (blocks in a row, covering the tape) so that every piece has as many `L` as `R`. Print the number of pieces and their lengths in order.**

```
Input:
8
LRRLLLRR

Output:
3
2 2 4
```

The tape splits as `LR | RL | LLRR`. Each piece has 1 L and 1 R, 1 L and 1 R, and 2 L and 2 R. No cut with 4 pieces exists, so we print 3 and the lengths 2, 2 and 4.

## Understand The Problem

Let's not rush into code. First let's be exact about what a cut is and what "balanced" means.

A **cut** goes between 2 neighbouring letters. Cutting the tape at some of the `n - 1` gaps splits it into pieces. The letters keep their order; we cannot pick letters from here and there. So a piece is always a block `s[l..r]` of letters in a row.

A piece is **balanced** when it has as many `L` as `R`. That means its length is even, but even length is not enough: `LL` has length 2 and is not balanced.

The tape itself is balanced (the statement promises that), so "1 piece, the whole tape" is always a valid answer. We want the most pieces.

Now a very useful way to look at the tape. Read it from the left and keep a **running count**: add 1 for every `L`, subtract 1 for every `R`. Call it the balance. For `LRRLLLRR` the balance after each letter is:

```
letter:   L  R  R  L  L  L  R  R
balance:  1  0 -1  0  1  2  1  0
```

A block `s[l..r]` is balanced exactly when the balance after `r` equals the balance before `l`. That is the prefix-sum idea from earlier chapters, with `+1` and `-1` as the values.

The shape of the solution, before we know it:

```
read s -> running balance -> choose cuts -> print the number of pieces and their lengths
```

### Questions about the input

- How long is the tape? **From 2 to 2 · 10^5 letters, always even.**
- Which letters? **Only `L` and `R`, exactly `n / 2` of each.**
- Can a piece start with `R`? **Yes.** `RL` is balanced just like `LR`.

### Questions about the output

- Is there always an answer? **Yes.** The whole tape is balanced.
- Can 2 different cuttings both have the most pieces? **No.** We will prove that the best cutting is unique, so the lengths are fixed.
- What is printed? **2 lines:** the count `k`, then the `k` lengths from the left. The lengths add up to `n`.

> **Note:** Turning the letters into `+1` and `-1` and reading the running total is one of the most useful tricks for strings of 2 kinds of symbols: brackets, votes, steps up and down. "Equal numbers of each" becomes "the total did not change".

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `LRRLLLRR` → `3`, lengths `2 2 4`.

**Why this example?** It has pieces that start with `L` and a piece that starts with `R`, and one longer piece. The balance goes below 0 in the middle, which is allowed.

**Example 2:** `LLRLRR` → `1`, length `6`.

**Why this example?** The tape looks like it has 2 parts, `LLR` and `LRR`, each "some L, then some R". But `LLR` has 2 L and 1 R. The balance `1 2 1 2 1 0` never returns to 0 before the end, so the whole tape is the only piece. This is the counter-example for a tempting greedy below.

**Example 3:** `RLLRRL` → `3`, lengths `2 2 2`.

**Why this example?** 2 of the 3 pieces start with `R`. A solution that imagines every piece as "L first, R closes it" misses them.

Let's start from letter 1 on Example 1 and cut whenever we can:

- Letter 1 `L`: balance 1. Not balanced yet.
- Letter 2 `R`: balance 0. `LR` is balanced. Cut. 1 piece of length 2.
- Letter 3 `R`: balance -1 (counting from the start of the tape).
- Letter 4 `L`: balance 0. `RL` is balanced. Cut. 2 pieces.
- Letters 5 to 8 `L L R R`: balance 1, 2, 1, 0. At letter 8 it is 0. Cut. 3 pieces.

The lengths are 2, 2 and 4. That was greedy: **cut as soon as the current piece is balanced, and never undo a cut.**

Observations:

- **A cut can only go where the balance (from the start of the tape) is 0.** If all pieces to the left of a cut are balanced, together they have as many `L` as `R`, so the balance at the cut is 0.
- **Every place with balance 0 can be a cut.** The part before it is balanced, and the part after it is balanced too, because the whole tape is.
- **So the question is only: at which zeros do we cut?** And more cuts mean more pieces.

### The tempting wrong greedy

The lesson said: before trusting a greedy, look for a small counter-example. Here is a natural first idea. "A balanced piece looks like a run of `L` followed by a run of `R` (or the other way round). So cut after every second run." For `LRRLLLRR` the runs are `L`, `RR`, `LLL`, `RR`. Pairing them gives `LRR | LLLRR`.

Already this is not balanced: `LRR` has 1 L and 2 R. On Example 2, `LLRLRR`, the runs are `LL`, `R`, `L`, `RR`, and the idea cuts `LLR | LRR`, 2 pieces. **But neither piece is balanced!** The correct answer is 1. The lesson: runs describe how a piece looks, not how many letters of each kind it has. A greedy must check the real condition, the balance, not a picture of it.

A second wrong idea is a fear, not a rule: "maybe I should not cut too early; a longer first piece might leave a better rest". We will see that cutting early never hurts.

A third trap is in the code, not in the idea. If you picture every piece as "L first, and an R closes it", you might cut only when the balance returns to 0 **on an `R`**. Example 3 shows the problem: `RL` returns to 0 on an `L`, and that cut would be missed.

### Brute force

The plain way does not trust any greedy. Let `best[j]` be the largest number of balanced pieces that the first `j` letters can be cut into (or "impossible"). Then `best[0] = 0`, and for every `j` we try every last piece `s[i..j-1]`:

```
best[0] = 0
for j = 1 to n:
    bal = 0
    for i = j - 1 down to 0:
        bal = bal + (s[i] == 'L' ? 1 : -1)
        if bal == 0 and best[i] is possible:
            best[j] = max(best[j], best[i] + 1)
answer = best[n]
```

Remember which `i` gave the best value for each `j`, and walk back from `n` to get the lengths. This is our `brute.py`. It is clearly correct, because it tries every possible last piece, and the best cut of the rest is already known.

How slow is it? For every `j` it looks at up to `j` starting points, so about `n^2 / 2` steps. For `n = 2 · 10^5` that is **2 · 10^10 steps**, far over 1 second. For small tests it is a good checker.

> **Note:** A small dynamic program like this is often the best way to test a greedy idea. It tries every choice, so if the greedy and the DP agree on many random tapes, the greedy is very likely right. Then prove it.

### Optimal

The greedy from the hand run: walk the tape once, keep the balance of the current piece, and **cut every time it hits 0**.

Let's walk Example 2, `LLRLRR`:

- Balance after each letter: 1, 2, 1, 2, 1, 0.
- It is 0 only after letter 6, the end. 1 piece, length 6.

And Example 3, `RLLRRL`:

- Balance: -1, 0 (cut after letter 2), 1, 0 (cut after letter 4), -1, 0 (cut after letter 6).
- 3 pieces of length 2. Notice that the cuts after letters 2 and 6 come on an `L`.

**Why is it correct? A "stays ahead" argument.** Let the zeros of the running balance (counted from the start of the tape) be at positions `z1 < z2 < ... < zk`, where `zk = n` is the end. The greedy cuts at all of them, so it makes `k` pieces.

Take any valid cutting, with cuts at `p1 < p2 < ... < pm = n`. By the first observation, every `pj` is a zero of the balance. So the list `p1, ..., pm` is some of the zeros, in order. Compare the greedy with it, piece by piece. The greedy's first cut `z1` is the first zero of all, so `z1 ≤ p1`. If the greedy's `j`-th cut is at or before the other's `j`-th cut, then the other's `(j + 1)`-th cut is a zero after `pj`, so it is also after `zj`, and the greedy's next cut is the very next zero after `zj`. So `z(j+1) ≤ p(j+1)`. **The greedy stays ahead:** its `j`-th cut never comes later than anyone's `j`-th cut. So when the other cutting has made `m` pieces and reached the end, the greedy has made at least `m` pieces too. No cutting beats it.

**The same as an exchange argument.** Take a best cutting that does not cut at some zero `z`. The piece around `z` is balanced, and the part of it up to `z` is balanced too (the balance before the piece and at `z` are both 0). Exchange that 1 piece for those 2 pieces: still a valid cutting, with 1 more piece. That contradicts "best". So a best cutting cuts at every zero, which is exactly the greedy's cutting. This also shows it is **unique**, which is why the lengths are fixed.

Let's check the proof on Example 1. The zeros of the balance are after letters 2, 4 and 8. Every valid cutting uses some of them and always the end: `{8}` (1 piece, the whole tape), `{2, 8}` (`LR | RLLLRR`), `{4, 8}` (`LRRL | LLRR`) and `{2, 4, 8}`. There are exactly 4 valid cuttings, 1 for each choice of the inner zeros 2 and 4. The greedy's cuts 2, 4, 8 are at or before the matching cuts of each of them: against `{4, 8}`, its first cut 2 is before 4, and its second cut 4 is before 8. And the exchange step turns `{4, 8}` into `{2, 4, 8}` by splitting `LRRL` at the zero after letter 2 into `LR` and `RL`. Both views give the same winner.

The code has 1 more detail: the lengths. Keep `start`, the first letter of the current piece. At a cut after position `i` (0-based), the piece has `i - start + 1` letters, and the next piece starts at `i + 1`.

The balance is between `-n/2` and `n/2`, so a plain `int` is fine. The output can have up to 10^5 lengths, so build it in a string and print once.

**C++: cut at every zero of the balance.**

```cpp
int bal = 0, start = 0;
vector<int> sizes;
for (int i = 0; i < n; i++) {
    bal += (s[i] == 'L') ? 1 : -1;
    if (bal == 0) {
        sizes.push_back(i - start + 1);
        start = i + 1;
    }
}
```

After the loop, `sizes.size()` is the answer and `sizes` holds the lengths. The last zero is always at `i = n - 1`, so the last piece is never forgotten.

**Java: the same, building the output in a `StringBuilder`.**

```java
int bal = 0, start = 0, count = 0;
StringBuilder sizes = new StringBuilder();
for (int i = 0; i < n; i++) {
    bal += (s.charAt(i) == 'L') ? 1 : -1;
    if (bal == 0) {
        if (count > 0) sizes.append(' ');
        sizes.append(i - start + 1);
        count++;
        start = i + 1;
    }
}
System.out.println(count + "\n" + sizes);
```

Read the tape with `in.next()`, which returns the whole word of letters.

## Writing The Solution

If the balance picture is clear, the code is short. Sanity checks first:

- Does `L` add 1 and `R` subtract 1 (or the other way round, consistently)?
- Do we cut on any 0, whether the last letter was `L` or `R`?
- Do we count pieces, not cuts? The end of the tape is a piece too.
- Is the length of a piece `i - start + 1`, and does `start` move to `i + 1`?
- Are the lengths printed in tape order, on 1 line?

[[code-tabs]]

All 5 programs walk the tape once, keep the balance, and cut at every 0. They collect the lengths and print the count and the lengths at the end. Java reads with the `In` reader, and C builds the second line in a buffer before printing.

## Testing / Reflection

Let's run the code on Example 1 and watch the cuts happen.

[[visual:drill-dry-run]]

The balance goes 1, 0, -1, 0, 1, 2, 1, 0. Each 0 is a cut: after letter 2, letter 4 and letter 8. The pieces have 2, 2 and 4 letters.

**Time complexity:** O(n). 1 pass over the tape, 1 addition and 1 comparison per letter. For `n = 2 · 10^5` that is 2 · 10^5 steps, against about 2 · 10^10 for the DP.

**Space complexity:** O(n) for the tape and the output. The walk itself needs only `bal` and `start`.

Interesting observations:

- **Balanced pieces are exactly the gaps between zeros of the running balance.** The prefix-sum idea works on letters too.
- **Cutting early never hurts.** The exchange argument splits any piece at an inner zero into 2 balanced pieces.
- **The best cutting is unique.** It uses every zero, so there is nothing to choose.
- **Runs are a picture, not the rule.** Only the count of each letter decides balance.
- **Pieces can start with either letter.** The balance can be negative, and that is fine.

How we tested it:

- The DP brute force checked every small test.
- Tapes glued from `LLRLRR`, `RRLRLL`, `LRRL` and `RLLR` catch run counting and "cut only on R".
- `RLRL...` tapes, where every piece starts with `R`, also catch "cut only on R".
- Tapes like `LLL...RRR` have only 1 piece and test the case with no early zero.
- `LRLR...` with `n = 2 · 10^5` has the most pieces, 10^5, and the longest output.
- Every test with more than 1 piece catches printing the number of cuts instead of pieces.

Common mistakes:

- Cutting after every second run of letters.
- Cutting only when the balance hits 0 on an `R`.
- Printing the number of cuts, 1 less than the pieces.
- Off-by-one in the lengths, like `i - start`.
- Printing the lengths one per line, or forgetting the first line.

Related problems in this chapter: `stepping-stones-reach-end` (another walk with one running number and a "stays ahead" proof), `most-shows-one-hall` (the lesson's earliest-finish greedy with an exchange argument), and `letter-boxes-split` (another "cut into the most parts" problem, where each letter must stay in 1 part).

Interview follow-ups:

- **What if the tape is not balanced overall?** Then no cutting covers it, and you print that it is impossible: the last balance is not 0.
- **What if you want the fewest pieces instead?** That is always 1, the whole tape, when it is balanced.
- **What if you may also throw away letters between pieces?** Then it becomes a different problem: the most non-overlapping balanced blocks, which is solved by cutting at the first repeat of a balance value, with a hash map of balances seen since the last cut.
- **What if there are 3 kinds of letters that must be equal in each piece?** Keep 2 differences, like `(#A - #B, #A - #C)`, and cut when both are 0. The same greedy and the same proof work.
- **What if you must also print the pieces themselves?** You have the lengths, so cut the string at the running sums of the lengths.

**Revision card:** balance `L = +1`, `R = -1` from the start; cut at every 0; the number of zeros is the answer, and the gaps between them are the lengths. O(n). Proof: every valid cut is at a zero, and the greedy uses all zeros, so it stays ahead.

**A greedy is safe when you can show that each early choice leaves you no worse off: here every zero of the balance is a free cut, so take all of them, and test the tempting "runs" picture on `LLRLRR` before you believe it.**
