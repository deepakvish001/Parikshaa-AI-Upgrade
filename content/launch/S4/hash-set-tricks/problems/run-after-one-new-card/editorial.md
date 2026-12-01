## Problem

**Given `n` card numbers (in any order, with repeats), you may add at most 1 new number. Print the length of the longest chain of consecutive numbers `k, k + 1, ..., k + m - 1` that are all present after that.**

```
Input:
8
4 1 8 2 9 10 6 2

Output:
5
```

The numbers present are 1, 2, 4, 6, 8, 9, 10. Buying the card 7 makes 6, 7, 8, 9, 10 a chain of length 5. No other single card does better.

## Understand The Problem

Let's slow down and say exactly what a chain is, because the whole problem hangs on it.

- A **chain** is a stretch of numbers with no hole in it: 8, 9, 10 is a chain of length 3.
- **Order in the input does not matter.** The cards come out of biscuit packets in any order. A chain is about which numbers are present, not where they stand in the list.
- **Repeats do not count twice.** Three cards with 7 are still the one number 7. A chain of 7 alone has length 1, whether Ishaan has 1 card of it or 5.
- **The new card can be any whole number from 1 upward.** It can be inside a hole, just after a chain, or even bigger than 10^9.

So the input is really a **set** of numbers. The list with repeats is only how it reaches us.

Now, what can 1 new card do? There are only 3 kinds of buys:

1. **A number that is already there.** Nothing changes. This is useless, except that it shows "at most 1" includes "buy nothing useful".
2. **A number right next to a chain**, with nothing on its other side. The chain grows by 1.
3. **A number that fills a hole of exactly 1 number** between 2 chains. The 2 chains and the new card become 1 chain. If the left chain has `L` numbers and the right chain has `R`, the joined chain has `L + 1 + R`.

A number far away from everything makes a chain of length 1, which never beats case 2.

Here is Sample 1 drawn on the number line, with `#` for a number present and `.` for a hole:

```
number : 1 2 3 4 5 6 7 8 9 10
present: # # . # . # . # # #
```

The chains are `1-2`, `4`, `6` and `8-10`. Every hole has width 1, so every neighbouring pair can be joined. The joins give `2 + 1 + 1 = 4` (buy 3), `1 + 1 + 1 = 3` (buy 5) and `1 + 1 + 3 = 5` (buy 7). The best is 5.

> **Note:** Before coding, ask your interviewer what a repeated value means. Here the statement says it plainly: a repeat does not make a chain longer. Many wrong answers to this problem come from code that treats 2, 2, 3 as a chain of 3.

The shape of the solution, before we know it:

```
read n and the numbers -> put them in a set -> find every chain once -> try "extend" and "join" for each chain -> print the best
```

### Questions about the input

- How many cards? **From 1 to 2 · 10^5.**
- How big is a number? **From 1 to 10^9.** So a plain array indexed by the number (a "presence array") of size 10^9 is out of the question; that is why we need a set.
- Can numbers repeat? **Yes,** and in the tests a number can appear tens of thousands of times.
- Is the list sorted? **No.** Any order.

### Questions about the output

- What is printed? **1 integer, a length.**
- How small can it be? **2.** There is at least 1 card, so at least 1 chain, and the card just after it makes it 1 longer.
- How big can it be? **At most `n + 1`:** all `n` cards are different and form 1 chain, and the new card extends it. That is at most 200001, so an `int` is enough. The numbers themselves stay below `10^9 + 2`, which also fits in a 32-bit `int`, but we keep them in 64-bit in C++ and Java anyway, because `x + 1` and `x - 2` are computed on them and a 64-bit key costs nothing.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some small cases by hand first.

**Example 1:** Sample 1, `4 1 8 2 9 10 6 2` → `5`.

**Why this example?** It has a repeat (2 twice), chains of length 1 and 3, and a hole of width 1 after every chain. 3 different joins are possible, and they give 3 different lengths, so we must compare them and keep the largest. Extending the longest chain alone gives only `3 + 1 = 4`, so it also shows that "longest + 1" is not enough.

**Example 2:** `7 7 7 7 7` → `2`.

**Why this example?** Every card is the same. The only chain is `7`, of length 1, and the answer is 2. A solution that counts cards instead of different numbers gets 5 or 6 here.

**Example 3:** `10 11 12 15 16 17` → `4`.

**Why this example?** The 2 chains `10-12` and `15-17` look joinable, but the hole between them holds 2 numbers, 13 and 14. 1 card fills only 1 of them. So we cannot join, and the best is `3 + 1 = 4`. A solution that joins every pair of neighbouring chains prints 7.

**Example 4:** `1 2 2 2 3 5 6` → `6`.

**Why this example?** Repeats sit inside the chain `1-3`. After sorting, the list is `1 2 2 2 3 5 6`, and a careless scan sees the step `2 → 2` and thinks the chain broke. The real chains are `1-3` and `5-6`, with the single hole 4, so the join gives `3 + 1 + 2 = 6`.

Let's do Example 1 by hand, slowly, the way we will later make the code do it.

The set is `{1, 2, 4, 6, 8, 9, 10}`. Look at each number and ask "is the number just below it missing?":

- 1: is 0 there? No. So 1 **starts** a chain. Walk up: 2 is there, 3 is not. Chain `1-2`, length 2.
- 2: is 1 there? Yes. So 2 is inside a chain that started earlier. Skip it.
- 4: is 3 there? No. Start. Walk up: 5 is not there. Chain `4`, length 1.
- 6: is 5 there? No. Start. 7 is not there. Chain `6`, length 1.
- 8: is 7 there? No. Start. 9 yes, 10 yes, 11 no. Chain `8-10`, length 3.
- 9 and 10: the number below is there. Skip.

Now for each chain, starting at `x` with length `len`:

- `1-2`: extend gives 3. Is there a chain ending at `1 - 2 = -1`? No.
- `4`: extend gives 2. A chain ends at `4 - 2 = 2`? Yes, `1-2`, length 2. Join: `2 + 1 + 1 = 4`.
- `6`: extend gives 2. A chain ends at 4? Yes, `4`, length 1. Join: `1 + 1 + 1 = 3`.
- `8-10`: extend gives 4. A chain ends at 6? Yes, length 1. Join: `1 + 1 + 3 = 5`.

The best is 5.

Observations:

- **A chain is found from its first number.** `x` is a first number exactly when `x - 1` is missing. Every chain has exactly 1 first number.
- **A join only looks 2 to the left.** The chain starting at `x` can be joined with a chain on its left only through the hole `x - 1`, and only if `x - 2` is present, which means a chain ends at `x - 2`.
- **We need a fast "is it there?".** Every step above is a question of that kind: is `x - 1` there, is `y + 1` there, does a chain end at `x - 2`. A hash set answers each in O(1) on average.
- **Repeats are harmless in a set.** They disappear when we insert.

**A wrong turn first.** The lesson before this problem solved "longest chain" with a set, so the hand writes: find the longest chain, print it plus 1. On Example 1 that gives `3 + 1 = 4`. **But this gives the wrong answer!** The answer is 5, from joining the small chain `6` with `8-10`. The best answer here does use the longest chain, but it gets its extra length from a tiny neighbour, and the "obvious" plan never looks at neighbours at all. **Lesson: when the change can merge 2 pieces, look at pairs of pieces, not just the biggest piece.**

**A second wrong turn.** Someone sorts, cuts the sorted list into chains, and joins each chain with the one before it: `previous + 1 + current`. On Example 3 that gives `3 + 1 + 3 = 7`. **But this gives the wrong answer!** The answer is 4. The hole between 12 and 15 has 2 numbers, and 1 card cannot fill both. **Lesson: a join is allowed only when the next chain starts exactly 2 above the end of the previous one.**

### Brute force

The plain way follows the story: try every card Ishaan could buy and measure the result.

Which cards are worth trying? Only a number just above or just below a number he already has. Any other number touches no chain, so it gives a chain of 1 and nothing more. That leaves about `2n` candidates.

```
best = 0
for each candidate c in {x + 1, x - 1 for every x in the set}:
    add c to the set
    measure the longest chain (walk up from every chain start)
    remove c
    best = max(best, that length)
print best
```

It is clearly correct: it tries every card that could matter and measures honestly.

How slow is it? Each measurement visits every number of the set, so it is O(n). With about `2n` candidates that is O(n²): for `n = 2 · 10^5`, about `2 · 4 · 10^10 = 8 · 10^10` set operations. Even at 10^8 simple steps per second, that is many minutes. It is a fine checker for tests with a few hundred cards.

There is a second, sneakier slow version, and it is the one people write when they think they are already fast: **walk up from every number, not only from starts.** On the chain 1, 2, ..., L, the walk from 1 takes L steps, from 2 takes L - 1 steps, and so on: about `L² / 2` steps in all. For a chain of `10^5` numbers that is `5 · 10^9` lookups. Our tests have chains of `10^5` and more, and this version runs over 10 seconds against a 1 second limit. A third version checks `x - 1` correctly but loops over the **input list** instead of the set, so a start that appears 70,000 times walks its chain 70,000 times. The tests have that case too.

Where is the waste? Every measurement rebuilds all the chains, although 1 new card changes at most 2 of them. If we find all chains **once**, we can compute the effect of every useful card from the chains alone.

### Optimal

Two passes over the set.

**Pass 1: find every chain once.** For each `x` in the set, if `x - 1` is not in the set, `x` is a start. Walk `y = x, x + 1, ...` while `y + 1` is in the set. The chain is `x..y` with `length = y - x + 1`. Store it in a map `endLen[y] = length`, keyed by its **last** number, and also keep the pair `(x, length)` in a list.

Why is this O(n) in total? A walk from a start visits only numbers of its own chain. Each number belongs to exactly 1 chain, and each chain is walked once, from its 1 start. So all the walks together take `n` steps (at most), and the "is `x - 1` there?" checks are 1 per number.

**Pass 2: try the 2 kinds of buy for each chain.** For a chain starting at `x` with `length`:

- **Extend:** `length + 1`. (Buy `y + 1`, or `x - 1`; the effect is the same.)
- **Join:** if `endLen` has an entry for `x - 2`, call it `left`. Buying `x - 1` gives `left + 1 + length`.

Keep the largest value over all chains.

Why do we only look left? Every join is a pair "left chain, right chain" with a hole of width 1 between them. We visit it exactly once, from the right chain's start. Looking right as well would only find the same joins again.

Why is a join always at least as good as extending either side? `left + 1 + length` is bigger than `length + 1` and bigger than `left + 1`, because both lengths are at least 1. So when a join exists, we never lose by taking it; but we still compute both, because most chains have no join partner.

Let's walk Sample 1 with the data structures:

| chain | start `x` | end `y` | length | `endLen[x - 2]` | value |
|---|---|---|---|---|---|
| 1-2 | 1 | 2 | 2 | none | 3 |
| 4 | 4 | 4 | 1 | `endLen[2] = 2` | 4 |
| 6 | 6 | 6 | 1 | `endLen[4] = 1` | 3 |
| 8-10 | 8 | 10 | 3 | `endLen[6] = 1` | 5 |

The best is 5, as by hand.

And Example 4, `1 2 2 2 3 5 6`: the set is `{1, 2, 3, 5, 6}`. Starts are 1 (chain `1-3`, length 3) and 5 (chain `5-6`, length 2). For the chain at 5, `endLen[3] = 3`, so the join is `3 + 1 + 2 = 6`. The repeats of 2 vanished when we built the set, so they could not cut anything.

**C++.**

```cpp
unordered_set<long long> have;   // filled with the card numbers
unordered_map<long long, int> endLen;   // last number of a chain -> its length
vector<pair<long long, int>> starts;
for (long long x : have) {
    if (!have.count(x - 1)) {   // x starts a chain
        long long y = x;
        while (have.count(y + 1)) y++;
        int length = (int)(y - x + 1);
        endLen[y] = length;
        starts.push_back({x, length});
    }
}
int best = 0;
for (auto [x, length] : starts) {
    int cand = length + 1;
    auto it = endLen.find(x - 2);
    int left = (it == endLen.end()) ? 0 : it->second;
    if (left > 0) cand = left + 1 + length;
    best = max(best, cand);
}
```

`endLen.find` is used instead of `endLen[x - 2]`, because `operator[]` would insert a zero entry for every missing key. That would still give the right answer here, but it grows the map for nothing and is a habit worth avoiding. Calling `have.reserve(2 * n + 1)` before inserting avoids rehashing while the set grows.

**Java.**

```java
HashSet<Long> have = new HashSet<>();   // filled with the card numbers
HashMap<Long, Integer> endLen = new HashMap<>();   // last number of a chain -> its length
List<long[]> starts = new ArrayList<>();
for (long x : have) {
    if (!have.contains(x - 1)) {   // x starts a chain
        long y = x;
        while (have.contains(y + 1)) y++;
        int length = (int) (y - x + 1);
        endLen.put(y, length);
        starts.add(new long[] {x, length});
    }
}
int best = 0;
for (long[] s : starts) {
    long x = s[0];
    int length = (int) s[1];
    int cand = length + 1;
    int left = endLen.getOrDefault(x - 2, 0);
    if (left > 0) cand = left + 1 + length;
    best = Math.max(best, cand);
}
```

In Java the keys are boxed `Long` objects. With `2 · 10^5` numbers that is fine: a few hundred thousand boxes and lookups run in well under the 2 second limit. Note `have.contains(x - 1)` with `x` a `long`: the expression is a `long`, it is boxed to `Long`, and the lookup works. If `x` were an `int` and the set a `HashSet<Long>`, `contains(x - 1)` would box to `Integer` and **never** match a `Long`. That bug compiles and silently says "missing" for everything. Keep the key type and the expression type the same.

**Why is it correct?** Every chain has exactly 1 start, so pass 1 lists every chain exactly once with its true length. Any useful card is either next to 1 chain (value `length + 1`) or fills a width-1 hole between 2 chains (value `left + 1 + length`), and pass 2 computes both kinds for every chain and every such pair. The largest of these is the answer.

**The sorting way.** Sorting also works, and in C it is the natural choice because C has no hash set. Sort the numbers. Scan them, growing a chain while the next number equals the current end (a repeat) or the current end + 1. When a chain ends, compare its start with the previous chain's end: if `start == prevEnd + 2`, the join `prevLen + 1 + len` is possible. That is O(n log n) for the sort and O(n) for the scan. For `n = 2 · 10^5` both ways are fast. The set way is the one this chapter teaches, and it shines when the numbers arrive one at a time or when sorting is not allowed; the sort way uses less memory and has no hashing surprises. Pick by the situation, and know both.

## Writing The Solution

Once the 2 passes are clear, the code is short. Sanity checks first:

- Do repeats collapse? (Insert into a set, or treat a step of 0 as "same chain" after sorting.)
- Is a chain started only where `x - 1` is missing, and do we loop over the **set**, not the input list?
- Is each chain stored by its **end** for the join lookup?
- Is the join checked at `x - 2`, not `x - 1`? (`x - 1` is the hole; it is never in the set when `x` is a start.)
- Is "extend" always tried, so a lone chain gives `length + 1`?
- Is the answer at least 2 for `n = 1`?

**About the input size.** The largest tests have up to `2 · 10^5` numbers. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`; Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number, so printing is not a concern.

**Test it against the brute force.** A stress test with up to 10 random numbers between 1 and 15 finds the "join any gap" bug almost at once, because holes of width 2 are common in such inputs. Repeats in a range that small find the "repeats break the chain" bug too. The O(n²) walks are correct, so a stress test cannot catch them; only a big test with a long chain does, which is why the hidden tests have chains of `10^5` numbers.

[[code-tabs]]

The C++, Java, Python and JavaScript versions follow the 2 passes step by step. The C version uses the sorting way, because C has no hash set in its standard library: it sorts with `qsort`, cuts the sorted array into chains (a step of 0 or 1 stays in the chain), and checks `start == prevEnd + 2` for the join. All 5 give the same answers on every test.

## Testing / Reflection

Let's run the code on Sample 1. We watch pass 1 find each chain from its start, then pass 2 try extend and join for each chain.

[[visual:card-chain-dry-run]]

The chains are `1-2`, `4`, `6` and `8-10`. Their values are 3, 4, 3 and 5, so the answer is 5.

**Time complexity:** O(n) on average. Building the set is `n` inserts. Pass 1 does 1 lookup of `x - 1` per number and walks each chain once, so at most `2n` lookups in all. Pass 2 does 1 map lookup per chain. For `n = 2 · 10^5` that is under `10^6` hash operations, against about `8 · 10^10` for the brute force. The sorting way is O(n log n).

**Space complexity:** O(n) for the set, the map and the list of starts.

Interesting observations:

- **A start is defined by a missing neighbour.** "x - 1 is missing" is a check of absence, and a set answers absence as cheaply as presence.
- **Storing chains by their end turns a join into 1 lookup.** The right chain asks "who ends at `x - 2`?", and the map answers at once.
- **1 change can merge 2 pieces.** Whenever an operation can glue neighbours, the answer is about pairs of neighbours, not just the biggest piece.
- **The hole must be exactly 1 wide.** A hole of 2 needs 2 cards; with `k` cards you could fill holes whose widths add up to `k`, which is a different, harder problem.
- **The walk is O(n) only because it starts at starts.** The same loop body run from every number is O(n²).

How we tested it:

- The brute force, trying every useful card, checked every small test.
- Holes of width 2 between long chains catch the "join any gap" solution.
- Every number repeated 1 to 3 times inside chains catches the solution that lets a repeat cut a chain after sorting.
- Chains of `10^5` and more numbers, shuffled, catch walking from every number.
- A chain of 70,000 numbers whose first number appears 70,000 more times catches taking starts from the input list.
- Numbers right up to `10^9` check that the card after `10^9` is allowed and nothing overflows.
- `n` different consecutive numbers give the largest answer, `n + 1`; `n` odd numbers give the smallest non-trivial one, 3.

Common mistakes:

- Printing the longest chain + 1 and never trying a join.
- Joining 2 chains with 2 or more missing numbers between them.
- Counting repeats as chain members, or letting a repeat break a chain after sorting.
- Walking up from every number, which is O(n²) on a long chain.
- Looping over the input list (with repeats) when looking for starts.
- In Java, mixing `Integer` and `Long` keys so `contains` never matches.

Related problems in this chapter: `longest-consecutive-roll-numbers` (the longest chain with no new card, the base of this problem), `next-number-present-count` (the same "is `x + 1` there?" question, used to count instead of walk) and `distinct-cells-on-walk` (a set of positions, where the key is a pair instead of 1 number).

Interview follow-ups:

- **What if Ishaan can buy `k` cards?** Sort the different numbers, so each hole has a width. Then use a sliding window over the chains: the cards needed for a window are the sum of the hole widths inside it, and the window is valid while that sum is at most `k`. Extra cards extend the ends. That is O(n log n).
- **What if the cards arrive one at a time and you must answer after each?** Keep the chains in 2 maps, `startLen` and `endLen`. A new number `v` looks up the chain ending at `v - 1` and the chain starting at `v + 1`, merges them, and updates the 2 ends. Each arrival is O(1). Tracking the best join as well needs a little more care.
- **What if you may also remove 1 card?** Removing never helps a chain; ignore it. Interviewers sometimes add it to see whether you notice.
- **What if the numbers are huge, up to 10^18?** The same code works with 64-bit keys. Only `x + 1` near the top of the range needs care.

**Revision card:** set of numbers; chain starts where `x - 1` is missing; walk up only from starts; store length by end; answer = max of `length + 1` and `left + 1 + length` when a chain ends at `x - 2`; O(n).

**When 1 change can glue 2 pieces together, find every piece once, index the pieces by their ends, and let each piece ask its neighbour in O(1).**
