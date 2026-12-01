## Problem

**`2^k` wrestlers play a knockout bracket in a fixed order. In every match the stronger one wins, a tie goes to the larger number, and the winner gets tired: his strength drops by half the loser's strength, rounded down. Print the champion with his final strength, and then the winners of every round in bracket order.**

```
Input:
3
10 9 2 8 5 5 1 6

Output:
8 3
1 4 6 8
4 8
8
```

Player 1 starts as the strongest, with strength 10. He still loses in round 2 to player 4, because his first match, against player 2 with strength 9, left him with only 6. The champion is player 8, and he ends with strength 3.

## Understand The Problem

This chapter is about one skill: do exactly what the statement says. There is no clever trick hidden in this problem. The whole difficulty is to read every rule, keep the right state, and not skip a single line. So step 1 is to turn the statement into a checklist.

In our own words: at the Baisakhi mela in a village near Ludhiana, `2^k` young men sign up for panja, arm wrestling. They get the numbers 1 to `2^k` in the order they signed up. Player `i` starts with strength `s_i`. The bracket is fixed before the first match. In round 1, player 1 meets player 2, player 3 meets player 4, and so on. The winners keep their order, and in round 2 the 1st winner meets the 2nd winner, the 3rd meets the 4th, and so on. This goes on until 1 player is left.

**Checklist from the statement.** Write the rules as numbered steps. Each step will become 1 or 2 lines of code.

1. Players still in the game stand in a line, in bracket order. At the start the line is 1, 2, ..., `2^k`.
2. A round splits the line into pairs from the left: positions 1 and 2, then 3 and 4, and so on.
3. In a match, the player with the higher **current** strength wins.
4. If both have the same strength, the player with the **larger number** wins.
5. The winner's strength drops by `floor(loser's strength / 2)`. The loser leaves.
6. The winners form the new line, **in the order of their matches**.
7. After each round, print the new line. When 1 player is left, he is the champion.
8. Output order: first the champion and his final strength, then 1 line per round.

Look at rules 3 and 5 together. The word "current" matters. A winner carries his reduced strength into the next round. So the strongest player at the start does not have to win: the sample shows exactly that.

Now the limits.

- `k` is from 0 to 16, so there are from 1 to 65536 players.
- Each `s_i` is from 1 to 10^9. Strength only goes down, so it always fits in a 32-bit `int`. It also never reaches 0: a winner has at least the loser's strength, so he loses at most half of his own.
- There are `2^k - 1` matches in all. That is tiny. Any simulation that plays each match once is fast.
- `k = 0` means 1 player and 0 rounds. The output is then just 1 line.

> **Note:** In a simulation problem the limits often say "the direct way is fast enough". Here 65535 matches is nothing. The danger is not speed; it is a skipped rule.

The shape of the solution, before we know the details:

```
read k and the strengths -> line = 1 .. 2^k -> while the line has 2 or more players: play a round -> print
```

## Coming Up With The Solution

Let's work the sample by hand, keeping the checklist next to us. Then we look at 2 more small cases and decide what state to store.

**Example 1:** `10 9 2 8 5 5 1 6` → champion 8 with strength 3.

**Why this example?** It uses every rule. There is a tie, the tired rule changes a result, and the strongest player at the start does not win.

Round 1, pairs in order:

```
1 (10) vs 2 (9):  1 wins, 10 - 9/2 = 10 - 4 = 6
3 (2)  vs 4 (8):  4 wins,  8 - 2/2 =  8 - 1 = 7
5 (5)  vs 6 (5):  tie, the larger number 6 wins, 5 - 5/2 = 5 - 2 = 3
7 (1)  vs 8 (6):  8 wins,  6 - 1/2 =  6 - 0 = 6
line: 1 4 6 8
```

Round 2, the winners paired in order: 1 with 4, then 6 with 8.

```
1 (6) vs 4 (7):  4 wins, 7 - 6/2 = 7 - 3 = 4
6 (3) vs 8 (6):  8 wins, 6 - 3/2 = 6 - 1 = 5
line: 4 8
```

Round 3: 4 (4) against 8 (5). Player 8 wins and ends with `5 - 4/2 = 3`. So the output is `8 3`, then the 3 lines `1 4 6 8`, `4 8` and `8`.

**Example 2:** `k = 0`, strength 7 → `1 7`.

**Why this example?** It is the smallest input. There are no matches and no rounds. The loop "while the line has 2 or more players" must not run at all, and the output is just the champion line. A program that always prints `k` round lines, or that starts by playing a match, breaks here.

**Example 3:** `k = 1`, strengths `4 4` → `2 2` and then `2`.

**Why this example?** It is 1 match, and it is a tie. Rule 4 says the larger number wins, so player 2 wins and drops to `4 - 4/2 = 2`. A program that keeps the first player on a tie prints `1 2`. This tiny case is the whole tie rule in 1 line.

**State.** What do we need to remember between matches?

- `s[p]`: the current strength of player `p`. It changes after each win, so it must be stored per player, not read again from the input.
- `alive`: the players still in, in bracket order.
- `rounds`: the text of each round's line, because the champion line is printed first but we only know it at the end.

That is all. We do not need to remember who beat whom.

### Brute force

The most literal reading keeps all `2^k` players in 1 array with a flag "still in". For each round, walk the array from the left. Take the first 2 players who are still in, play their match, mark the loser as out. Then take the next 2, and so on, until the end of the array. Repeat until only 1 player is still in.

```
out_flag[1..n] = false
while more than 1 player is in:
    walk i from 1 to n, collecting players who are still in, 2 at a time
    for each pair (a, b): play the match, mark the loser out
    print the players still in, in order
```

This is correct. Because we always walk from the left, the pairs are exactly the bracket pairs: the 1st and 2nd players still in, then the 3rd and 4th. It costs `n` steps per round and there are `k` rounds, so about `n · k = 65536 · 16`, roughly 10^6 steps. That is fast enough.

But it has a cost in clarity. Every round walks past the players who are already out. And the code that "collects 2 at a time" is easy to get wrong.

### Optimal

Keep only the players still in. Each round builds a new list `nxt` of winners, in the order of the matches, and then `alive = nxt`. The pairs of a round are simply `alive[0]` with `alive[1]`, `alive[2]` with `alive[3]`, and so on.

```
alive = [1, 2, ..., n]
while len(alive) > 1:
    nxt = []
    for i = 0, 2, 4, ...:
        a, b = alive[i], alive[i + 1]
        w = a if beats(a, b) else b;  l = the other one
        s[w] -= s[l] // 2
        nxt.append(w)
    alive = nxt
    remember alive as this round's line
print alive[0] and s[alive[0]], then every round's line
```

The work is `n/2 + n/4 + ... + 1 = n - 1` matches, so O(n) in all. More important than speed: each line of this code is 1 line of the checklist. Rule 2 is `alive[i], alive[i + 1]`. Rules 3 and 4 are the helper `beats`. Rule 5 is `s[w] -= s[l] // 2`. Rule 6 is `nxt.append(w)` inside the loop, so the order is the match order.

Write the match rule as a small helper with a clear name:

```
beats(a, b) = s[a] > s[b]  or  (s[a] == s[b] and a > b)
```

It answers 1 question: "does `a` beat `b` right now?" When you read `if beats(a, b)`, you see the rule, not the arithmetic. If the tie rule ever changes, only this 1 line changes.

**Wrong turn 1: keep the first player on a tie.** It feels natural to write `if s[a] >= s[b]: winner = a`. **But this gives the wrong answer!** In Example 1, players 5 and 6 tie with strength 5. With `>=` player 5 wins, and the first round line becomes `1 4 5 8` instead of `1 4 6 8`. Example 3 shows it even faster: `1 2` instead of `2 2`. The statement chose the larger number on purpose, so that the "natural" code is wrong. Read rule 4 again before you type the comparison.

**Wrong turn 2: pair the winners first against last.** Many real tournaments use a seeded draw, where the 1st plays the last. Someone who knows that may write round 2 as `alive[i]` against `alive[m - 1 - i]`. In Example 1, round 2 would then be 1 against 8 and 4 against 6. Player 1 (strength 6) ties with player 8 (strength 6), player 8 wins and drops to 3, player 4 beats player 6 and drops to 6, and the final is 8 (3) against 4 (6). Player 4 wins and the program prints `4 5`. The statement says the winners keep their order and are paired 1st with 2nd. Round 1 is the same either way, so this bug passes every test with `k = 1`. Only `k ≥ 3` shows it; with 4 players the 2 pairings are the same.

**Wrong turn 3: forget the tiredness.** If you skip rule 5, a winner keeps his first strength. Then the strongest player at the start always wins every match, and the problem looks like "find the maximum". In Example 1 that prints `1 10`: player 1 never gets tired, so he wins everything. The real answer is `8 3`. A skipped rule does not crash; it gives a clean, confident, wrong answer.

**Wrong turn 4: read the strength from the input again.** Some programs keep the input array `s_in` and a second array for current strengths, and then compare `s_in[a]` with `s_in[b]` by mistake. That is the same bug as wrong turn 3 in a different form. Keep 1 array, and change it.

> **Note:** For each rule of the checklist, ask "which line of my code does this?" If a rule has no line, it is missing. If a line belongs to no rule, ask why it is there.

**C++.** `vector<int> alive`, a new `vector<int> nxt` per round, and `long long` or `int` for strengths (both are safe here; strengths only go down). The helper is a lambda that captures the strength array: `auto beats = [&](int a, int b) { return s[a] > s[b] || (s[a] == s[b] && a > b); };`. Integer division `s[l] / 2` already rounds down, because strengths are positive.

**Java.** A static `long[] s` and a static helper `static boolean beats(int a, int b)`. Build each round's line with a `StringBuilder` and print everything once at the end. With 65536 numbers on 1 line, read with a fast reader, not `Scanner`.

**Python and JavaScript.** `//` in Python and `Math.floor(x / 2)` in JavaScript. All values stay below 10^9, so JavaScript numbers are exact.

## Writing The Solution

Before typing, check the plan against the checklist once more:

- Does the loop stop when 1 player is left, and not run at all for `k = 0`?
- Are the pairs `alive[i]` and `alive[i + 1]` for `i = 0, 2, 4, ...`?
- Does the tie go to the larger number?
- Is the winner's strength reduced **after** the match is decided, using the loser's strength?
- Is the champion line printed **first**, before the round lines?

The last point is easy to miss. We learn the champion only at the end, but he is printed first. So we collect the round lines in a list (or a string builder) and print the champion line before them.

[[code-tabs]]

All 3 versions follow the same plan. The C++ code keeps `alive` as a `vector<int>` and builds a new one per round. The Java code uses `int[]` arrays of half the size each round, and a static helper `beats`. The Python code builds the list `nxt` with `append`. In all 3, the line with the match rule reads like rule 3 and rule 4 together, and the line with `-=` is rule 5.

## Testing / Reflection

Let's watch the code play the first sample.

[[visual:bracket-dry-run]]

In round 1, player 1 beats player 2 and drops to 6. Player 4 beats player 3 and drops to 7. Players 5 and 6 tie, and player 6 wins because his number is larger. Player 8 beats player 7 and keeps 6. The line is `1 4 6 8`. In round 2, player 4 beats the tired player 1, and player 8 beats player 6. In round 3, player 8 beats player 4 and ends with strength 3.

**Corner cases**, each with what the code does:

- `k = 0`: 1 player. The `while` loop never runs. The output is `1 s_1`.
- `k = 1`: 1 match. The output has 2 lines.
- All strengths equal: every match is a tie. In round 1 every even number wins. Then the strengths are no longer equal, so later rounds depend on the tired rule.
- Strength 1 against strength 1: the loser's half is `1 / 2 = 0`, so the winner keeps 1. Strength never reaches 0.
- Strengths rising with the number: the later player wins round 1 every time.
- A player who is strongest by only a little: he wins his first match and is then too tired to win the next.

Then the stress test. The brute force here is a different route: a recursive function says "the champion of a block is the winner of the match between the champions of its 2 halves". It plays the same matches, but it is written in a completely different way, so the 2 programs are unlikely to share a bug.

```
for i in $(seq 1 300); do
  echo "$i 3 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The `small` mode gives strengths from 1 to 6, so ties come up in almost every round. Our reference agreed on all 300. The version with `>=` failed on the first seed. The version with first-against-last pairing failed only when we raised `k` from 2 to 3: with 4 players the 2 pairings are the same. That is a good lesson about test size: some bugs need a slightly bigger case to show.

> **Note:** When a bug can only appear from round 2 or 3 on, a test with `k = 1` or `k = 2` will never catch it. Pick the smallest size where every rule can act, here `k = 3`.

**Time complexity:** O(n), with `n = 2^k`. There are `n - 1` matches, and each round line is printed once, so the output has `n - 1` numbers too.

**Space complexity:** O(n) for the strengths, the current line and the saved round lines.

Interesting observations:

- **The strongest is not always the champion.** The tired rule makes the order of matches matter. That is why we must simulate, not just find the maximum.
- **Strength never reaches 0 and never grows.** A winner has at least the loser's strength, so he loses at most half of his own. Values stay between 1 and 10^9.
- **Building a new list per round is cleaner than deleting.** Removing losers from the middle of 1 array costs time and invites off-by-one bugs. A fresh list of winners is short and already in the right order.

How we tested it:

- The samples cover a tie, a tired favourite and `k = 0`.
- Tests with strengths 1 to 6 make ties common and catch a wrong tie rule.
- Tests with `k ≥ 3` catch a wrong pairing from round 2 on.
- Tests where 1 player is strongest by a little catch a missing tired rule.
- Tests with `k = 16` check the largest input and output.

Common mistakes:

- `>=` instead of the stated tie rule.
- Pairing winners first against last, or in any order other than the match order.
- Forgetting to reduce the winner's strength, or reducing it by the wrong amount.
- Printing the round lines before the champion line.
- Playing a match when `k = 0`.

Related problems in this chapter: `ration-queue-rounds` (a line that changes every round) and `card-deal-rounds` (rounds over a list, with a fixed order).

Interview follow-ups:

- **What if the number of players is not a power of 2?** Then the statement needs a bye rule, for example "the last player of an odd line goes through without a match". Add that rule to the checklist and to the loop: if the line has odd length, append its last player to `nxt` unchanged.
- **What if we only need the champion, and `n` is huge?** We still have to play every match, because each one changes a strength. But we can do it in place, writing the winner of pair `i` into slot `i / 2`, so no second list is needed. The C reference does exactly that.
- **What if the tired rule is "drop by the loser's full strength"?** Then a tie leaves the winner with 0. The statement would have to say what strength 0 means, which is a good reason why this mela chose half.

**Revision card:** keep the players still in as a list in bracket order, play `alive[i]` against `alive[i + 1]`, use a `beats` helper for the strength and tie rule, reduce the winner by half the loser's strength, and print the champion line before the round lines.

**Turn every rule into a numbered checklist line, then make sure each line of the checklist has exactly 1 line of code.**
