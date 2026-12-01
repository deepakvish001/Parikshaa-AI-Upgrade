## Problem

**Given the counts `c[1..n]` of `n` kinds of sweets in a box, take out the fewest pieces so that no 2 kinds still in the box have the same count. A kind with 0 pieces left is gone and clashes with nothing. Print the fewest pieces to take out.**

```
Input:
5
3 5 1 5 3

Output:
2
```

Take 1 piece out of one of the kinds with 5 (it keeps 4), and 1 piece out of one of the kinds with 3 (it keeps 2). The box now holds 5, 4, 3, 2 and 1 pieces: all different. No way with only 1 piece works, because there are 2 separate clashes, so the answer is 2.

## Understand The Problem

Let's not jump to code. The rules are simple, but each one hides a trap, so let's write them out.

- **We may only take pieces out.** A count can go down, never up. So `5, 5` cannot become `5, 6`; it must become `5, 4` (or worse).
- **Only kinds still in the box must differ.** If a kind loses all its pieces, it is gone. Several kinds may be gone at the same time, and 2 gone kinds do not clash. In numbers: all **positive** final counts must be different; the count 0 may repeat.
- **We print 1 number:** the total of the pieces taken out. Not which ones, not the final counts.
- **The answer can be big.** With `2 · 10^5` kinds of `10^9` pieces each, the kinds end at `10^9, 10^9 - 1, 10^9 - 2, ...`, and the pieces taken out add up to `0 + 1 + 2 + ... + 199999`, about `2 · 10^10`. That is far past `2^31 - 1 = 2,147,483,647`, so the total needs **64 bits**.

> **Note:** In an interview, a good question here is "may a kind disappear completely, and does a gone kind count?". The answer changes the problem: if every kind had to stay in the box, `1 1 1` would have no answer at all. Here it is allowed, and gone kinds are ignored.

The shape of the solution, before we know it:

```
read n and c[1..n] -> decide how many pieces each kind keeps -> print the total taken out
```

Taking out the fewest pieces is the same as **keeping the most pieces**, since the starting total is fixed. That way of looking at it will help with the proof.

### Questions about the input

- How many kinds? **From 1 to 2 · 10^5.** 1 kind never needs any change.
- How many pieces per kind? **From 1 to 10^9.** Every kind starts in the box, with at least 1 piece.
- Can counts repeat? **Yes,** that is the whole point. All of them can be equal.
- Are the counts sorted? **No.** They come in any order.

### Questions about the output

- What is printed? **1 integer, the fewest pieces taken out.**
- Can it be 0? **Yes,** when all counts are already different.
- Is there always an answer? **Yes.** Taking every piece out of all kinds but 1 always works. It is just not the best.
- How big can it get? **About `2 · 10^10`,** as computed above, so `long long` in C++ and `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some boxes by hand.

**Example 1:** `3 5 1 5 3` → `2`.

**Why this example?** It has 2 separate clashes (the 5s and the 3s), and the fix for the 5s (lower one to 4) does not touch anything else, while the fix for the 3s (lower one to 2) fits into a free gap. It is the typical box.

**Example 2:** `1 1 1` → `2`.

**Why this example?** A kind with 1 piece cannot be lowered to a new positive count. The only way out is 0. It checks that gone kinds may repeat, and that nobody is lowered below 0.

**Example 3:** `6 4 6 6` → `4`.

**Why this example?** The lowered counts run into each other and into a count that was fine at the start. The 6s become 6, 5 and 4, and now the kind that had 4 from the start clashes with a lowered 6, so it has to go down to 3. One fix causes another, like a line of falling dominoes.

**Example 4:** `5 5` → `1`.

**Why this example?** It is the smallest clash, and it is where the first tempting idea goes wrong.

Let's start from index 0 and do Example 3 by hand, `6 4 6 6`, with no plan yet.

- The first `6`: nothing is in the box yet, so it keeps 6.
- `4`: different from 6. Keep 4.
- The second `6`: 6 is taken. Lower it to 5. 1 piece out.
- The third `6`: 6 and 5 are taken, so lower it to 4. But 4 is taken too! Lower it to 3. 3 pieces out.

That gives 4 pieces in all, and the counts 6, 4, 5, 3. It happens to be right here. But notice what we did: the order we looked at the kinds in decided who lost pieces. Would a different order be worse? Try the kinds in the order `4, 6, 6, 6`: keep 4, keep 6, lower to 5, lower to... 4 is taken, so 3. The same 4 pieces. And `6, 6, 6, 4`: 6, 5, 4, and then the original 4 must become 3. Also 4. In this box the order did not matter. Is that always true? We do not know yet, and guessing is how greedy solutions go wrong. A clean rule with a proof is better.

Observations:

- **The biggest kind never needs to lose a piece.** Nothing above it can clash with it, because nothing is above it. If it clashes with another kind of the same size, we can always lower the other one instead.
- **Big kinds should get the big counts.** If a kind with 6 pieces ends at 3 while a kind with 4 pieces keeps 4, we could have given 4 to the 6-kind and 3 to the 4-kind, keeping the same total. That is an exchange, and it says: **sort the kinds by count, biggest first, and their final counts can follow that order.**
- **After sorting, each kind's best count is forced.** It can keep at most 1 less than what the kind before it kept, and it can keep at most its own count. So it keeps the smaller of the two, and never less than 0.
- **At least O(n).** Every count matters, so we must read them all. Sorting adds O(n log n).

### Two tempting greedies and their counter-examples

Before we trust the sort-and-lower greedy, let's look at the greedies people try first, and break them.

**Tempting greedy 1: "when a count is taken, throw that kind out."** Walk the kinds; if a count is already used, take out all pieces of that kind, so it is gone and cannot clash. It is easy to code and it always gives distinct counts.

On Example 4, `5 5`: the first kind keeps 5, the second clashes, so all 5 of its pieces come out. It prints 5. **But this gives the wrong answer!** Taking out just 1 piece gives `5, 4`, which is fine. The answer is 1. **Lesson: a greedy that fixes a clash in the most drastic way is safe but wasteful. The question is not "how do I remove the clash?" but "what is the smallest change that removes it?".**

**Tempting greedy 2: "lower each kind to 1 below the kind before it, as given."** Sort the counts from the biggest. For each kind, if its count is not smaller than the count of the kind before it, lower it to that count minus 1.

On `4 4 4`: the second 4 is not smaller than the first 4, so it becomes 3 (1 piece out). The third 4 is not smaller than the second kind's **original** count 4, so it becomes 4 - 1 = 3 (1 piece out). It prints 2, with final counts 4, 3, 3. **But this gives the wrong answer!** 2 kinds end at 3. The answer is 3: final counts 4, 3, 2. The mistake is comparing with what the previous kind **had**, not with what it **kept**. **Lesson: in a chain of greedy decisions, each decision must look at the result of the one before it, not at the input.**

**And a third, smaller slip:** forgetting that a count cannot go below 0. On `1 1 1`, the rule "keep 1 less than the previous kind kept" gives 1, then 0, then -1, which is "taking out 2 pieces from a kind that has 1". It prints 3 instead of 2. Once a kind is gone, every later kind may still go to 0, and no further.

### Brute force

The straightforward simulation: sort the kinds from the biggest, keep a set of the counts already in the box, and for each kind take pieces out **1 at a time** until its count is not in the set (or it is 0). Then put its count in the set (if it is positive).

```
sort c from the biggest
used = empty set
removed = 0
for each x in c:
    while x > 0 and x is in used:
        x = x - 1
        removed = removed + 1
    if x > 0: add x to used
print removed
```

It is correct (as we will prove for the greedy, it follows the same choices: each kind ends at the largest free count not above its own). It is simple. But how much work does it do? Every pass of the inner loop takes out exactly 1 piece, so the number of passes **is the answer**. With `10^5` kinds of `10^5` pieces each, the answer is `0 + 1 + ... + 99999`, about `5 · 10^9`, and each pass is a hash set lookup. That takes far more than 15 seconds against a 1 second limit, even in C++. At the full limits the answer reaches `2 · 10^10`.

Where is the waste? The inner loop walks down 1 step at a time to a number we can compute directly: after sorting, the counts already used are exactly the counts kept by the kinds before, and those form a falling sequence. The largest free count not above `x` is just `min(x, last kept - 1)`.

### Optimal

Sort the counts from the biggest, then:

1. `allowed = c[0]`, the biggest count. The first kind keeps everything.
2. For each kind `i` in sorted order: `keep = min(c[i], allowed)`. Add `c[i] - keep` to the answer.
3. Then `allowed = max(0, keep - 1)`: the next kind must end strictly below this one, unless this one is already gone.

Let's run it on Example 3, `6 4 6 6`, sorted to `6 6 6 4`:

| i | c[i] | allowed | keep | taken out | total |
|---|---|---|---|---|---|
| 0 | 6 | 6 | 6 | 0 | 0 |
| 1 | 6 | 5 | 5 | 1 | 1 |
| 2 | 6 | 4 | 4 | 2 | 3 |
| 3 | 4 | 3 | 3 | 1 | 4 |

The answer is 4, as by hand. On Example 2, `1 1 1`: allowed 1, keep 1; allowed 0, keep 0 (1 out); allowed `max(0, -1) = 0`, keep 0 (1 out). The answer is 2, and the floor at 0 is what saves the last step. On Example 4, `5 5`: keep 5, then allowed 4, keep 4: 1 out.

On Example 1, `3 5 1 5 3`, sorted to `5 5 3 3 1`: keep 5; allowed 4, keep 4 (1 out); allowed 3, keep 3; allowed 2, keep 2 (1 out); allowed 1, keep 1. The answer is 2.

**A picture that helps.** Draw the sorted counts as a row of towers, tallest on the left. The kept counts form a staircase that must step down by at least 1 from tower to tower, until it reaches the floor at 0. Each tower is cut down to the staircase or left as it is, whichever is lower. The greedy builds the highest staircase that fits: every step goes down by exactly 1, unless the tower itself is already lower, and then the staircase drops to the top of that tower.

**Why is it right? Part 1: the exchange argument.** Take any best way to empty pieces, and look at its final counts `k[i]` (with `k[i] ≤ c[i]`, and the positive ones all different). Put the kinds in sorted order, biggest count first. Suppose 2 kinds are "out of order": kind `a` has more pieces than kind `b` at the start (`c[a] ≥ c[b]`), but ends with fewer (`k[a] < k[b]`). **Swap their final counts**: give `a` the count `k[b]` and `b` the count `k[a]`.

- Is it allowed? `a` gets `k[b] ≤ c[b] ≤ c[a]`, so `a` still only loses pieces. `b` gets `k[a] < k[b] ≤ c[b]`, so `b` also only loses pieces.
- Are the final counts still different? The set of final counts did not change; only who has which one.
- Is it worse? The total kept is `k[a] + k[b]` before and after. The same.

So we can keep swapping until the final counts **fall along the sorted order**: a kind with more pieces at the start never ends with fewer than a kind with fewer pieces at the start. In such a solution, the positive final counts strictly fall from kind to kind, and once a kind is at 0, all later ones are at 0 too.

**Why is it right? Part 2: the greedy stays ahead.** Now compare the greedy with any solution whose final counts fall along the sorted order. Call the greedy's kept counts `g[i]` and the other's `k[i]`. Claim: **`g[i] ≥ k[i]` for every `i`.**

- For `i = 0`: `g[0] = c[0]`, the most kind 0 can keep. So `g[0] ≥ k[0]`.
- For a later `i`: if `k[i] = 0`, there is nothing to show. If `k[i] > 0`, then `k[i] ≤ c[i]`, and since the final counts fall, `k[i] ≤ k[i - 1] - 1 ≤ g[i - 1] - 1`, using the claim for `i - 1`. The greedy keeps `g[i] = min(c[i], max(0, g[i - 1] - 1))`, and both parts of that minimum are at least `k[i]`. So `g[i] ≥ k[i]`.

The greedy keeps at least as much as the other solution at every position, so it keeps at least as much in total, which means it takes out at most as many pieces. And the greedy's own counts are valid: they fall strictly while positive, so no 2 positive ones are equal. **So the greedy is optimal.** Parts 1 and 2 together are the whole proof: the exchange lets us compare only with solutions of a nice shape, and among those the greedy is never behind.

> **Note:** "Stays ahead" is the right tool when a greedy builds its answer one position at a time. You show that after every step, the greedy's partial answer is at least as good as anyone else's, by induction. The exchange argument is often needed first, to put "anyone else's" answer into the same order as the greedy's.

**Complexity boxes.** The brute force costs O(n log n + answer), and the answer can be `2 · 10^10`. What could be better? A single pass with O(1) per kind is possible once the counts are sorted, so the whole cost is the sort: O(n log n). Could we skip the sort? The counts go up to `10^9`, so a counting sort is out, and the greedy really needs the kinds from the biggest down. O(n log n) for `2 · 10^5` numbers is about `3.5 · 10^6` steps, nothing at all.

## Writing The Solution

If the table above is clear, the code is a sort and a loop. Sanity checks first:

- Is the array sorted from the **biggest** count down? Sorting the other way gives a wrong answer silently.
- Does `allowed` start at the biggest count (or any number at least that big)?
- Is `keep` the minimum of the count and `allowed`, and is `allowed` set from `keep`, not from `c[i]`?
- Is `allowed` kept at 0 or more with `max(0, keep - 1)`?
- Is the total 64-bit? And the subtraction `c[i] - keep` too?
- Does the code work for `n = 1`? It keeps everything and prints 0.

**C++.**

```cpp
sort(c.begin(), c.end(), greater<long long>());   // the biggest count first
long long allowed = c[0];   // the most this kind may keep: below the last kept count
long long removed = 0;
for (int i = 0; i < n; i++) {
    long long keep = min(c[i], allowed);
    removed += c[i] - keep;
    allowed = max(0LL, keep - 1);
}
cout << removed << "\n";
```

`greater<long long>()` sorts from the biggest. The counts are stored as `long long`, which makes `min` and `max` work without casts; `0LL` keeps both arguments of `max` the same type, which C++ requires.

**Java.**

```java
Arrays.sort(c);   // ascending: we walk it from the end, the biggest count first
long allowed = c[n - 1];   // the most this kind may keep: below the last kept count
long removed = 0;
for (int i = n - 1; i >= 0; i--) {
    long keep = Math.min(c[i], allowed);
    removed += c[i] - keep;
    allowed = Math.max(0, keep - 1);
}
System.out.println(removed);
```

Java has no "sort descending" for a primitive `long[]`, so we sort ascending and walk from the end. That is the usual trick: sorting a `Long[]` with a reverse comparator would work too, but it sorts objects, which is slower and uses more memory. `Math.max(0, keep - 1)` mixes an `int` and a `long`; Java widens the `0` to `long` by itself.

**Test it against the brute force.** A small stress test settles any doubt about the order of the kinds: random boxes with up to 6 kinds and counts up to 5, compared with a search over every possible set of final counts. It catches "compare with the original count" within a few tries, and "throw the whole kind out" at once.

[[code-tabs]]

The C version sorts with `qsort` and a comparison function that returns `(x < y) - (x > y)`, which orders from the biggest and avoids the overflow of `return y - x` on big numbers. The JavaScript version sorts a `Float64Array`, which sorts numbers by value (a plain array's `sort()` without a comparator would sort them as strings: `10` before `9`). Its total stays below `2^53`, so a plain number holds it exactly.

## Testing / Reflection

Let's run the code on Sample 1, `3 5 1 5 3`. We watch the sorted counts, `allowed`, what each kind keeps, and the running total taken out.

[[visual:sweets-box-dry-run]]

The sorted counts are 5, 5, 3, 3, 1. The kinds keep 5, 4, 3, 2 and 1, so 1 piece comes out of the second kind and 1 out of the fourth. The program prints 2.

**Time complexity:** O(n log n) for the sort, plus O(n) for the loop. For `n = 2 · 10^5` that is a few million steps, against up to `2 · 10^10` for the brute force.

**Space complexity:** O(n) for the counts, and O(1) extra.

Interesting observations:

- **"Fewest removed" is "most kept".** Turning the question around made the proof easy to state: compare what each solution keeps, position by position.
- **Sorting gave the greedy its order.** Without sorting, there is no "previous kind" to stay below. The exchange argument is what tells us the sorted order is safe.
- **0 is special.** The only count that may repeat is 0, and the greedy handles it with a floor, not with a special case.
- **A chain reaction is still O(1) per step.** Example 3 looked like dominoes falling, but each kind only needs the one value kept before it.
- **The slow idea's cost is the answer itself.** When a simulation moves 1 unit per step, look for the formula that jumps straight to where the steps would end.

How we tested it:

- The 1-at-a-time simulation checked every small test, and a search over all final counts checked the greedy on many tiny boxes before the tests were written.
- `5 5` and boxes with many repeats catch throwing a whole kind out.
- Long chains of equal or close counts (like `4 4 4` and the "pairs" tests `V, V, V - 1, V - 1, ...`) catch comparing with the original count.
- Boxes with many 1s, and `1 1 1 1`, catch the missing floor at 0.
- `8 · 10^4` kinds of `10^9` pieces give an answer of about `3.2 · 10^9`, which catches an `int` total.
- `10^5` kinds of `10^5` pieces, and a shuffled band of close counts, make the 1-at-a-time simulation run far past the limit.

Common mistakes:

- Sorting from the smallest count and walking from the front.
- Comparing with `c[i - 1]` instead of the kept count of the kind before.
- Letting `allowed` go negative.
- An `int` total, or computing `c[i] - keep` in `int`.
- Thinking a gone kind still clashes with another gone kind, and answering "impossible" or taking out too much.

Related problems in this chapter: `diwali-sale-every-third-free` (sort from the biggest, then a fixed greedy rule, proved by an exchange), `tempo-load-most-units` (sort, then take greedily, with a 64-bit total) and `toffees-by-rank-in-line` (a chain of decisions where each one depends on the neighbour's result, not on its input).

Interview follow-ups:

- **What if the box is a string, and the kinds are letters?** Count the 26 letters, drop the zeros, and run the same greedy on at most 26 counts. There even the 1-at-a-time simulation is fast, because it can never take out more pieces than the string has letters; the greedy is still the clean way.
- **Print the final count of every kind, in input order.** Sort the indexes by count instead of the counts, and store each kind's `keep` at its index. Ties between kinds with equal counts need a rule, for example "the earlier kind keeps more".
- **What if pieces could also be added, at some cost?** Then the problem is no longer "only go down", and a greedy that walks from the biggest no longer works by itself; it becomes an assignment problem.
- **What if every kind must stay in the box?** Then the final counts must be `n` different positive numbers, so the kind in position `i` of the sorted order needs at least `n - i` pieces. Check that first, and print "impossible" when it fails.
- **What if the counts arrive one at a time and you must answer after each?** Keep the counts in a sorted structure; adding one kind can change the kept counts of all smaller kinds, so the answer must be updated with care, not recomputed.

**Revision card:** sort from the biggest; `keep = min(c, allowed)`, `answer += c - keep`, `allowed = max(0, keep - 1)`; O(n log n); 64-bit total; proof: exchange into sorted order, then the greedy stays ahead; traps: dropping a whole kind, comparing with the original previous count, no floor at 0, `int`, 1 piece at a time.

**When a greedy makes a chain of decisions, prove it in 2 steps: an exchange that puts every good answer into the greedy's order, and a "stays ahead" induction that shows the greedy is never behind in that order.**
