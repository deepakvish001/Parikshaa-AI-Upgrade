## Problem

**There are `t` test cases. Each has `n` kites, and kite `i` has colour `c_i`. Repaint as few kites as possible so that all kites have the same colour. Print the fewest repaints, and how many different colours could be that final colour with this fewest number of repaints.**

```
Input:
3
6
4 7 4 2 4 9
5
3 3 3 3 3
4
10 20 30 40

Output:
3 1
0 1
3 4
```

In the first test colour 4 appears 3 times, more than any other colour. Keeping colour 4 means repainting the other 3 kites, and no other colour does better, so the answer is `3 1`. In the second test all kites already match: 0 repaints, and only colour 3 works. In the third test every colour appears once. Whichever colour we keep, 3 kites change, so all 4 colours are possible: `3 4`.

## Understand The Problem

The story: before Uttarayan in Ahmedabad, a kite club wants its `n` kites to fly in 1 colour for a show. Each kite already has a colour, given as a code `c_i`. Repainting 1 kite takes 1 brush job. Without the story: in a list of numbers, change as few entries as possible so that all entries are equal, and say how many target values reach that minimum.

This is a **counting** problem, the third archetype of this chapter. In a counting problem the order of the input does not matter; only how many times each value appears does.

The words that decide the problem:

- **"The same colour".** The final colour is 1 value for every kite. It may be a colour that is already used or a new 1.
- **"Fewest repaints".** We count kites that change, not colours that change.
- **"How many different colours could be the final colour".** This is the tie rule. If 2 colours both give the fewest repaints, the second number is 2.
- **`1 ≤ c_i ≤ 10^6`, `t ≤ 10^4`, sum of `n` ≤ 10^5.** Colours are codes up to 10^6, but a test can be tiny. The limits on `t` matter as much as the limits on `n`.

> **Note:** In a counting problem, first ask: if I shuffle the input, does the answer change? Here it does not. That tells you to stop thinking about positions and start thinking about counts.

The shape of the solution:

```
read t -> for each test: read n and the colours -> count each colour -> repaints and ties -> print 2 numbers
```

## Coming Up With The Solution

**The first question to ask** in a counting problem: *does the answer depend only on how many times each value appears?* Here the kites can be in any order; repainting kite 1 or kite 5 is the same work. So yes. We count first and then think about the counts.

**Example 1:** `4 7 4 2 4 9` → `3 1`.

**Why this example?** The counts are: colour 4 three times, colours 7, 2 and 9 once each. If we keep colour 4, the 3 other kites change. If we keep colour 7, the other 5 kites change. Keeping the most common colour is best, and only colour 4 is the most common.

**Example 2:** `1 6 6 1 5 1 6` → `4 2`.

**Why this example?** It has a tie at the top. Colours 1 and 6 both appear 3 times, colour 5 once. Keeping 1 repaints the three 6s and the 5: 4 repaints. Keeping 6 also gives 4. Keeping 5 gives 6. So the fewest is 4, and 2 colours reach it.

**Example 3:** `10 20 30 40` → `3 4`.

**Why this example?** Every count is 1. Any colour we keep leaves 3 kites to repaint, so all 4 colours tie.

**Example 4:** `3 3 3 3 3` → `0 1`.

**Why this example?** Nothing to do. 0 repaints and 1 possible colour. This is the case where a program that "always repaints at least 1 kite" breaks.

Now let us collect the counts in a table and look for the rule:

| Colours | `n` | Largest count | Colours with that count | Answer |
|---|---|---|---|---|
| `4 7 4 2 4 9` | 6 | 3 | 1 | `3 1` |
| `1 6 6 1 5 1 6` | 7 | 3 | 2 | `4 2` |
| `10 20 30 40` | 4 | 1 | 4 | `3 4` |
| `3 3 3 3 3` | 5 | 5 | 1 | `0 1` |

**Guess.** Let `top` be the largest count of any colour. The fewest repaints is `n - top`, and the second number is how many colours appear exactly `top` times.

The chapter's lesson is that a table that fits is a guess, not a solution. So here is the proof.

**Proof.** Pick any final colour `X`, and let `cnt(X)` be how many kites already have colour `X` (0 if none).

- Every kite that is not already `X` must be repainted, otherwise it keeps a different colour. That is `n - cnt(X)` kites, so we need at least `n - cnt(X)` repaints.
- Repainting exactly those kites works. So the cost of choosing `X` is exactly `n - cnt(X)`.

The cost is smallest when `cnt(X)` is largest, that is when `cnt(X) = top`. So the fewest repaints is `n - top`, and the colours that reach it are exactly the colours with count `top`.

What about a brand-new colour, 1 that no kite has yet? Its count is 0, so it costs `n` repaints. Since `n ≥ 1`, some colour appears at least once, so `top ≥ 1` and `n - top < n`. A new colour is never among the best choices, and the second number only counts colours that appear in the input.

> **Note:** The proof has 2 halves: a lower bound ("you need at least this many") and a construction ("this many is enough"). Most counting and greedy proofs at this level have exactly this shape. If you can only show 1 half, you do not yet know the answer.

### Brute force

For every colour that appears, count how many kites already have it, by walking over all kites. Its cost is `n` minus that count. Keep the smallest cost and how many colours reach it.

```
for each kite i:
    same = 0
    for each kite j: if c[j] == c[i]: same = same + 1
    cost of colour c[i] = n - same
answer = smallest cost, and how many different colours have it
```

It follows the proof directly, so it is correct. Each kite starts a full walk, so it costs `n^2` steps: 10^10 for `n = 10^5`. It is fine for checking tiny tests and far too slow for the real limits.

### Optimal

We need each colour's count. 2 standard ways do it in about O(`n`) or O(`n log n`).

**Way 1: sort, then count runs.** After sorting, equal colours sit next to each other in runs. Walk once, and when a run ends, its length is that colour's count:

```
sort c
top = 0, ways = 0, run = 0
for i = 0 .. n-1:
    run = run + 1
    if i == n-1 or c[i+1] != c[i]:      // the run of c[i] ends here
        if run > top: top = run, ways = 1
        else if run == top: ways = ways + 1
        run = 0
print n - top, ways
```

Sorting costs O(`n log n`), the walk O(`n`). This is our reference.

**Way 2: a count table.** Colours are at most 10^6, so an array `cnt` of size 10^6 + 1 can hold every count. For each kite, add 1 to `cnt[c[i]]`. Then look only at the colours of this test to find `top` and `ways` (count each colour once). Before the next test, set back to 0 only the cells this test touched, by walking over its colours again. Each test then costs O(`n`).

On Example 2 sorted: `1 1 1 5 6 6 6`. The run of 1s ends with length 3: `top = 3`, `ways = 1`. The run of 5 has length 1: nothing changes. The run of 6s has length 3, equal to `top`: `ways = 2`. The answer is `7 - 3 = 4` and 2.

The same Example 2 with Way 2: the walk adds 1 to `cnt[1]` three times, to `cnt[6]` three times and to `cnt[5]` once. Then we walk the colours of this test again. The first time we meet a colour we compare its count with `top`; to count each colour only once, we set its cell to 0 right after reading it. That single trick also does the reset for the next test. Colour 1 gives `top = 3`, `ways = 1`. Colour 6 gives a tie, `ways = 2`. Colour 5 is smaller. Every later visit to a colour finds 0 and is skipped. The answer is again `4 2`, and the table is clean for the next test.

Which way should you pick? Sorting needs no limit on the colour codes, so it still works if the codes go up to 10^9. The table is linear but needs the codes to be small enough to use as indices. Both are fine here; we use sorting in the reference because its loop is easy to read in the dry run.

**Wrong turn 1: "number of colours minus 1".** Look at the samples again. In `4 7 4 2 4 9` there are 4 colours and the answer is 3. In `3 3 3 3 3` there is 1 colour and the answer is 0. In `10 20 30 40` there are 4 colours and the answer is 3. Every sample fits "repaints = colours - 1", and it even sounds sensible: "each other colour needs 1 repaint". **But this gives the wrong answer!** It counts colours, but we repaint kites. On Example 2 there are 3 colours, so it prints 2, while the real answer is 4: the three 6s each need their own repaint. The pattern only works when every colour except the top 1 appears exactly once, and the samples happen to be like that.

**Wrong turn 2: forgetting the last run.** A common way to count runs compares `c[i]` with `c[i-1]` and closes the old run when they differ. Then the last run never closes, because no different value comes after it. If the most common colour is the largest value, its run is lost. On `3 3 3 3 3` this version never closes the only run and prints `5 0`. Our loop closes a run when `i` is the last index or the next value differs, so the last run is handled in the same place as every other run.

**Wrong turn 3: clearing the whole table every test.** Way 2 with a small change: before every test, clear all 10^6 + 1 cells with `memset`, then scan all 10^6 colours to find `top`. It is correct. But `t` can be 10^4, and every test pays 10^6 work even when `n = 10`. That is 10^10 operations in total. On our machine it took about 9 seconds against a limit of 1. The fix is to clear and scan only the colours that the test uses.

> **Note:** When a problem has `t` test cases, the cost per test must depend on that test's `n`, not on the largest possible value. "Sum of `n` ≤ 10^5" is a promise about `n`, and says nothing about a 10^6 table you rebuild every time.

**C++.** `sort(c.begin(), c.end())` on a `vector<int>`, then the run loop. Every count fits in `int`. Build the output in 1 `string` and print it once. If you use a count table, make it `static` or global (4 MB does not belong on the stack) and reset only touched cells.

**Java.** `Arrays.sort` on an `int[]` is fine here. Use a fast reader (`DataInputStream` or `StreamTokenizer`) and 1 `StringBuilder`. A `HashMap<Integer, Integer>` also works, but it is slower and boxes every number; the sorted array is simpler.

**JavaScript.** `array.sort()` without a comparator sorts numbers as text: 10 comes before 9. Use `Int32Array.prototype.sort`, which is numeric, or pass `(x, y) => x - y`. In this problem a text sort still keeps equal values together, so the counts would survive, but the habit will hurt you in the next problem.

**Python.** `sorted` plus the run loop, or `collections.Counter`. Both are fast enough for 10^5 numbers.

## Writing The Solution

Before typing, check:

- Is `run` reset to 0 when a run closes?
- Is the last run closed (the `i == n-1` check)?
- Does a tie add 1 to `ways`, and does a new larger count reset `ways` to 1?
- Is the first number `n - top`, kites and not colours?
- Is all work per test about O(`n`) or O(`n log n`), with no full 10^6 sweep?

[[code-tabs]]

All 5 versions sort the colours and walk the runs once. A run closes at the last index or before a different value. A longer run replaces `top` and resets `ways` to 1; an equal run adds 1 to `ways`. Each test prints `n - top` and `ways` on 1 line, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:runs-dry-run]]

In the first test the sorted colours are `2 4 4 4 7 9`. The run of 2 gives `top = 1`. The run of three 4s gives `top = 3` and `ways = 1`. The runs of 7 and 9 are shorter and change nothing. The answer is `6 - 3 = 3` and 1. In the second test there is 1 run of length 5: `0 1`. In the third test the first run sets `top = 1`, and each of the next 3 runs ties it, so `ways` grows to 4. The answer is `3 4`.

The edge cases by hand:

- `n = 1`: 1 run of length 1. Answer `0 1`.
- All kites the same colour: `0 1`.
- All colours different: `n - 1` and `n`.
- 2 colours with equal counts: `n / 2` and 2.
- The most common colour is the largest code: the last run decides the answer.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use only colours 1 to 4, so ties and long runs are common. Our solution matched the brute force on every seed. The "colours minus 1" version failed on 10 of our 12 small random tests, and the "last run" version on 11 of them.

**Time complexity:** O(`n log n`) per test for the sort, O(sum of `n` log `n`) in total. The count table with touched-cell reset is O(`n`) per test.

**Space complexity:** O(`n`) for the colours.

Interesting observations:

- **Order does not matter, so count.** Once you see that shuffling the input keeps the answer, the problem becomes a question about counts.
- **Lower bound plus construction.** "Each kite that is not `X` must change" and "changing exactly those is enough" together prove `n - cnt(X)`.
- **The samples can hide a pattern.** "Colours minus 1" fits all 3 sample tests and is still wrong.
- **Per-test cost.** With many tests, a fixed 10^6 cost per test is the real danger, not the size of 1 test.

How we tested it:

- The brute force checked tiny tests with only 4 colours.
- Tests where 2 or more colours share the top count check the tie rule.
- Tests where the most common colour is the largest code catch the lost last run.
- 10^4 tests of 10 kites each catch the full-table clear.
- Tests where top colours repeat many times catch "colours minus 1".

Common mistakes:

- Counting colours instead of kites.
- Losing the last run after sorting.
- Clearing or scanning a 10^6 table for every test.
- Printing 1 for the tie count no matter what.
- Sorting numbers as text in JavaScript.

Related problems in this chapter: `count-to-balance` (another counting problem where only the counts of 2 letters matter) and `single-out-odd-one` (counting to find the 1 value that is different).

Interview follow-ups:

- **What if repainting kite `i` costs `w_i` rupees?** Keeping colour `X` costs the total weight of kites that are not `X`. That is the total weight minus the weight already on `X`, so pick the colour with the largest total weight. The same counting, with weights instead of 1s.
- **What if you may leave at most `k` kites unpainted in a different colour?** Then the cost is `max(0, n - top - k)`: the lower bound and the construction both shift by `k`.
- **What if the kites stand in a row and you may only repaint a block of consecutive kites?** Now order matters, and counting alone is not enough. Ask the first question again: shuffling changes the answer, so this is no longer a pure counting problem.
- **What if colours go up to 10^9?** The table no longer fits, but sorting still works, and so does a hash map.

**Revision card:** the cost of making every kite colour `X` is `n - cnt(X)` (lower bound plus construction). So the answer is `n - top` and the number of colours with count `top`; a new colour never ties. Sort and count runs, closing the last run too. Traps: colours minus 1, the lost last run, a 10^6 clear per test.

**Shuffle the input in your head: if the answer does not move, count first, then prove the formula from the counts.**
