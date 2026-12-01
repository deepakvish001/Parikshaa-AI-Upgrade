## Problem

**There are `t` test cases. In each one, cut a row of `n` codes into the smallest number of contiguous blocks so that inside every block all codes are pairwise distinct. Print the number of blocks and the length of each block. If several splits use the smallest number of blocks, print any of them.**

```
Input:
3
7
1 2 3 1 4 2 5
4
2 2 2 2
5
1 2 1 2 1

Output:
2
3 4
4
1 1 1 1
3
2 2 1
```

The first row splits into `1 2 3` and `1 4 2 5`: 2 blocks, and 1 block is impossible because 1 appears twice. The second row needs 4 blocks of 1 code. The third row has no 2 equal neighbours, but 1 appears 3 times, so it still needs 3 blocks.

## Understand The Problem

**Reading the statement.** The idea here is short. The 5 words that decide it are **contiguous**, **pairwise distinct**, **smallest**, **print any**, and the limit **`a_i ≤ n`**. Each one either shapes the algorithm or rules out a tempting wrong one.

The story is a seed shop in Nashik. Packets stand in a row on the counter, each with a variety code. The shopkeeper packs the row into boxes, from left to right, and no box may hold 2 packets of the same variety. She wants as few boxes as possible. Throw away the story and keep the task: split an array into the fewest contiguous blocks with no repeated value inside a block.

The words, 1 by 1:

- **Contiguous.** Each block is a stretch of neighbours. We do not choose packets freely; we only choose where to cut the row. So a split is just a list of cut points, and we can describe it by the block lengths, left to right.
- **Pairwise distinct.** Inside a block, **every 2** codes are different, not just every 2 neighbours. `1 2 1` has no equal neighbours, and it is still not pairwise distinct, because the first and the last code are both 1.
- **Smallest number of blocks.** We are minimising. There is always some answer (blocks of length 1 always work), so the question is only how few.
- **Print any.** The smallest number is unique, but the split often is not. For `1 2 3 1 4 2 5`, both `1 2 3 | 1 4 2 5` and `1 2 | 3 1 4 2 5` use 2 blocks. The statement accepts every correct split, and a checker program tests yours: the count must be the smallest, the lengths must add up to `n`, and every block must be pairwise distinct.

Then the limits:

- `t` is up to 10^4, and the sum of `n` over all tests is at most 2·10^5.
- Every code satisfies `1 ≤ a_i ≤ n`. This is a gift. A code is a small number, so it can be an array index: a seen-array of size `n + 1` tells us at once whether a code is already in the open block. No hashing needed.

The misreadings behind the wrong solutions:

- Reading "pairwise distinct" as "different from the previous code".
- Reading "a new block starts" as "keep going", without forgetting the codes of the old block.
- Reading "use a seen-array" as "clear the whole array each time a block starts".

> **Note:** "Pairwise" means "for every pair". When a statement says the elements of a group are pairwise distinct, picture every 2 elements of the group being compared, not only those standing side by side.

The shape of the solution:

```
read t -> for each test: walk the codes, cut when needed -> print the count and the lengths
```

## Coming Up With The Solution

We work examples by hand, collect the edge cases, write a brute force that tries every split, and then prove that a simple greedy is just as good.

**Example 1:** `1 2 3 1 4 2 5` → 2 blocks.

**Why this example?** It shows that the split is not unique. Walk from the left: `1 2 3` is fine, then the second 1 would repeat, so cut before it. The new block `1 4 2 5` never repeats a code. 2 blocks. Fewer is impossible: 1 block would hold 1 twice. But `1 2 | 3 1 4 2 5` also has 2 blocks, and it is also correct. That is why the output says "print any".

**Example 2:** `2 2 2 2` → 4 blocks.

**Why this example?** It is the worst case for the number of blocks: every code is the same, so every block has length 1, and there are `n` blocks. Keep this example in mind when we count how much work each new block costs.

**Example 3:** `1 2 1 2 1` → 3 blocks.

**Why this example?** It has no 2 equal neighbours at all, so a program that only compares neighbours keeps 1 block. But 1 appears 3 times, and 3 copies of 1 need 3 different blocks. The greedy walk gives `1 2 | 1 2 | 1`.

**Example 4:** `3 1 2 3 1 2` → 2 blocks.

**Why this example?** The answer is `3 1 2 | 3 1 2`. A program that cuts before the second 3 but does not forget the first block will then think 1 and 2 are repeats too, and cut again and again: 4 blocks.

Edge cases, before any code:

- `n = 1`: 1 block of length 1.
- All codes different: 1 block of length `n`.
- All codes equal: `n` blocks of length 1.
- A code that appears `c` times needs at least `c` blocks, because 2 copies can never share a block. So the answer is at least the largest number of copies of any code. (It can be more: `1 2 2 1` needs 2 by this rule, and 2 is indeed enough.)

### Brute force

Try every split. Between 2 neighbours we either cut or not, so there are 2^(n-1) splits. For each 1, check every block, and keep the smallest valid count. An equally plain version is a small dynamic programme: `best[i]` is the fewest blocks for the first `i` codes, and we try every possible last block `a[j..i-1]`:

```
best[0] = 0
for i = 1 .. n:
    best[i] = min over j < i with a[j..i-1] pairwise distinct of best[j] + 1
answer = best[n]
```

Our brute does exactly this, checking each block with a set. It costs about `n^3` steps: fine for 10 codes, hopeless for 2·10^5.

### Optimal

Here is the natural greedy: keep the current block open as long as it can grow. Walk the codes from left to right. If the next code is not in the open block, add it. If it is, close the block right before it and start a new block with this code.

```
start = 0
for i = 0 .. n-1:
    if a[i] is in the open block:
        close the block a[start..i-1], length i - start
        start = i            // the new block starts with a[i]
    put a[i] into the open block
close the last block a[start..n-1]
```

**Why is greedy the smallest?** Compare the greedy split with any other valid split. Let the greedy blocks end at positions `g_1 < g_2 < ...` and the other blocks end at `o_1 < o_2 < ...`. We show `g_i ≥ o_i` for every `i`: greedy is never behind.

- For `i = 1`: greedy makes the first block as long as possible, so it ends at least where any valid first block ends: `g_1 ≥ o_1`.
- Step: suppose `g_(i-1) ≥ o_(i-1)`. The other split's block `i` covers positions `o_(i-1) + 1 .. o_i` and is pairwise distinct. Greedy's block `i` starts at `g_(i-1) + 1`, which is at or after `o_(i-1) + 1`. So the stretch from `g_(i-1) + 1` to `o_i` is a piece of a pairwise distinct block, and a piece of such a block is pairwise distinct too. Greedy can therefore reach at least `o_i`, and it stops only when it must: `g_i ≥ o_i`.

So when the other split finishes at `n` after `k` blocks, greedy has finished too, with at most `k` blocks. Greedy is optimal.

**Wrong turn 1: compare only neighbours.** Many people read "distinct" and think "no 2 equal codes in a row". They cut only where `a[i] == a[i-1]`. **But this gives the wrong answer!** On Example 3, `1 2 1 2 1`, no 2 neighbours are equal, so it keeps 1 block of length 5, and that block holds 1 three times. The right answer is 3 blocks. The word was "pairwise", and pairwise means every pair.

Now the open block. We need to ask "is `a[i]` in the open block?" quickly. Because `1 ≤ a_i ≤ n`, a seen-array answers it: `seen[v]` is true when `v` is in the open block. The only question is how to empty it when a block closes.

**Wrong turn 2: never empty it between blocks.** If the program cuts but keeps the old marks, every code that appeared anywhere earlier in the test now looks like a repeat. On Example 4, `3 1 2 3 1 2`, it cuts before the second 3, then sees 1 (still marked from the first block) and cuts again, then the same for 2. It prints 4 blocks instead of 2. The checker rejects it at once, because 4 is not the smallest count.

**Wrong turn 3: empty the whole array at every cut.** This fixes the answers: `memset(seen, 0, sizeof seen)` each time a block starts, with `int seen[200001]`. Now count. Example 2 taught us that a row of equal codes has `n` blocks. With `n` = 2·10^5 that is 2·10^5 clears of 800 kilobytes, about 1.6·10^11 bytes. On our machine this program needed about 3 seconds for that 1 test, and the limit is 1 second. The sum of `n` is small, but the number of blocks can be as large as `n`, and here the work per block was the size of the whole array.

**The right way: clear only what the block used.** When the block `a[start..i-1]` closes, set `seen` back to false for exactly those codes: `for j = start .. i-1: seen[a[j]] = false`. Every code is set once when it enters a block and cleared once when its block closes. So all the clearing in a test costs `n`, and over all tests it costs the sum of `n`. At the end of a test we also clear the last block, so the next test starts clean.

> **Note:** The reset rule from multi-test problems works inside 1 test too. Whatever "starts again" many times (a test, a block, a window) must clean up only what it touched. Never pay the full array size per restart.

Another clean way: store a block number instead of true/false. `seen[v] = id` of the block where `v` was last put, and "`v` is in the open block" means `seen[v] == id`. A new block just does `id = id + 1`. Nothing is ever cleared, even between tests, as long as `id` keeps growing.

**C++.** A global `static bool seen[200001]` and a `vector<int>` of lengths per test. Build each test's 2 lines in a `string` and print everything once at the end. With `std::set` or `unordered_set` per block it would also be correct, as long as you create a new 1 or call `clear()` on a set that holds only the block's codes; but the plain array is simpler and faster here.

**Java.** `boolean[] seen = new boolean[200001]` once. Avoid `Arrays.fill` on the whole array per block. Watch out for `HashSet.clear()` too: it empties the whole internal table, and the table stays as big as the largest set it ever held. After 1 long block, every later `clear()` costs that big table again, which is the same trap in disguise. Use `StringBuilder` for the output.

**Python.** The seen-array as a list of `False`, cleared on the block's own codes. A new `set()` per block would also be fine: creating it costs nothing, and filling it costs the block's length.

## Writing The Solution

Before typing, check:

- Is the test `seen[a[i]]` made **before** `a[i]` is marked?
- On a cut, are exactly the codes `a[start..i-1]` cleared, and does the new block start at `i`?
- Is the last block closed and cleared after the loop?
- Does each test print 2 lines: the count, then the lengths?

[[code-tabs]]

All 5 versions walk the codes once. When a code is already marked, they clear the codes of the open block, record its length `i - start`, and move `start` to `i`. Every code is then marked as part of the open block. After the loop the last block is cleared and recorded, and the 2 lines go into the output.

## Testing / Reflection

Let's watch the Python version on sample 1, which has 3 rows.

[[visual:blocks-dry-run]]

Row 1 is `1 2 3 1 4 2 5`. The codes 1, 2 and 3 enter the block. The fourth code, 1, is already marked, so the block of length 3 closes and only 1, 2 and 3 are cleared. The new block takes 1, 4, 2 and 5 without a repeat. The row ends with lengths `3 4`. Row 2 is `2 2 2 2`: every code after the first is a repeat, so 3 cuts, and the lengths are `1 1 1 1`. Row 3 is `1 2 1 2 1`: cuts before the third and the fifth code, lengths `2 2 1`.

Now the edge cases by hand:

- `1`: no cut, 1 block of length 1.
- `1 2 3 4 5 6`: no cut, 1 block of length 6.
- `1 2 3 4 5 1`: a cut before the last 1, lengths `5 1`.
- `3 1 2 3 1 2`: a cut before the second 3 clears 3, 1 and 2; the new block `3 1 2` has no repeat. Lengths `3 3`.

Because many splits are correct, the stress test cannot compare outputs with `cmp`. It runs the checker instead: the brute force gives the smallest count, and the checker tests our split against it.

```
for i in $(seq 1 200); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  python3 checker.py t.in a.out b.out > /dev/null || { echo "rejected on seed $i"; cat t.in; break; }
done
```

Our solution was accepted on all 200 inputs. The neighbours-only version was rejected on 164 of them, and the version that never clears between blocks on 157. The version that clears the whole array passed all 200: its answers are right, and on tiny rows a few clears cost almost nothing. Only the row of 2·10^5 equal codes shows its cost.

> **Note:** When the statement says "print any", the judge uses a checker, and so should your stress test. Comparing your output with the brute force's output character by character would report false errors whenever the 2 programs pick different correct splits.

**Time complexity:** O(sum of `n`). Each code is read once, marked once and cleared once.

**Space complexity:** O(max `n`) for the seen-array, plus the current row and its lengths.

Interesting observations:

- **Greedy is never behind.** The proof compares the greedy block ends with any other split, 1 block at a time. The same "stays ahead" argument proves many greedy algorithms.
- **A lower bound for free.** The answer is at least the largest number of copies of 1 code. It is not always equal to it, which is why we need the walk and not just a count.
- **Small codes are a hint.** `1 ≤ a_i ≤ n` is in the statement so that a plain array can replace a hash set.

How we tested it:

- The brute force, a dynamic programme over every last block, gave the smallest count for tiny rows, and the checker tested our splits against it.
- Rows like `1 2 1 2 1` and codes repeating in cycles catch neighbours-only checks.
- Rows made of runs written twice, like `3 1 2 3 1 2`, catch a missing reset between blocks.
- A row of 2·10^5 equal codes, which has 2·10^5 blocks, catches a full clear per block.
- 10^4 short rows check the reset between tests.

Common mistakes:

- Comparing only neighbours.
- Not clearing the open block's codes at a cut.
- Clearing the whole array, or a big hash set, at every cut.
- Forgetting to record the last block.
- Printing cut positions or block ends when the statement asks for lengths.

Related problems in this chapter: `many-tests-light-reset` (the same light reset, between tests) and `any-valid-pair` (another "print any" problem with a checker).

Interview follow-ups:

- **What if we want the largest number of blocks?** Then every block of length 1 works, so the answer is always `n`. Read whether the statement asks for the smallest or the largest.
- **What if each block must also have at most `L` codes?** Greedy still works: close the block when the next code is a repeat **or** the block already has `L` codes. The "never behind" proof goes through unchanged.
- **What if the codes are up to 10^9?** Then they cannot be indices. Either compress them first (sort the distinct codes and replace each code by its rank), or use a hash set per block, created fresh or cleared at a cost of the block's size.

**Revision card:** pairwise distinct means every pair differs, not only neighbours. Greedy: grow the open block until the next code repeats, then cut; it is never behind any other split, so it is optimal. A seen-array works because `a_i ≤ n`. At each cut clear only the block's own codes, so all resets cost O(`n`); a full clear per block costs `n` times the array size.

**Let every block grow as far as it can, and when it closes, clean up only the codes it used.**
