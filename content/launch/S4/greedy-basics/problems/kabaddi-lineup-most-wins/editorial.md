## Problem

**We have `n` raiders with strengths `r[i]` and the rival college has `n` defenders with strengths `d[i]`. Each raider plays exactly 1 defender. A duel is our win only if our raider is strictly stronger. Choose the lineup and print the most wins.**

```
Input:
6
7 3 9 5 6 2
4 8 5 1 6 6

Output:
5
```

Sorted, our raiders are `2 3 5 6 7 9` and their defenders `1 4 5 6 6 8`. A lineup with 5 wins: 2 beats 1, 5 beats 4, 6 beats 5, 7 beats 6, 9 beats the other 6, and 3 plays 8 and loses.

## Understand The Problem

Let's say exactly what we choose and what is fixed.

- **Fixed:** both teams' strengths. The rival lineup is already handed in, so their defenders do not react to our choice.
- **We choose:** a pairing. Every raider plays exactly 1 defender and every defender plays exactly 1 raider. In other words, we arrange our raiders against their list.
- **We count:** the duels where our raider is **strictly** stronger. An equal duel is a loss for us. A big win and a narrow win count the same, 1 each.
- **We print:** 1 number, the most wins over all pairings.

2 small facts shape everything:

- **Only the order of strengths matters.** Whether our raider wins depends only on "is `r` bigger than `d`?". So sorting both teams loses nothing.
- **A lost duel is still a duel.** A raider who cannot win anything is not useless: they can take a strong defender out of the way, so a stronger raider of ours does not have to face them.

The shape of the solution, before we know it:

```
read n, r[1..n], d[1..n] -> sort both -> match them with 1 pointer -> print the wins
```

### Questions about the input

- How many players? **`n` on each side, from 1 to 2 · 10^5.**
- How big is a strength? **From 1 to 10^9**, so an `int` holds every strength.
- Can strengths repeat? **Yes,** inside a team and across the teams. Equal strengths are where most mistakes hide.
- Is the input sorted? **No.** The order is just the order the coaches wrote the names.

### Questions about the output

- How many numbers? **1.**
- Do we print the lineup? **No, only the count.** Several lineups can reach the same best count, and the count is unique, so the checker compares exactly.
- What is the range? **From 0 to `n`.** It fits in an `int`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few cases by hand.

**Example 1:** Sample 1 → `5`.

**Why this example?** It has a raider (3) who is weaker than every defender but 1, a defender (8) whom only 1 raider can beat, and 2 defenders of the same strength (6). The best lineup must give up exactly 1 duel, and it must be the right one.

**Example 2:** `r = 4 4 4`, `d = 4 4 4` → `0`.

**Why this example?** Every duel is a tie. It checks the word "strictly". A solution that writes `>=` instead of `>` prints 3 here.

**Example 3:** `r = 5 3`, `d = 1 4` → `2`.

**Why this example?** It is the smallest case where "use your best raider on their weakest defender, to be sure of a win" fails. That rule sends 5 against 1 and leaves 3 against 4: 1 win. The right lineup, 3 against 1 and 5 against 4, wins both.

**Example 4:** `r = 1 4 5`, `d = 2 3 6` → `2`.

**Why this example?** Pairing the sorted lists rank by rank gives `1 vs 2`, `4 vs 3`, `5 vs 6`: 1 win. But 4 beats 2 and 5 beats 3, and the raider of strength 1 takes the defender of strength 6: 2 wins. One strong defender pushes the rank pairing out of line.

Let's start from the weakest defender on Example 1 and think. The sorted defenders are `1 4 5 6 6 8`. Who should beat the defender of strength 1? Every one of our raiders can. If we use 9 on them, we have wasted the only raider who can beat 8. If we use 2, the weakest raider who still wins, we have spent the least valuable winner. So **2 beats 1**.

Next defender: 4. Our raiders left are `3 5 6 7 9`. Raider 3 cannot beat 4. Can raider 3 beat any defender left? No: every defender left is at least 4. So raider 3 is useless for winning. We keep them aside to lose against someone. The weakest raider who beats 4 is 5: **5 beats 4**.

Next: 5. Raiders left `6 7 9`. **6 beats 5**. Next: 6. **7 beats 6**. Next: the other 6. **9 beats 6**. The last defender, 8, gets raider 3, who loses. Total: 5 wins. That matches the answer.

**Why not 6 wins?** It helps to see why the answer cannot be bigger, not only that 5 is possible. Defender 8 can only be beaten by raider 9. The 2 defenders of strength 6 can only be beaten by raiders 7 and 9. So the 3 defenders `6, 6, 8` together can be beaten only by the 2 raiders `7, 9`, and 2 raiders win at most 2 duels. At least 1 of those 3 defenders stays unbeaten, so at most 5 wins. Arguments like this ("these `k` defenders can only be beaten by fewer than `k` raiders") are how you convince yourself, or an interviewer, that a count is the best possible.

Observations:

- **Handle their defenders from weakest to strongest.** The weakest defender is the easiest win, so if any win is possible, it is possible there.
- **Beat each defender with the weakest raider who wins.** Stronger raiders are more useful later, against stronger defenders.
- **A raider who cannot beat the weakest defender left cannot beat anyone left.** That raider becomes a sacrifice and plays one of the defenders we never beat.
- **Since both teams are sorted, the "weakest raider who beats the current defender" only moves forward.** So 1 pass with 2 pointers is enough.

**A wrong turn first.** The most natural idea after sorting: pair them rank by rank, our `k`-th weakest against their `k`-th weakest, and count the wins. It "keeps things fair" and looks like the obvious use of 2 sorted lists. On Example 4 it gives 1 win. **But this gives the wrong answer!** The answer is 2. The trouble is 1 defender who is stronger than all of us: in the rank pairing they sit at the top and push every one of our raiders 1 place too far up the list. **Lesson: when some players can never win, the pairing must decide where they go. Rank by rank never sends a weak raider against a strong defender on purpose, and that is exactly the move we need.**

**A second wrong turn.** A cleverer idea: "be sure of each win: our strongest raider takes their weakest defender, our second strongest takes their second weakest, and so on, while we still win". On Example 3 it sends 5 against 1 (win) and then 3 against 4 (loss): 1 win. **But this gives the wrong answer!** The answer is 2. The strong raider won a duel that the weak raider could also have won, and nobody was left for the defender of strength 4. **Lesson: a win by a large margin is wasted strength. The greedy should spend the least strength that still gets the win.**

**A third, small wrong turn.** The right greedy with `r[k] >= d[w]` instead of `r[k] > d[w]`. On Example 2 it prints 3, but every duel there is a tie. **Lesson: read the comparison in the statement twice. "Stronger" means `>`.**

> **Note:** A good way to break a matching greedy is to look for the 2 resources it treats as equal. "Pair by rank" treats every raider as tied to 1 position. "Strongest on weakest" treats a narrow win and a big win as equal. Each counter-example above is 2 or 3 players long.

### Brute force

The safe way does not trust any greedy. Draw the graph where raider `i` is joined to defender `j` when `r[i] > d[j]`. A lineup wins exactly the duels of a **matching** in this graph (a set of pairs where nobody appears twice), and any matching can be completed to a full lineup by pairing the leftover players at random. So the answer is the size of a **maximum matching**, which augmenting paths find. Our `brute.py` does exactly that. It is about `O(n^3)` in the worst case, fine for 200 players and hopeless for 2 · 10^5.

A simpler slow solution is the greedy written the plain way:

```
sort r and d
used = all false, wins = 0
for each defender d[j], weakest first:
    for k = 0 .. n - 1:
        if not used[k] and r[k] > d[j]:
            used[k] = true, wins += 1
            break
print wins
```

It is correct (it is the same greedy), but the inner scan starts from 0 every time and walks past all the raiders already used. For 2 · 10^5 players that is up to about `2 · 10^10` steps, and our C++ version of it takes far more than the 1 second limit on the largest tests.

Where is the waste? The weakest raider who beats `d[j]` never moves backward when `j` grows, because `d[j]` only grows. Every raider skipped once (used, or too weak) stays skipped for every later defender. So the scan can continue from where it stopped.

### Optimal

Sort both teams in ascending order. Keep 1 pointer `wins` on the defenders: `d[0..wins-1]` are beaten, and `d[wins]` is the weakest defender not beaten yet. Walk our raiders from weakest to strongest:

- If `r[k] > d[wins]`, raider `k` beats defender `wins`: `wins += 1`.
- Otherwise raider `k` cannot beat `d[wins]`, so they cannot beat anyone left. They are a sacrifice: they will play one of the defenders that stay unbeaten.

At the end, `wins` is the answer. (We also check `wins < n` before reading `d[wins]`, in case every defender is already beaten.)

Notice that this walks the **raiders** in order and lets the defenders' pointer follow, while the slow version walked the defenders. It is the same matching: each defender, weakest first, is beaten by the first unused raider who is strong enough, because every raider skipped by the pointer walk was too weak for the current defender and so for every later one.

Let's run Example 1 with the sorted lists `r = 2 3 5 6 7 9`, `d = 1 4 5 6 6 8`:

| k | r[k] | d[wins] | r[k] > d[wins]? | wins | sacrifices |
|---|---|---|---|---|---|
| 0 | 2 | 1 | yes | 1 | 0 |
| 1 | 3 | 4 | no | 1 | 1 |
| 2 | 5 | 4 | yes | 2 | 1 |
| 3 | 6 | 5 | yes | 3 | 1 |
| 4 | 7 | 6 | yes | 4 | 1 |
| 5 | 9 | 6 | yes | 5 | 1 |

5 wins, 1 sacrifice (raider 3), and defender 8 stays unbeaten. The table is the hand run from before, line by line.

Example 4, `r = 1 4 5`, `d = 2 3 6`: raider 1 vs `d[0] = 2`, no, sacrifice. Raider 4 vs 2, win. Raider 5 vs 3, win. 2 wins. The sacrifice (1) ends up against 6, which is what the rank pairing could not do.

Example 2, all 4s: raider 4 vs 4 is not a win, and the pointer never moves: 0.

**Why is it correct? The exchange argument.** Look at the weakest defender, `D`. If no raider beats `D`, no raider beats anyone, and the answer 0 is right. Otherwise let `x` be the weakest raider with `x > D`. We claim: **some optimal lineup has `x` playing `D`.** Take any optimal lineup `L`.

- If `x` already plays `D` in `L`, done.
- Otherwise `D` plays some other raider `y` in `L`, and `x` plays some defender `E`. Swap them: now `x` plays `D` and `y` plays `E`. Both teams still have every player in exactly 1 duel, and only these 2 duels changed.
    - **Case 1: `y` beat `D` in `L`.** Then `y > D`, and since `x` is the weakest raider above `D`, `y ≥ x`. After the swap, `x` vs `D` is a win (as `x > D`). And `y` vs `E` is a win whenever `x` vs `E` was one, because `y ≥ x > E`. So the 2 changed duels win at least as often as before.
    - **Case 2: `y` did not beat `D` in `L`.** Before the swap the 2 duels gave at most 1 win (only `x` vs `E` could win). After the swap, `x` vs `D` is a win on its own. So again the wins do not go down.

So the new lineup is also optimal, and it has `x` against `D`. Now remove `x` and `D` and repeat the same argument on the players left. The raiders weaker than `x` cannot beat `D`, so they cannot beat anyone left either: making them sacrifices loses nothing. That is exactly what the pointer walk does, step by step, so it builds an optimal lineup. **We never proved that the greedy is smart; we proved that any best lineup can be changed into the greedy one without losing a win.**

**The same answer from the strong end.** There is a mirror version of this greedy that starts with the strongest players. Compare our strongest raider with their strongest defender. If ours is stronger, that is a win: take it, and move both pointers down. If not, their strongest defender beats everyone we have, so give them our weakest raider as a sacrifice and move their pointer down and our weak-end pointer up. On Example 1: 9 vs 8, win. 7 vs 6, win. 6 vs 6, not a win, so raider 2 is sacrificed to that 6. 6 vs 5, win. 5 vs 4, win. 3 vs 1, win. That is 5 wins again, with a different lineup. Both versions are correct; the weak-end version in our code needs only 1 pointer per team and no sacrifice bookkeeping, so it is the shorter program.

**A picture that helps.** Put both teams on 1 number line, raiders above and defenders below. The walk moves from left to right. Each time it meets a raider who stands to the right of the first unmatched defender, it draws a line between them. Raiders that find no defender to their left become sacrifices. The lines never cross, and each line is as short as it can be: the weakest winner for the weakest defender left.

**C++.**

```cpp
sort(r.begin(), r.end());
sort(d.begin(), d.end());
int wins = 0;
for (int k = 0; k < n; k++) {
    if (wins < n && r[k] > d[wins]) wins++;
}
cout << wins << '\n';
```

Strengths are at most `10^9`, so `vector<int>` is enough, and `sort` on `int` is fast. The check `wins < n` comes first, so `d[wins]` is never read past the end.

**Java.**

```java
Arrays.sort(r);
Arrays.sort(d);
int wins = 0;
for (int k = 0; k < n; k++) {
    if (wins < n && r[k] > d[wins]) wins++;
}
System.out.println(wins);
```

`Arrays.sort` on a primitive `int[]` sorts in place without objects. In Java `&&` also stops early, so `d[wins]` is safe.

**Complexity boxes.** The matching is `O(n^3)` and the plain greedy scan is `O(n^2)`. The pointer walk is `O(n)` after sorting, so sorting dominates at `O(n log n)`. Can we skip the sort? Without it, "the weakest raider who beats this defender" needs a search every time; with a balanced tree (a `multiset`) that is `O(log n)` per defender, the same total. Sorting is simpler.

## Writing The Solution

Sanity checks before writing:

- Are both arrays sorted ascending?
- Is the comparison `>`, not `>=`?
- Does the pointer move only on a win?
- Is `wins < n` checked before `d[wins]` is read?
- Do we print `wins`, not the number of sacrifices or `n - wins`?
- Is the input read fast? The largest tests have 4 · 10^5 numbers; C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class.

**Why not "walk the defenders" instead?** You can: for each defender, weakest first, move a raider pointer forward until it finds a raider stronger than the defender, and count a win if it found one. It is the same matching. The version in our code walks the raiders because then every raider is looked at exactly once, the loop has a fixed length `n`, and the sacrifices are easy to see.

**A tiny stress test.** Generate random teams with `n` from 1 to 6 and strengths from 1 to 4 (lots of ties), compare with the matching brute force, and stop at the first difference. The 3 wrong solutions fail within a handful of tries, the `>=` one on the very first input that has a tie in the right place.

**What the wrong solutions print on the samples.** Pairing by rank prints 3 on Sample 1 (`5 vs 5` and `6 vs 6` are ties, `3 vs 4` loses). Strongest-on-weakest prints 3 on Sample 1 too: 9 takes 1, 7 takes 4, 6 takes 5, and then 5 cannot beat 6 and the walk stops. The `>=` version prints 3 on Sample 2, where the answer is 0. All 3 are caught by the visible samples, which is a good reason to run the samples before anything else.

[[code-tabs]]

The C++, Java and Python versions are the same loop; the Python reference also counts the sacrifices in `rest`, which the dry run below shows. The C version sorts with `qsort` and a comparator that returns `(p > q) - (p < q)`. The JavaScript version sorts `Int32Array`s, which sort by numeric value (a plain array's `sort()` would compare strings, putting 10 before 9).

## Testing / Reflection

Let's run the code on Sample 1. The raiders come in sorted order; each one either beats the weakest unbeaten defender or is saved as a sacrifice.

[[visual:raid-duels-dry-run]]

Raider 2 beats 1, raider 3 is the 1 sacrifice, and raiders 5, 6, 7 and 9 beat 4, 5, 6 and 6. The pointer ends at 5, and 5 is printed.

**Time complexity:** `O(n log n)` for the 2 sorts, then `O(n)` for the walk. For 2 · 10^5 players that is a few million steps, against up to about 2 · 10^10 for the plain scan.

**Space complexity:** `O(n)` for the 2 arrays; the walk itself needs 2 counters.

Interesting observations:

- **Spend the least strength that still wins.** It is the same instinct as in activity selection (take the show that ends first, leaving the most room): leave the most resources for later.
- **Losers have a job too.** A sacrifice absorbs a defender we could never beat, so no useful raider has to.
- **Sorting turns a matching problem into a merge.** The general tool, maximum matching, is far heavier; the special structure "raider beats every defender below a threshold" lets 2 sorted lists and 1 pointer do it.
- **Strict versus non-strict changes the answer, not the method.** The same walk with `>=` solves the version where ties count.
- **The exchange argument works 1 defender at a time.** Fix the weakest defender's opponent, remove both, repeat: that is how most sort-and-match greedies are proved.

How we tested it:

- The maximum-matching brute force checked every small test.
- All ties (`4 4 4` against `4 4 4`, and large shuffled copies) catch `>=`.
- 1 very strong defender among many beatable ones catches pairing by rank; so do the "shift" tests, where each defender is 1 stronger than one of our raiders.
- Weak "bait" defenders mixed with defenders just below our strong raiders catch strongest-on-weakest.
- Teams where we win everything, or nothing, check the answers `n` and 0.
- 2 · 10^5 players catch the `O(n^2)` scan.

Common mistakes:

- Pairing the sorted lists rank by rank.
- Using the strongest raider on the weakest defender.
- Writing `>=` for "stronger".
- Forgetting `wins < n`, and reading past the end of `d` when every defender is beaten.
- Sorting only 1 of the 2 teams.
- Sorting the defenders in descending order by a reversed comparator, so the pointer starts at their strongest defender and almost every raider becomes a sacrifice.
- Moving the pointer on a loss as well, which skips a defender who could still be beaten by a later, stronger raider.

Related problems in this chapter: `two-centre-exam-allotment` (sort by a key, then a greedy split proved by a swap), `cheapest-pairing-of-rates` (another way to pair 2 sorted lists, there 1 ascending and 1 descending) and `token-power-game` (2 pointers that spend cheap items first and strong items only when needed).

Interview follow-ups:

- **What if a tie counts as half a win, and we want the most points?** Then the plain greedy is not enough: sometimes a tie is worth more than a sacrifice. Compare strongest against strongest: win if you can; otherwise compare weakest against weakest; otherwise sacrifice the weakest raider against the strongest defender. That 4-pointer greedy needs its own exchange proof.
- **Can you print the lineup?** Sort indexes instead of values, record each win's pair, then pair the sacrifices with the unbeaten defenders in any order.
- **What if their lineup is not fixed, and they also choose to hurt us?** Then it becomes a game, and the answer depends on who moves first; it is no longer a single sort.
- **What if each raider can play up to 2 duels?** Copy each raider twice and run the same walk; the proof still holds because the copies are just more raiders.
- **What if we must also keep the total margin small?** Then we would care about more than the count, and a cost-based matching would be needed.

**Revision card:** sort both; walk ours weakest first with pointer `w` on theirs; `r[k] > d[w]` → win, `w++`; else `r[k]` is a sacrifice; print `w`; `O(n log n)`; proof: the weakest raider who beats the weakest defender can take that duel in some best lineup.

**When you match 2 sorted lists for wins, give each target the weakest resource that still beats it, and let the hopeless ones absorb the targets you could never beat.**
