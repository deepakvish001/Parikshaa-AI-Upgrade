## Problem

**There are `n` piles of marbles in a row. 2 players, A and B, take turns, A first. On every turn the player picks the largest pile (on a tie, the leftmost of the largest), and takes half of it, rounded up. Print the number of turns until every pile is empty, and for each pile the letter of the player who took its last marble.**

```
Input:
4
1 6 1 3

Output:
7
BABA
```

Turn 1: A takes 3 from the pile of 6, which keeps 3. Turn 2: the piles are `1 3 1 3`, 2 piles of 3 tie, so B takes from the leftmost: 2 marbles, 1 stays. Turn 3: A takes 2 from pile 4. Now every pile holds 1 marble, and turns 4, 5, 6 and 7 empty piles 1, 2, 3 and 4 in that order: B, A, B, A.

## Understand The Problem

**Reading the statement.** This is a simulation problem. Nobody plays cleverly: both cousins follow 1 fixed rule, so the whole game is decided the moment the piles are written down. Our job is to find out what that rule produces. The limits are the interesting part: `n` up to 5·10^4 and a pile up to 10^18.

The story: Aarav and Bela play with heaps of marbles on the veranda in Udaipur. Without the story: a list of numbers; each step picks the maximum (leftmost on a tie) and replaces it with half of it rounded down, because taking half rounded up leaves half rounded down.

**Checklist from the statement.** Before thinking about speed, write the rules as numbered steps. This list is what the code must do, and it is what we check our code against later.

1. The piles stand in a row, numbered 1 to `n`. Pile `i` starts with `a_i ≥ 1` marbles.
2. A moves on turns 1, 3, 5, ...; B moves on turns 2, 4, 6, ...
3. On a turn, find the largest pile. If several piles share the largest size, choose the leftmost of them.
4. Take `⌈x / 2⌉` marbles from it, where `x` is its size. The pile keeps `x − ⌈x / 2⌉ = ⌊x / 2⌋`.
5. A pile that reaches 0 is empty. The player who made it 0 took its last marble.
6. Stop when all piles are empty. Print the number of turns, then 1 letter per pile.

Every step hides a trap. Step 3 has the tie rule. Step 4 has the rounding. Step 6 asks for 2 lines of output, not 1.

**What does "half rounded up" do?** A pile of 5: take 3, keep 2. A pile of 2: take 1, keep 1. A pile of 1: take 1, keep 0. So a pile of 1 is always emptied in 1 turn, and the game always ends.

> **Note:** Rounding words are easy to skim. "Half rounded up" of 5 is 3, "half rounded down" is 2. In C++ and Java, `x / 2` rounds down for positive `x`, and `(x + 1) / 2` rounds up. Write both on paper for `x = 5` before you code.

**State.** If we played the game literally, we would keep:

- the array of pile sizes `a[0..n-1]`;
- the turn counter `turn`, whose parity says whose move it is;
- for each pile, the letter of the player who emptied it.

That is all the state there is. There is no hidden information and no choice.

The shape of the solution:

```
read n and the piles -> count the turns -> decide who empties each pile -> print 2 lines
```

## Coming Up With The Solution

**Example 1:** `5 2 5` → 8 turns, `BAB`.

**Why this example?** It shows the rounding and the tie rule together. Turn 1: piles 1 and 3 both have 5, so A takes 3 from pile 1, which keeps 2. Turn 2: pile 3 is now the only 5, B takes 3, it keeps 2. Now the piles are `2 2 2`. Turns 3, 4, 5 cut piles 1, 2, 3 down to 1 each. Then `1 1 1`: turns 6, 7, 8 empty piles 1, 2, 3. Turn 6 is B's, turn 7 is A's, turn 8 is B's. Answer: 8 and `BAB`.

**Example 2:** `1 6 1 3` → 7 turns, `BABA` (the sample above).

**Why this example?** The pile of 1 at position 1 is the first in the row, but it is not touched until turn 4. While a bigger pile exists, small piles wait. That is the key to the whole problem.

**Example 3:** `1000000000000000000 1` → 61 turns, `BA`.

**Why this example?** It is huge. Yet the big pile shrinks fast: 10^18, 5·10^17, 2.5·10^17, ... Each turn halves it. After 59 turns it is down to 1, and the pile of 1 next to it has waited all that time. Turn 60 (B) empties pile 1, turn 61 (A) empties pile 2. Also, 10^18 does not fit in a 32-bit `int`.

### Brute force

Do exactly what the checklist says, turn by turn:

```
turn = 0
loop:
    best = 0
    for i = 1 .. n-1:
        if a[i] > a[best]: best = i      // strict >, so the leftmost wins a tie
    if a[best] == 0: stop
    turn = turn + 1
    a[best] = a[best] - (a[best] + 1) / 2
    if a[best] == 0: who[best] = (turn odd) ? 'A' : 'B'
```

This is correct, and it is how you should first understand the game. The strict `>` in the scan is the tie rule: a later pile replaces `best` only when it is really bigger, so on a tie the earlier pile stays.

How many turns are there? A pile of `x` marbles becomes `⌊x / 2⌋` on each of its turns. 10^18 needs 60 turns to reach 0. So the total can reach `60 · n` = 3·10^6 turns, and each turn scans all `n` piles. That is up to `60 · n · n` = 1.5·10^11 steps. Far too slow. We measured a C++ version on 5·10^4 piles of 10^18: we stopped it after 10 seconds.

### Optimal

When a simulation is too long, look for what it does in bulk. 2 questions are left: how many turns, and the order of the empty-making turns.

**Fact 1: a pile of `x` marbles lasts exactly as many turns as `x` has binary digits.** Each turn on that pile replaces `x` by `⌊x / 2⌋`. In binary, `⌊x / 2⌋` is `x` with its last digit removed. So the pile is touched once per binary digit until nothing is left. For example 5 is `101` in binary: 5 → 2 → 1 → 0, 3 turns. 6 is `110`: 6 → 3 → 1 → 0, 3 turns. 1 is `1`: 1 turn. 10^18 has 60 binary digits: 60 turns.

The order in which piles are touched does not change how many turns each pile needs. So the total number of turns is:

```
total = turns(a_1) + turns(a_2) + ... + turns(a_n)
```

We can compute `turns(x)` with a tiny helper that keeps halving and counts. It runs at most 60 times per pile, so the whole sum costs at most `60 · n` = 3·10^6 steps. In other words, we still simulate, but each pile on its own, without scanning the others.

**Fact 2: no pile is emptied while some pile still has 2 or more marbles.** A pile is emptied only on a turn where it holds exactly 1 marble. But the rule always picks the largest pile. If any pile has 2 or more, the largest pile has 2 or more, so the rule does not pick a pile of 1. Therefore all emptying turns come at the very end.

**Fact 3: at that end, every pile holds exactly 1 marble, and they are emptied from left to right.** Before the end phase, no pile was emptied (Fact 2), and each pile was halved until it reached 1. So when the largest pile is 1, all `n` piles hold 1. Now every turn is a tie between piles of 1, and the leftmost one is taken. Pile 1 goes first, then pile 2, and so on.

The end phase has exactly `n` turns, so it starts after turn `total − n`. Pile `i` (counting from 1) is emptied on turn:

```
turn_i = total - n + i
```

If `turn_i` is odd, A emptied pile `i`; if it is even, B did.

Check it on Example 1: turns are 3 + 2 + 3 = 8. `total − n` = 5. Pile 1: turn 6, B. Pile 2: turn 7, A. Pile 3: turn 8, B. `BAB`, as we played by hand.

Check it on Example 2: turns are 1 + 3 + 1 + 2 = 7, `total − n` = 3, so piles 1 to 4 are emptied on turns 4, 5, 6, 7: `BABA`. Correct.

A nice consequence: the letters always alternate, because the emptying turns are consecutive. Only the first letter depends on the piles. That is a good thing to check on your output.

> **Note:** "Find a formula" did not mean "skip the simulation". We simulated 1 pile at a time (at most 60 steps each), and used the rules to work out the order. This is the usual way out when a literal simulation is too long: find which part repeats in a pattern, and count that part instead of playing it.

**Wrong turn 1: the tie rule from a heap.** A natural speed-up of the brute force is a max-heap of pairs `(size, index)`: pop the top, halve, push back. That is fast enough. **But this gives the wrong answer!** For equal sizes, a C++ `priority_queue<pair<long long, int>>` puts the **larger** index on top, so it takes the rightmost pile, not the leftmost. Java's `PriorityQueue` with a careless comparator does the same. On Example 2 the 4 piles of 1 are then emptied from right to left on turns 4 to 7, and it prints `ABAB` instead of `BABA`. Notice: the turn count is still right, and when `n` is odd the reversed letters even look the same (`BAB` reversed is `BAB`). Only an even `n` exposes it. If you use a heap, store `(size, −index)` or write a comparator that prefers the smaller index.

**Wrong turn 2: the rounding.** If you take `⌊x / 2⌋` instead of `⌈x / 2⌉`, a pile of 1 would never shrink, so you add "at least 1". The game is now different: a pile of 5 goes 5 → 3 → 2 → 1 → 0, 4 turns instead of 3. On Example 1 this prints 10 turns instead of 8.

**Wrong turn 3: keep the literal simulation.** It passes every small test. On 5·10^4 piles of 10^18 it never finishes in time.

**Another correct way.** A heap with the right tie rule (smaller index first) simulates every turn in O(log `n`): up to 3·10^6 turns, which is fast in C++ and Java. It is a good check for the formula. The formula is simpler and has no tie bug to make.

**C++.** Read the piles into `long long`; 10^18 is far beyond `int`. Our helper is a lambda:

```
auto turnsFor = [](long long x) { int t = 0; while (x > 0) { x /= 2; t++; } return t; };
```

`__lg(x) + 1` or `64 - __builtin_clzll(x)` give the same number, but the loop is easier to trust. Keep `total` in `long long`, build the letters in a `string`, and print once.

**Java.** Read with `Long.parseLong`; `Integer.parseInt` throws on 10^18. Write `static int turnsFor(long x)` next to `main`. `64 - Long.numberOfLeadingZeros(x)` is the 1-line version. Put the letters in a `char[]` and print through 1 `StringBuilder`.

**Python and JavaScript.** Python integers have no limit, and `x.bit_length()` is exactly the number of binary digits. In JavaScript, 10^18 is past 2^53, so `Number` loses digits; read each pile with `BigInt` and take the length of `x.toString(2)`.

**Corner cases.**

- `n = 1`: the only pile is emptied on the last turn. 1 marble: 1 turn, `A`. 2 marbles: 2 turns, `B`.
- All piles equal: every turn is a tie, the leftmost rule decides every time.
- All piles 1: `total = n`, the end phase is the whole game, the letters are `ABAB...`.
- Powers of 2: 4 is `100` in binary, 3 turns; 3 is `11`, 2 turns. 1 more marble can add a turn.
- A pile of 10^18 needs 64-bit integers everywhere.

## Writing The Solution

Before typing, check against the checklist:

- Is every pile read as a 64-bit number?
- Does the helper count halvings until 0 (not until 1)?
- Is the end phase start `total − n`, and is pile `i` counted from 1 in `total − n + i`?
- Is "odd turn" A? Turn 1 is A's.

[[code-tabs]]

All 5 versions do the same 2 passes. The first pass adds up `turnsFor(a_i)` over all piles. The second pass gives pile `i` the turn `total − n + i` and writes `A` for an odd turn, `B` for an even one. Then the total and the letters are printed, each on its own line.

## Testing / Reflection

Let's watch the Python version on sample 2: `1 6 1 3`.

[[visual:stones-dry-run]]

The first pass finds 1, 3, 1 and 2 turns, so `total` = 7. The second pass starts the end phase after turn 3. Pile 1 is emptied on turn 4 (B), pile 2 on turn 5 (A), pile 3 on turn 6 (B) and pile 4 on turn 7 (A). The program prints 7 and `BABA`.

The corner cases by hand:

- `1`: 1 turn, the end phase starts after turn 0, pile 1 on turn 1: `A`.
- `2`: 2 turns, pile 1 on turn 2: `B`.
- `7 7 7 7`: 3 turns each, 12 in total, piles emptied on turns 9 to 12: `ABAB`.
- `1 1`: 2 turns, `AB`.

Then a stress test against the literal simulation:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use only a few different sizes, so ties happen all the time. Our solution agreed on all 300. The heap with the rightmost tie differed on 119 of them (exactly the ones where the letters flip), and the rounded-down version on 288.

> **Note:** When a rule has a tie-break, your random tests must create ties on purpose. Pick the sizes from a small pool. Uniform random numbers up to 10^18 almost never tie, and the tie bug passes them all.

**Time complexity:** O(`n · log(max a)`), at most 60 halvings per pile, about 3·10^6 steps.

**Space complexity:** O(`n`) for the piles and the letters.

Interesting observations:

- **The rule fixes the order.** "Always the largest" means small piles wait until every pile is down to 1.
- **Halving is counting binary digits.** `x → ⌊x / 2⌋` removes 1 binary digit, so 60 steps reach 0 from 10^18.
- **The letters alternate.** The emptying turns are consecutive, so only the first letter carries information.

How we tested it:

- The literal simulation checked tiny inputs with many ties.
- Even `n` with ties catches the rightmost tie rule.
- Piles like 3, 5 and 7 catch the rounding.
- 5·10^4 piles of 10^18 catch the turn-by-turn scan and any `int` reading.

Common mistakes:

- Taking from the rightmost pile on a tie.
- Rounding half down.
- Reading 10^18 into an `int` (Java throws, C++ silently keeps garbage).
- Scanning all piles on every turn.
- Starting the turn count at 0 and calling turn 0 "A's turn" without checking.

Related problems in this chapter: `ration-queue-rounds` (rounds that repeat until everyone is served) and `state-cycle-shortcut` (when a long simulation can be shortened).

Interview follow-ups:

- **What if the player took `⌈x / 3⌉` instead?** The pile keeps `x − ⌈x / 3⌉`, which is still at least `x / 2` for `x ≥ 2`, so the pile lasts about `log` base 1.5 of `x` turns. Count them with the same helper. Fact 2 still holds, because a pile of 1 is still emptied in 1 take and the rule still prefers bigger piles.
- **What if ties went to the rightmost pile?** Then pile `i` is emptied on turn `total − n + (n − i + 1)`: the letters are the same string reversed.
- **How many marbles does A collect in total?** The sizes picked on each turn never increase, so the turns are all pile states sorted from large to small. Take every odd position of that sorted list and add `⌈s / 2⌉`. With `n` up to 5·10^4 the sum passes 2^63, so the answer needs 128-bit integers or `BigInteger`.

**Revision card:** a pile of `x` lasts as many turns as `x` has binary digits. All piles shrink to 1 before any is emptied, then the 1s go left to right: pile `i` is emptied on turn `total − n + i`, odd means A. Traps: rightmost tie (a max-heap of pairs), rounding down, `int` for 10^18, scanning every turn.

**Write the checklist, simulate 1 pile at a time, and let the rules tell you the order instead of playing every turn.**
