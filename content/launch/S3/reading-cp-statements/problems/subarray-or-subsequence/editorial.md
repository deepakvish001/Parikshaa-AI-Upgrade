## Problem

**There are `t` test cases. In each one you get 2 arrays, `a` of length `n` and `b` of length `m`. Print `SUBARRAY` if `b` appears in `a` as a block of neighbours, otherwise `SUBSEQUENCE` if `b` can be made by crossing out some elements of `a` and keeping the order, and otherwise `NEITHER`.**

```
Input:
3
6 3
5 8 2 9 2 7
8 2 9
6 3
5 8 2 9 2 7
5 9 7
6 3
5 8 2 9 2 7
9 8 2

Output:
SUBARRAY
SUBSEQUENCE
NEITHER
```

`8 2 9` sits in `a` at positions 2, 3 and 4, side by side. `5 9 7` is in `a` in this order, but with gaps. `9 8 2` uses codes that are all in `a`, but 8 comes before 9 there, so the order is wrong.

## Understand The Problem

**Reading the statement.** 2 words decide this whole problem: **subarray** and **subsequence**. They sound alike, they are often mixed up, and the statement defines both. A third word, **otherwise**, decides which answer wins when 2 are true. Then the limits tell us how simple the code may be.

The story is a band at a wedding in Jaipur. The band's log `a` lists the song codes in the order they were played. A guest remembers `m` codes, `b`, in the order she heard them. Throw the story away and keep the task: compare 2 sequences.

The 2 definitions, in plain words:

- **Subarray.** `b` is a subarray of `a` if it appears in `a` as 1 block of neighbours: `b_1 = a_i`, `b_2 = a_(i+1)`, ..., `b_m = a_(i+m-1)` for some start `i`. You may cut elements only from the 2 ends of `a`, never from the middle.
- **Subsequence.** `b` is a subsequence of `a` if you can cross out some elements of `a`, anywhere, and what is left is exactly `b`, **in the same order**. Gaps are allowed. Changing the order is not.

From the definitions, every subarray is also a subsequence: a block of neighbours is a special case of "cross out some elements". So for a `b` that is a block, both answers are true. The statement settles it with **otherwise**: print `SUBARRAY` if it is a block; **otherwise** print `SUBSEQUENCE` if it is a subsequence; **otherwise** `NEITHER`. The order of the 3 checks is part of the task.

Now the limits:

- `t` is up to 1000, and the input has `t` separate questions.
- `1 ≤ m ≤ n ≤ 5000`, and the sum of `n` over all tests is at most 5000. So all the arrays together are small.
- Codes are from 1 to 10^9. They fit in an `int`. We only ever compare codes for equality; we never add them.

What do the limits allow? Checking every start `i` of a block costs `m` comparisons per start, so at most `(n - m + 1) · m` per test. That is largest when `m` is about `n / 2`: about 2500 · 2501, around 6.25·10^6. Since the sum of `n` is 5000, that is the worst case for the whole input. 6.25·10^6 comparisons is nothing for 1 second. So the simple double loop is exactly what the limits invite. No clever string algorithm is needed.

Here is the misreading behind each wrong solution we will meet:

- Reading "subsequence" as "a block of neighbours", the same as a subarray.
- Reading "subsequence" as "every code of `b` is somewhere in `a`", forgetting "in the same order".
- Reading the 3 answers as a list of independent checks, and asking "subsequence?" first.
- Reading "appears as a block" as "starts where `b_1` first appears in `a`".

> **Note:** Contest statements define their words because the words are easy to confuse. When a word has a definition in the statement, read the definition, not your memory of the word. "Subsequence" in a contest is never "a piece of neighbours".

The shape of the solution:

```
read t -> for each test: read a and b -> block? -> else in-order? -> print 1 word
```

## Coming Up With The Solution

We work the examples by hand, list edge cases, write a brute force straight from the definitions, and then make the subsequence part fast.

**Example 1:** `a = 5 8 2 9 2 7`, `b = 8 2 9` → `SUBARRAY`.

**Why this example?** It is the block case. Try each start: from position 1 the block is `5 8 2`, no. From position 2 it is `8 2 9`, yes. It is also a subsequence, of course, and that is exactly why the order of the checks matters: the right answer is `SUBARRAY`.

**Example 2:** the same `a`, `b = 5 9 7` → `SUBSEQUENCE`.

**Why this example?** No block matches: no `5` is followed directly by `9`. But keep 5 (position 1), skip 8 and 2, keep 9 (position 4), skip 2, keep 7 (position 6). What is left is `5 9 7`, in order. Gaps are fine for a subsequence.

**Example 3:** the same `a`, `b = 9 8 2` → `NEITHER`.

**Why this example?** Every code of `b` is in `a`: 9, 8 and 2 are all there. But in `a`, the only 9 is at position 4, and the only 8 is at position 2, before it. After taking 9 we need an 8 later on, and there is none. Order is part of the definition, and this example fails only because of order.

**Example 4:** `a = 3 1 3 3 4`, `b = 3 4` → `SUBARRAY`.

**Why this example?** The first 3 in `a` is followed by 1, so the block starting there fails. But the block starting at position 4 is `3 4`. A program that only tries the first place where `b_1` appears says "not a block" here.

Edge cases, written down before any code:

- `n = m = 1`: `b` is 1 code. Equal to `a_1` means `SUBARRAY`, else `NEITHER`. It can never be `SUBSEQUENCE` alone: 1 code that is in `a` is always a block.
- `m = n`: the only possible block is the whole of `a`, and the only possible subsequence is `a` itself too.
- Repeated codes, like `a = 1 2 1 2 1` and `b = 1 1 1`: we must not use the same position twice.
- `b` has the same codes as `a`, but reordered: `NEITHER`.

### Brute force

Follow the definitions word for word.

```
for each test:
    if some start i has a[i..i+m-1] == b: print SUBARRAY
    else if some choice of m positions p_1 < p_2 < ... < p_m has a[p_1..p_m] == b: print SUBSEQUENCE
    else: print NEITHER
```

The subarray part is fine. The subsequence part tries every set of `m` positions out of `n`. That is "n choose m" sets: for `n = 40` and `m = 20` it is already about 1.4·10^11. It is clearly correct, but only usable on tiny tests. We keep it as the checker for the stress test.

### Optimal

The subarray part stays as it is: try every start, compare up to `m` codes, stop at the first mismatch. The limits allow it, as we saw.

The subsequence part needs an idea. Walk through `a` from left to right, and keep 1 pointer `j` into `b`: the next code of `b` that we still need. When `a`'s current code equals `b_j`, take it and move `j` forward. When `j` reaches `m`, all of `b` was found in order.

```
j = 0
for each code x of a, from left to right:
    if j < m and x == b[j]: j = j + 1
b is a subsequence if j == m
```

**Why is taking the first match always safe?** Suppose `b` is a subsequence, using some positions `p_1 < p_2 < ... < p_m`. Our walk takes, for `b_1`, the **earliest** position `q_1` where `b_1` appears, so `q_1 ≤ p_1`. Then it takes the earliest `b_2` after `q_1`. Since `p_2` is after `p_1`, which is at or after `q_1`, the position `p_2` is a candidate, so our `q_2 ≤ p_2`. The same step repeats for every code: our position is never later than the other one. So our walk never runs out of `a` before the other choice does, and it finds all `m` codes. Taking a code as early as possible can only leave more of `a` for the rest. This is called a greedy choice, and here it is always right.

The walk reads `a` once, so it costs `n` steps. Together with the block check, each test costs at most about `(n - m + 1) · m + n`.

On Example 2: `j` needs 5, and `a_1 = 5`, take it. Now `j` needs 9: skip 8, skip 2, take 9. Now `j` needs 7: skip 2, take 7. `j = 3 = m`, so `SUBSEQUENCE`. On Example 3: we need 9; skip 5, 8, 2; take 9. Now we need 8, and only `2 7` is left. `j` stops at 1, so `NEITHER`.

**Wrong turn 1: a subsequence is a block.** Many people first learn "subsequence" from everyday English, where it sounds like "a part of the sequence". So they write the subsequence check as "find `b_1`, then the next codes must follow right after it". That is a subarray check again. On Example 2 it finds 5 at position 1, sees 8 instead of 9, and gives up. It prints `NEITHER` instead of `SUBSEQUENCE`. In fact this program can never print `SUBSEQUENCE` at all, because whenever its second check passes, its first check passed already.

**Wrong turn 2: check the codes, not the order.** Another quick idea: "`b` is a subsequence if every code of `b` is in `a`, as many times as `b` needs it". Count the codes of `a`, count the codes of `b`, compare. **But this gives the wrong answer!** On Example 3 all 3 codes 9, 8 and 2 are in `a`, so it prints `SUBSEQUENCE`. The real answer is `NEITHER`, because 8 comes before 9 in `a`. Counting forgets the 2 words "same order", and those 2 words are the definition.

**Wrong turn 3: ask the questions in the wrong order.** Here both checks are correct, but the code asks "is it a subsequence?" first. Since every block is also a subsequence, every `SUBARRAY` case is caught by the first question and printed as `SUBSEQUENCE`. Example 1 prints `SUBSEQUENCE` instead of `SUBARRAY`. The statement's "otherwise" is an order: the most specific answer comes first.

**Wrong turn 4: try only the first `b_1`.** To find the block, some code looks for the first position where `b_1` appears and compares from there. On Example 4 that is position 1, `3 1`, which fails, and the program never tries position 4. A block can start at any copy of `b_1`, so every start must be tried. (It is also fine to try only the starts where `a_i == b_1`, as long as you try all of them.)

> **Note:** When a statement lists answers with "otherwise", turn it into an `if / else if / else` in exactly that order. If 2 answers can both be true, the order is part of the specification, not a matter of style.

**C++.** Codes fit in `int`. Compare with `==`. Read with `cin` after `ios::sync_with_stdio(false)` and keep the answers in 1 `string`. Inside the block check, stop comparing at the first mismatch; that keeps the typical cost far below the worst case.

**Java.** Use `int[]`, not `ArrayList<Integer>`: with `Integer` objects, `==` compares references, and 2 equal codes above 127 can look different. That is a classic Java trap for a problem that only compares values. Read with `BufferedReader` and `StringTokenizer`, and collect the answers in a `StringBuilder`.

**Python.** Comparing slices, `a[i:i + m] == b`, runs in C and is fast enough. The greedy walk is a plain `for` loop over `a`. Convert the tokens to `int` once, or compare the byte strings directly: the input has no leading zeros, so equal strings mean equal codes.

## Writing The Solution

Before typing, check the plan against the statement:

- Is the block check done **before** the subsequence check?
- Does the block check try **every** start `i` from 0 to `n - m`?
- Does the greedy walk keep the order, with 1 pointer into `b` that only moves forward?
- Are the answers spelled exactly `SUBARRAY`, `SUBSEQUENCE` and `NEITHER`?

[[code-tabs]]

All 5 versions do the same 3 steps for each test. First, a loop over the starts `i` compares `a[i..i+m-1]` with `b` and stops at the first full match. Second, only if there was no block, 1 walk over `a` with the pointer `j` tests the subsequence. Third, the answer is chosen in the statement's order and added to the output, which is printed once at the end.

## Testing / Reflection

Let's watch the Python version on sample 1, the 3 questions about `a = 5 8 2 9 2 7`.

[[visual:subseq-dry-run]]

In test 1 the block check finds `8 2 9` at positions 2 to 4, so the walk is skipped and the answer is `SUBARRAY`. In test 2 no block matches, so the walk runs: it takes 5, then 9, then 7, and `j` reaches 3: `SUBSEQUENCE`. In test 3 the walk takes 9 and then never sees an 8, so `j` stops at 1: `NEITHER`.

Now the edge cases from step 2, by hand:

- `a = 5`, `b = 5`: the only start matches, `SUBARRAY`. With `b = 6`: no block, the walk takes nothing, `NEITHER`.
- `a = 1 2 1 2 1`, `b = 1 1 1`: no block (no 2 ones in a row). The walk takes positions 1, 3 and 5: `SUBSEQUENCE`.
- `a = 1 2 3 4`, `b = 1 2 4 3`: no block. The walk takes 1, 2 and 4, then needs 3 after 4: none. `NEITHER`.
- Example 4: the start at position 1 fails, the start at position 4 matches: `SUBARRAY`.

Then a stress test against the brute force on tiny random inputs with codes 1 to 3, where every answer comes up often:

```
for i in $(seq 1 200); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Our solution agreed with the brute force on all 200 inputs. Each wrong solution failed on many of them: the one that asks "subsequence?" first failed on 177, the one that ignores order on 67, the one that tries only the first `b_1` on 46, and the one that treats a subsequence as a block on 31.

> **Note:** Small codes like 1, 2 and 3 make repeats very common, and repeats are where these bugs live: a second copy of `b_1`, 2 equal codes in a row, the same codes in another order. A stress test with codes up to 10^9 would almost never make them.

**Time complexity:** O((`n` - `m` + 1) · `m` + `n`) per test, at most about 6.25·10^6 comparisons for the whole input, because the sum of `n` is at most 5000.

**Space complexity:** O(`n` + `m`) for the 2 arrays.

Interesting observations:

- **Every subarray is a subsequence, not the other way round.** That is why the statement needs "otherwise", and why the block check comes first.
- **Greedy is safe for subsequences.** Taking each code of `b` at its earliest possible place never hurts, by the "never later" argument.
- **The limits choose the algorithm.** A sum of `n` up to 5000 says the double loop for blocks is fine. With a sum of 2·10^5 and long blocks, the double loop could reach about 10^10 steps, and you would need a faster matching method, such as prefix function or hashing, which come later in the course.

How we tested it:

- The brute force, straight from the definitions, checked every tiny random input.
- Reordered copies of codes from `a` catch "ignores order".
- Blocks whose first code also appears earlier, followed by the wrong code, catch "first `b_1` only".
- Plain blocks catch "subsequence first".
- Gapped subsequences catch "subsequence means block".
- A test with `n = 5000`, almost all 1s, and `b = 1 1 ... 1 2` makes many windows match almost to the end.

Common mistakes:

- Using the everyday meaning of "subsequence".
- Checking which codes appear, not their order.
- Asking the questions in the wrong order.
- Trying only 1 start for the block.
- In Java, comparing `Integer` objects with `==`.

Related problems in this chapter: `is-it-a-permutation` (another precise word, with its own definition) and `smallest-after-one-swap` (where "lexicographically smallest" decides everything).

Interview follow-ups:

- **What if we must print the positions used?** For a block, print the start `i`. For a subsequence, record the index each time the walk takes a code; the greedy positions are a valid answer.
- **What if `b` must be a subsequence of `a` in many questions with the same `a`?** For each code, keep the sorted list of its positions in `a`. Then each step of the walk is a binary search for the next position after the current one: O(`m log n`) per question.
- **What if we ask for the longest common subsequence of `a` and `b`?** That is a different, harder problem, solved with dynamic programming in O(`n · m`). Greedy does not work there.

**Revision card:** subarray = 1 block of neighbours; subsequence = cross out anything, keep the order. Every subarray is a subsequence, so check the block first. Blocks: try every start (the limits allow it). Subsequence: 1 greedy walk with a pointer into `b`, taking each code at its earliest place.

**When a statement defines a word, use its definition, and when it says "otherwise", keep its order.**
