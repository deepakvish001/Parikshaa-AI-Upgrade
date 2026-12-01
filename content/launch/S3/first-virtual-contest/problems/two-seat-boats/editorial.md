## Problem

**For each day, `n` rowers have powers `p_i`. A canoe takes exactly 2 rowers and goes out only if their powers add up to at least `S`. Each rower rows in at most 1 canoe. Print the largest number of canoes.**

```
Input:
3
4 5
3 3 4 2
3 100
10 20 30
5 10
8 7 6 5 1

Output:
2
0
2
```

With `S = 5`, the pairs `2 + 4` and `3 + 3` both reach 5: 2 canoes. With `S = 100`, even the 2 strongest give only `20 + 30 = 50`: no canoe. With `S = 10`, the rower with power 1 needs a partner of power 9, and nobody has it. The other 4 rowers make 2 canoes, for example `5 + 8` and `6 + 7`.

## Understand The Problem

**Reading the statement.** This is problem B4 of the practice set. The statement hides a pairing problem behind a story, and it does not tell you which tool to use. Let's restate it plainly.

We have `n` numbers. We want to choose as many disjoint pairs as possible, where each pair has a sum of at least `S`. "Disjoint" means no number is used in 2 pairs. Numbers that are not in any pair are simply left out. We print how many pairs we made.

The phrases that matter:

- **"exactly 2 seats".** A canoe with 1 rower does not count, even if that rower alone is stronger than `S`. So `n = 1` always gives 0, as sample 2 shows.
- **"at least `S`".** A sum equal to `S` is enough. `2 + 3` with `S = 5` is a canoe.
- **"at most 1 canoe".** Every rower is used once or not at all.
- **"`S` up to 2 · 10^9" and "`p_i` up to 10^9".** A sum of 2 powers is at most 2 · 10^9. That still fits in a 32-bit signed `int`, whose largest value is 2147483647, but only just. Many solutions use `long long` or `long` anyway, so that a small change of the limits cannot break them.
- **"the sum of `n` is at most 2 · 10^5".** Sorting each day is fine: about 2 · 10^5 · 18 steps in total. Anything that looks at every pair of rowers is not: that is 2 · 10^10 pairs for 1 big day.

How do we recognise the tool when the statement does not name it? 3 signals: the answer is a count of pairs, the condition on a pair is about its sum, and the order of the input does not matter (the rowers can be sent in any order). An order that does not matter is an invitation to sort. A sum condition on a sorted list is an invitation to look at both ends.

What do we print? 1 number per day: the count of canoes, not the pairs themselves.

> **Note:** "Choose as many pairs as possible with a condition on each pair" is a family of contest problems. When the condition only depends on the sum of the 2 values, sorting is almost always the first step, because it puts every value next to the partners it can and cannot use.

## Coming Up With The Solution

> **Note:** Set B, problem B4. Suggested time: 20 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve.

Examples by hand first, each with 1 lesson.

**Example 1:** powers `10 9 3 2`, `S = 12`. Answer 2.

**Why this example?** It breaks the most natural idea. "The 2 strongest rowers surely make a good canoe" sends `10 + 9 = 19` out. Then `3 + 2 = 5` is far too weak, and the answer would be 1. But `10 + 2 = 12` and `9 + 3 = 12` both reach `S`, so 2 canoes are possible. Putting 2 strong rowers together wastes strength: 19 is 7 more than needed.

**Example 2:** powers `1 8 4 5 2 7`, `S = 9`. Answer 3.

**Why this example?** Sorted, the powers are `1 2 4 5 7 8`. Weakest with strongest gives `1 + 8 = 9`, `2 + 7 = 9` and `4 + 5 = 9`: every rower is used, and every canoe reaches exactly 9. Pairing neighbours, `8 + 7`, `5 + 4`, `2 + 1`, gives only 2 canoes. The pattern "weakest with strongest" starts to appear.

**Example 3:** powers `8 7 6 5 1`, `S = 10`. Answer 2.

**Why this example?** Here the weakest rower cannot be saved. Even with the strongest partner, `1 + 8 = 9 < 10`. If the strongest is not enough, nobody is. So rower 1 stays ashore, and we solve the rest: `5 6 7 8`, which gives 2 canoes.

These 3 examples already contain the whole method. Sort the powers. Look at the weakest rower left and the strongest rower left:

- If together they reach `S`, send them out in 1 canoe.
- If not, the weakest can pair with nobody, because nobody is stronger than the strongest. Leave the weakest ashore.

Edge cases, before any code:

- `n = 1`: 0 canoes.
- All rowers strong (`S = 1`, say): `n / 2` canoes, rounded down.
- Nobody can pair: 0.
- A sum exactly equal to `S`: it counts.
- Odd `n`: at least 1 rower is left over.
- Powers near 10^9 and `S` near 2 · 10^9: the sum is near the edge of `int`.

### Brute force

Try every way to form pairs. Take the first free rower. Either they stay ashore, or they row with some other free rower whose power is enough. Recurse on the rest, and keep the best count.

```
best(free rowers):
    if no rower is free: return 0
    i = first free rower
    result = best(free rowers without i)              # i stays ashore
    for every free j != i with p[i] + p[j] >= S:
        result = max(result, 1 + best(free without i and j))
    return result
```

With memory over the set of free rowers (a bitmask), this is correct and works for about 20 rowers. Our `brute.py` does exactly this for days of at most 10 rowers. For 2 · 10^5 rowers it is hopeless, but it is the judge for our stress test, and it is the tool that finds the counterexamples to wrong greedy ideas.

### Optimal

Sort the powers in increasing order. Keep 2 pointers: `lo` at the weakest rower left, `hi` at the strongest rower left.

```
sort p
lo = 0, hi = n - 1, boats = 0
while lo < hi:
    if p[lo] + p[hi] >= S:
        boats += 1; lo += 1; hi -= 1     # weakest + strongest: 1 canoe
    else:
        lo += 1                          # weakest pairs with nobody
print boats
```

Each step moves at least 1 pointer, so the loop runs at most `n` times. The sort costs `O(n log n)`, and that is the whole running time.

Now the important part. This is a greedy, and **a greedy without a proof is a guess.** Example 1 showed how easily a natural guess fails. Let's prove both moves.

**Move 1: the weakest pairs with nobody, so leave them ashore.** Suppose `p[lo] + p[hi] < S`, where `p[hi]` is the largest power left. For any other rower `j` left, `p[j] ≤ p[hi]`, so `p[lo] + p[j] ≤ p[lo] + p[hi] < S`. No partner works. Leaving `lo` ashore loses nothing.

**Move 2: if the weakest and the strongest reach `S`, some best plan pairs them.** Take any best plan, call it `O`. We change `O` step by step, never lowering its number of canoes, until it contains the canoe `(lo, hi)`. There are 3 cases.

- **`hi` is ashore in `O`.** If `lo` is also ashore, add the canoe `(lo, hi)`: `O` gets 1 more canoe, which is impossible for a best plan, so this case cannot happen. If `lo` rows with some `x`, replace `x` by `hi`. The canoe `(lo, hi)` reaches `S`, as we assumed, and the count stays the same.
- **`lo` is ashore in `O`, and `hi` rows with some `y`.** Replace `y` by `lo`. The canoe `(lo, hi)` reaches `S`, and the count stays the same.
- **`lo` rows with `x`, and `hi` rows with `y`.** Swap partners: make the canoes `(lo, hi)` and `(x, y)`. The first reaches `S` by assumption. For the second, `p[y] ≥ p[lo]`, because `lo` is the weakest, so `p[x] + p[y] ≥ p[x] + p[lo] ≥ S`, because `(lo, x)` was a valid canoe in `O`. Both canoes are valid, and the count stays the same.

In every case we get a best plan that contains the canoe `(lo, hi)`. So sending them out together is safe, and the rest of the problem is the same problem on fewer rowers. The 2 moves together, repeated, give a best plan.

This kind of proof is called an **exchange argument**: take any best answer, and show that you can change it into the answer of your greedy without making it worse. It is the standard way to prove a greedy, and the 3 cases above are a good template to remember.

Let's run the walk on the third day of sample 1: sorted `1 5 6 7 8`, `S = 10`.

- `lo = 1`, `hi = 8`: `9 < 10`. Power 1 stays ashore.
- `lo = 5`, `hi = 8`: `13 ≥ 10`. Canoe 1.
- `lo = 6`, `hi = 7`: `13 ≥ 10`. Canoe 2.
- `lo` and `hi` meet: stop. Answer 2.

And on Example 1, sorted `2 3 9 10` with `S = 12`:

- `lo = 2`, `hi = 10`: `12 ≥ 12`. Canoe 1. The weakest rower gets the strongest partner, and the sum is exactly `S`: no strength is wasted.
- `lo = 3`, `hi = 9`: `12 ≥ 12`. Canoe 2.
- Answer 2, where the neighbour idea found only 1.

Now the wrong turns.

**Wrong turn 1: pair neighbours from the top.** After sorting, pair the 2 strongest, then the next 2, and so on, skipping a rower when 2 neighbours fall short. It feels safe, and it passes every sample. **But this gives the wrong answer!** On `10 9 3 2` with `S = 12` it sends `10 + 9` and then finds `3 + 2` too weak: 1 canoe instead of 2. The mistake is exactly the 1 our exchange argument avoids: a strong rower is spent on another strong rower who did not need help.

**Wrong turn 2: the right walk, but no sort.** The 2-pointer walk is correct only on a sorted list. Without the sort, `p[hi]` is not the strongest rower left, so "even the strongest is not enough" is false, and rowers are sent ashore for no reason. Sample 1 catches this: on `8 7 6 5 1` with `S = 10`, the walk compares 8 with 1, then 7 with 1, and so on, and ends with 0.

**Wrong turn 3: the right rule, found slowly.** "For the strongest free rower, look through everybody and pick the weakest free partner who still reaches `S`." This rule is also correct, by the same exchange argument. But if every search walks the whole list, the total is about `n · n / 2` steps: 2 · 10^10 for 1 day of 2 · 10^5 rowers. TLE. The 2 pointers do the same search in total `O(n)`, because the weakest partner for the next strongest rower can never be to the left of the previous 1.

> **Note:** When you invent a greedy in a contest, spend 2 minutes looking for a counterexample before you code it. Try tiny cases with 1 strong and 1 weak value on each side, like `10 9 3 2`. If you cannot break it, try to sketch the exchange argument.

**C++ details.** Read `n` as `int` and `S` and the powers as `long long`. `p[lo] + p[hi]` is then a `long long` sum, with no question about overflow. With `int`, the sum of 2 powers of 10^9 is 2000000000, which still fits, but 1 more unit in the limits would break it. `sort(a.begin(), a.end())` and 2 indices are all you need.

**Java details.** Use `long[]` and `Arrays.sort`. Read with a fast reader such as `DataInputStream` or `StreamTokenizer`: 2 · 10^5 numbers through `Scanner` costs a lot of time. Print with 1 `StringBuilder`.

**Python details.** `sorted(map(int, ...))`, then a `while` loop with 2 indices. Python integers do not overflow. The sort dominates the time.

## Writing The Solution

A checklist before typing:

- Are the powers sorted before the walk?
- Does the loop stop when `lo` meets `hi`, so that no rower sits in a canoe with themselves?
- Is the comparison `>= S`, not `> S`?
- Is the sum computed in a type that holds 2 · 10^9 safely?
- Is the count reset to 0 for every day?

[[code-tabs]]

In every version, `boats` and both pointers are set inside the loop over days, so nothing leaks from 1 day to the next. The JavaScript version stores the powers in a `Float64Array`, whose `sort` is numeric. A plain array with `sort()` and no compare function would sort the numbers as text, so 10 would come before 9.

## Testing / Reflection

Let's watch the Python code on sample 1.

[[visual:canoe-pairs-dry-run]]

On `2 3 3 4` with `S = 5`, the walk pairs 2 with 4, then 3 with 3: 2 canoes. On `10 20 30` with `S = 100`, `10 + 30` is too weak, so 10 stays ashore, then `20 + 30` is too weak, so 20 stays ashore: 0 canoes. On `1 5 6 7 8` with `S = 10`, 1 stays ashore, then `5 + 8` and `6 + 7` make 2 canoes.

First run the 3 samples. Then the examples from above, which the samples do not cover:

- `10 9 3 2`, `S = 12`: 2. Pairing neighbours gives 1.
- `1 8 4 5 2 7`, `S = 9`: 3.
- `9 9 9 1 1 1`, `S = 10`: 3. Every strong rower takes a weak rower.

Then the stress test: the exhaustive brute force against our solution on thousands of days of at most 10 rowers with powers up to 20, where both kinds of moves happen often.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The same loop with the neighbour pairing in place of `./ref` stops within the first few seeds and prints a small counterexample. This is the fastest way to test a greedy idea during upsolving.

**Tests to type in a live contest.** You rarely have time for a stress test during the contest itself. 3 hand tests cover this problem well: 1 where the 2 strongest should not row together (`10 9 3 2`, `S = 12`), 1 where the weakest must stay ashore (`8 7 6 5 1`, `S = 10`), and 1 where a sum is exactly `S`. Keep the stress loop for upsolving after the contest.

For time: 1 day of 2 · 10^5 rowers takes about 0.02 seconds in C++ and about 0.15 seconds in Python, almost all of it in the sort. The slow search from wrong turn 3 does not finish within the limit.

**Time complexity:** O(n log n) per day for the sort, plus O(n) for the walk; O(sum of `n` · log n) in total.

**Space complexity:** O(n) for the powers of 1 day.

Interesting observations:

- **Do not waste strength.** A pair only needs to reach `S`. Every unit above `S` is strength that could have lifted a weaker rower. Weakest with strongest keeps the waste small.
- **The weakest rower decides first.** Either the strongest can carry them, or nobody can. Both answers are certain, which is why the greedy can move on without looking back.
- **The exchange argument is the proof tool for greedy.** Take a best answer, swap partners, show nothing gets worse.

Common mistakes:

- Pairing the 2 strongest rowers (wrong turn 1).
- Running the 2 pointers on an unsorted list (wrong turn 2).
- A search over all rowers for every rower: O(n^2), TLE.
- Using `> S` instead of `>= S`.
- Letting `lo` and `hi` point to the same rower and counting a canoe with 1 person.

Related problems in this set: `one-change-distinct` (problem B3, just before this one) and `halve-the-largest` (problem B5, the next problem).

Interview follow-ups:

- **What if each canoe has a weight limit `W` instead, and everybody must cross, using as few canoes as possible?** It is the mirror problem: pair the heaviest with the lightest if they fit, else the heaviest goes alone. The same 2 pointers and the same kind of exchange argument.
- **What if we must also say how many rowers stay ashore?** Every canoe uses exactly 2 rowers, so `n - 2 · boats` rowers stay ashore. No second walk is needed.
- **What if we must print the pairs?** Store `(p[lo], p[hi])` each time the walk makes a canoe. With the original indices, sort pairs of (power, index) instead of plain powers.

The penalty trap for this problem in a live contest: wrong turn 1. The neighbour pairing passes all 3 samples, and the hidden tests are full of days with a few strong and many weak rowers. Before you submit a greedy, test `10 9 3 2` with `S = 12` or let a tiny brute force look for a counterexample.

**A greedy is only as good as its proof: sort, pair the weakest with the strongest, and check the exchange argument before you trust it.**
