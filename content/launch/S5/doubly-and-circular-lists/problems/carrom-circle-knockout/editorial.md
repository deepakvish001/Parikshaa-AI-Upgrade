## Problem

**`n` players sit in a circle with scores. In each round (played only while at least 3 players are left), every player strictly lower than both current neighbours leaves, all at the same time; the game stops when a round removes nobody. For each player, print the round in which they left, or 0.**

```text
Input                  Output
1                      4 1 3 1 2 0 1 2 0
9
6 2 5 3 4 8 1 7 9
```

Round 1 removes players 2, 4 and 7 (scores 2, 3 and 1). Round 2 removes players 5 and 8. Round 3 removes player 3, round 4 removes player 1, and players 6 and 9 are left: two players play no round.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide the answer: "do the players of one round leave together or one by one?", "what about equal scores?" and "when does the game stop?"

Let's break the statement into its **key parts**:

- The players form a **circle**: player `n` and player `1` are neighbours.
- A player's **neighbours** are the nearest players **still in the circle** on each side. They change as players leave.
- In a round, a player leaves if their score is **strictly lower than both** neighbours.
- All leavers of a round are decided **first**, using the neighbours at the **start** of the round, and then they all leave.
- A round needs **at least 3** players. The game stops when a round removes nobody.
- We print, for every player, the **round number** they left in, or `0`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> knockoutRounds(int n, const vector<int>& score) {
    // the circle: nxt[p], prv[p]
    // repeat rounds: find this round's leavers, remove them together
    // return the round each player left in (0 = never)
}
```

We don't know every line yet. But we know the circle changes by removals only, so a circular doubly linked list fits.

### Questions about the input

- Can `n` be 1 or 2? **Yes.** Then no round is ever played, and every answer is 0.
- Can scores be equal? **Yes**, and an equal neighbour protects a player.
- How many players? **Up to 10^5** in total over all circles.
- How many circles? **Up to 10^4**, each handled on its own.
- Are the scores given in seat order? **Yes**: the `i`-th number is player `i`'s score.

### Questions about a round

- Can two neighbours both leave in the same round? **No.** If `p` is lower than `q` and `q` is lower than `p`, that is impossible. This one fact makes removal simple, and it is worth saying out loud in an interview.
- After a removal, can the remaining count drop below 2? **No.** Leavers are never next to each other, so at most half of the players leave.
- With exactly 2 players, is there a round? **No.** The statement says at least 3.

### Questions about the output

- One line per circle? **Yes**, with `n` numbers.
- Can the round numbers be large? **Yes**, up to about `n`, when one player leaves per round.

> **Note:** "Strictly lower than both" and "at the same time" are the two words that most wrong solutions break. Equal scores stay, and a player who gets a new, smaller neighbour in the middle of a round is not affected until the next round.

Think of how a real knockout table works: after each round, the organiser only looks again at the players whose opponents changed. Nobody re-checks the whole board after every round. That everyday habit is exactly the trick that makes this problem fast.

Let's say the task once more in our own words: **"repeatedly remove all the strict local minimums of a circle at once, and record when each one went."**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
scores: 3 1 2 5        (circle)
round 1: player 2 (1 < 3 and 1 < 2) leaves          -> 3 2 5
round 2: player 3 (2 < 3 and 2 < 5) leaves          -> 3 5
two players left: stop.          answer: 0 1 2 0
```

**Why this example?** It shows "at the same time". When player 2 leaves, player 3 (score 2) gets the new neighbour 3 on the left. But in round 1, player 3 was judged with its old left neighbour, score 1, and 2 is not lower than 1. So player 3 leaves in round **2**, not round 1.

```text
scores: 4 4 4
round 1: nobody is strictly lower than both neighbours   -> stop
answer: 0 0 0
```

**Why this example?** Equal scores protect each other. With `<=` everybody would "lose" here. It also shows the second way the game stops: three players are left, but nobody can leave, so there is no point in playing on.

```text
scores: 5 1 4
round 1: player 2 leaves          -> 5 4
two players left: stop            answer: 0 1 0
```

**Why this example?** After round 1 only two players are left. Player 3 (score 4) has player 1 (score 5) as its neighbour on **both** sides and is lower than it, but there is no round 2. A solution that forgets the "at least 3" rule removes player 3 too.

We will use the first sample for the hand run: it has three leavers in round 1, a seam between seat 9 and seat 1, and four rounds in all.

Some observations:

- Removing players never changes the order of the others; it only closes gaps. A **circular doubly linked list** does this in O(1) per removal.
- When a player leaves, **only its two neighbours** get a new neighbour. Every other player has exactly the same two neighbours as before.
- A player's answer for "do I leave this round?" depends only on its own score and its two neighbours' scores. So a player whose neighbours did not change gives the **same** answer as last time.
- Each round must remove at least one player, or the game stops. So there are at most `n` rounds, and there can really be about `n`.

### Building the circle

Player `p` has `p + 1` on its right and `p - 1` on its left, except where the numbering wraps: player `n` has player 1 on its right, and player 1 has player `n` on its left. Two formulas cover everything:

```python
nxt[p] = p % n + 1
prv[p] = (p - 2) % n + 1
```

In C, C++, Java and JavaScript, `%` of a negative number stays negative, so those versions write `(p - 2 + n) % n + 1`. For `n = 1` and `n = 2` the arrays are built too, but the loop `while alive >= 3` never starts, so every answer stays 0.

### Brute force

The most direct idea simulates the rule word for word: keep the players still in the circle in an array, in seat order. Each round, check every one of them against its neighbours in the array, then rebuild the array without the losers.

```python
while len(alive) >= 3:
    k = len(alive)
    losers = [alive[i] for i in range(k)
              if s[alive[i]] < s[alive[i - 1]] and s[alive[i]] < s[alive[(i + 1) % k]]]
    if not losers:
        break
    # mark the losers with this round number, then rebuild alive without them
```

It is correct, and it gets "at the same time" right for free, because it decides all losers before changing anything. The trouble is the number of rounds. Take the circle `n, 1, 2, 3, ..., n - 1`: in each round only the current smallest player leaves (it sits between the big player and the next number), so there are `n - 2` rounds, and each one checks every player. That is about `n² / 2 = 5 · 10^9` checks for `n = 10^5`.

### Optimal

The fix comes from the observation about neighbours. In round 1 every player is checked. After that, a player can only change its answer if one of its neighbours changed, and that happens only next to a player who just left. So:

- Keep a **candidate list**. Round 1's candidates are all players.
- In each round, check only the candidates, skipping players who already left and players already checked in this round (a player can be a candidate twice, from both sides).
- Collect this round's losers **first**. Then remove them all.
- The next round's candidates are the **old neighbours** of this round's losers.
- Stop when fewer than 3 players are left, or when a round has no losers.

Why is it safe to remove the losers one by one, after deciding them all? Because two losers are never neighbours. When we unlink loser `p`, its `prv[p]` and `nxt[p]` are players who stay, so unlinking `p` changes only their arrows, never the arrows of another loser. The unlinks do not interfere with each other.

> **Note:** The neighbours we add as candidates are read from `prv[p]` and `nxt[p]` of the loser **at the moment we unlink it**. Since its neighbours are not losers, those are exactly the players whose neighbour just changed.

Here is the heart of the round in Python:

```python
losers = []
for p in cand:
    if gone[p] or seen[p] == rnd:
        continue
    seen[p] = rnd
    if score[p] < score[prv[p]] and score[p] < score[nxt[p]]:
        losers.append(p)
cand = []
for p in losers:
    gone[p] = rnd
    left, right = prv[p], nxt[p]
    nxt[left] = right
    prv[right] = left
    alive -= 1
    cand.append(left)
    cand.append(right)
```

The candidate list is a plain list, and it may hold the same player twice, or a player who already left in an earlier round. Both cases are cheap to skip, so there is no need for a set or for removing duplicates up front. Keeping it simple also keeps it fast: appending to a list is O(1), and the total length of all candidate lists is at most `2n`.

The `seen[p] == rnd` mark stops a player from being checked twice in one round. Without it, a player who is a candidate from both sides and loses would be added to the losers twice and unlinked twice, and the second unlink would break the circle.

Let's run the first sample by hand. Seats `1` to `9`, scores `6 2 5 3 4 8 1 7 9`.

```text
round 1, candidates: 1..9
  player 2 (2): neighbours 6 and 5  -> leaves
  player 4 (3): neighbours 5 and 4  -> leaves
  player 7 (1): neighbours 8 and 7  -> leaves
  circle now: 1(6) 3(5) 5(4) 6(8) 8(7) 9(9)
round 2, candidates: 1, 3, 3, 5, 6, 8
  player 1 (6): neighbours 9 and 5  -> stays
  player 3 (5): neighbours 6 and 4  -> stays
  player 5 (4): neighbours 5 and 8  -> leaves
  player 6 (8): neighbours 4 and 7  -> stays
  player 8 (7): neighbours 8 and 9  -> leaves
  circle now: 1(6) 3(5) 6(8) 9(9)
round 3, candidates: 3, 6, 6, 9
  player 3 (5): neighbours 6 and 8  -> leaves
  player 6 (8), player 9 (9)        -> stay
  circle now: 1(6) 6(8) 9(9)
round 4, candidates: 1, 6
  player 1 (6): neighbours 9 and 8  -> leaves
  circle now: 6(8) 9(9), only 2 players: stop
```

Look at round 2: player 3 is a candidate twice (it was next to both player 2 and player 4), and the `seen` mark checks it once. Look at round 4: player 1's left neighbour is player 9, across the seam of the circle. The answers are `4 1 3 1 2 0 1 2 0`, the same as expected.

Now the second sample, four small circles:

```text
5 3          two players: no round                      -> 0 0
4 4 4        nobody strictly lower: stop                 -> 0 0 0
3 1 2 5      round 1: player 2; round 2: player 3        -> 0 1 2 0
3 1 3 1 3    round 1: players 2 and 4; then all equal    -> 0 1 0 1 0
```

In the last circle, players 2 and 4 leave together in round 1, and the circle `3 3 3` has no strict minimum.

### The worst case, traced

Let's see the candidate idea on the circle that kills the brute force: `7 1 2 3 4 5 6`.

```text
round  candidates checked        leaver      circle after
1      1 2 3 4 5 6 7             2 (score 1)  7 2 3 4 5 6
2      1, 3                      3 (score 2)  7 3 4 5 6
3      1, 4                      4 (score 3)  7 4 5 6
4      1, 5                      5 (score 4)  7 5 6
5      1, 6                      6 (score 5)  7 6
-      only 2 players left: stop
```

The answer is `0 1 2 3 4 5 0`. Each round has exactly one leaver, so the chain of removals walks round the circle one seat at a time, and the big score 7 at seat 1 is the wall that every round's candidate leans on. The brute force checks 7, 6, 5, 4 and 3 players in these rounds; the candidate version checks 7 in round 1 and then just 2 per round. On `10^5` players that is the difference between about `5 · 10^9` checks and about `3 · 10^5`.

### Ties, traced

Equal scores are where careless comparisons fail, so let's trace the edge test `2 2 1 2 2 3`:

```text
round 1, candidates 1..6:   player 3 (score 1, neighbours 2 and 2) leaves
                            everyone else has an equal or smaller neighbour
circle now: 1(2) 2(2) 4(2) 5(2) 6(3)
round 2, candidates 2, 4:   player 2 (2): neighbours 2 and 2  -> stays
                            player 4 (2): neighbours 2 and 2  -> stays
no losers: stop             answer: 0 0 1 0 0 0
```

With `<=`, round 2 would remove players 2 and 4, and then more. The strict rule makes the run of 2s a wall that nobody leaves from.

### Why the total work is O(n)

Count the checks. Round 1 checks `n` players. Every later candidate was added by a removal, and each removal adds exactly two candidates. There are at most `n` removals in all, so at most `2n` candidates in all later rounds together. Each candidate costs O(1) to check, and each removal O(1) to unlink. So the whole game is `O(n)`, however many rounds it has.

Another way to see it is with tokens. Give every player one token at the start: that pays for its check in round 1. Whenever a player leaves, it hands one token to each of its two neighbours: that pays for their checks in the next round. Every check is paid by a token, every token comes from the start or from a removal, and there are at most `n + 2n` tokens. However the rounds go, the total cannot grow beyond that.

This is a pattern worth remembering: **when a change only affects its neighbours, recheck only the neighbours.** The number of rounds stops mattering; only the number of changes does.

### The rules that must stay true

Three facts hold at the start of every round, and checking them on small cases is a good way to debug:

1. The players with `gone[p] = 0` form one circle: following `nxt` from any of them visits all of them once and comes back, and `prv` is the exact reverse.
2. `alive` equals the number of such players.
3. Every player who could leave in this round is in the candidate list. (Others may be in it too; that is harmless.)

Fact 1 holds because each unlink joins the two neighbours of a loser, and losers are never neighbours. Fact 3 is the observation about neighbours: a player outside the list has the same neighbours as the last time it was checked, when it did not leave.

### Why not a heap of the smallest players?

A natural idea for "remove the small ones" is a priority queue: always look at the smallest remaining player. But the rule here is not "the smallest player leaves"; it is "every **local** minimum leaves, together". A player with score 50 can leave in round 1 if both neighbours have more, while a player with score 2 stays because a neighbour has 1. A heap answers the wrong question and costs `O(log n)` per step on top. The neighbour list answers exactly the question the rule asks.

### Wrong turns

A wrong turn worth seeing: "remove a loser as soon as you find it".

```python
for p in range(1, n + 1):
    if not gone[p] and s[p] < s[prv[p]] and s[p] < s[nxt[p]]:
        gone[p] = rnd
        nxt[prv[p]] = nxt[p]
        prv[nxt[p]] = prv[p]
```

This mixes two rounds into one. On `3 1 2 5`, the loop removes player 2, and then, still in round 1, checks player 3 against its **new** left neighbour (score 3) and removes it too. The answer `0 1 1 0` is wrong; the right one is `0 1 2 0`. **Lesson: when a rule says "at the same time", decide everything first, then change everything.**

A second wrong turn is `<=` instead of `<`. On `4 4 4` all three players would count as losers in round 1, while the rule keeps all three. **Lesson: "strictly lower" means `<`; read comparison words with care.**

The third forgets the "at least 3 players" rule. With two players left, each is the other's only neighbour, on both sides. The lower one is "lower than both neighbours" and would leave. On the first sample, player 6 (score 8, next to player 9 with score 9) would leave in round 5. **Lesson: the stopping rule is part of the game; check it before every round.**

The fourth is the full scan every round: correct answers, `O(n²)` time on circles like `n, 1, 2, ..., n - 1`.

A fifth mistake is subtle: treating the seats as a **line**, so that player 1 and player `n` are not neighbours. On the edge test `1 5 6 7 8`, player 1 (score 1) sits next to player 5 (score 8); in the circle it leaves in round 1, while a line version never compares it with player 5.

### How the tests catch each mistake

The anti tests are circles like `n, 1, 2, ..., n - 1` (rotated) and "valley" circles that fall and rise again; both have tens of thousands of rounds with one or two leavers each, so a full scan per round runs out of time. Small hand-made circles check "at the same time" (`3 1 2 5`), ties (`4 4 4`, and runs of equal scores), the 3-player rule (`5 1 4`), and the seam between seat `n` and seat 1. Random circles with small scores have many ties, and many small circles in one input check that each circle starts fresh.

### Checking your own solution

Write the brute force first; it is short and hard to get wrong because it decides all losers before touching anything. Then compare the fast version against it on thousands of random circles with `n` from 1 to 8 and scores from 1 to 4. Small scores matter: they create ties, which is where `<=` bugs hide. Each of the wrong turns above shows up within the first hundred random cases.

### Many circles in one input

The input holds up to `10^4` circles, with at most `10^5` players in total. Each circle is a separate game, so the function builds fresh arrays for it and returns its answers; nothing is shared between circles. Because the total size is bounded, building fresh arrays costs `O(Σ n)` overall. The one thing to avoid is allocating arrays of the **maximum** size, `10^5`, for every circle: with `10^4` tiny circles that would be `10^9` steps of clearing memory.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the circle closed: `nxt[n] = 1` and `prv[1] = n`? Yes.
- Is the comparison strict, `<`, on both sides? Yes.
- Are all losers of a round found **before** any of them is removed? Yes: two separate loops.
- Do we skip players who already left, and players already checked this round? Yes: `gone[p]` and `seen[p] == rnd`.
- Does a round start only when at least 3 players are left? Yes: `while alive >= 3`.
- Does the game stop when a round has no losers? Yes: the next candidate list is empty.

[[code-tabs]]

Notice how short this part is. The real work was in thinking. The C and Java versions keep the candidates in a plain array of size `2n + 2`, which is always enough: round 1 uses `n` places, and each later round at most two per removal in the round before.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame is one player leaving, with its two neighbours being linked to each other and becoming candidates for the next round.

[[visual:carrom-dry-run]]

### What is the time complexity?

Building the circle is `O(n)`. Over the whole game there are at most `n + 2n` checks and at most `n` removals, each O(1). The time complexity is `O(n)` per circle, `O(Σ n)` for the whole input: about `3 · 10^5` simple steps, against about `5 · 10^9` for the full scan on the worst circles. In time, the fast version needs a few milliseconds in C++ and a fraction of a second in Python; the full scan needs many seconds even in C++.

### What is the space complexity?

The arrays `nxt`, `prv`, `gone`, `seen` and the candidate list: `O(n)`. The loser list of a round is at most half the players, so it fits in `O(n)` too.

### Interesting observations

- The answer for a player is only decided by players near it, yet a single small score can start a chain that runs all the way round the circle, one player per round.
- The `seen` mark uses the round number as its stamp, so it never needs to be cleared between rounds.
- A player with the highest score never leaves: no neighbour can be higher. And the game always ends with at least 2 players, unless `n` is 1.
- The same "only neighbours change" idea solves many simulations on lines and circles: removing elements that are smaller than a neighbour, merging equal neighbours, and more.

### Common mistakes

- Removing losers during the scan, so later players in the same round see new neighbours.
- Using `<=`, so equal scores leave.
- Playing a round with only 2 players left.
- Treating the seats as a line, so player 1 and player `n` are not neighbours.
- Looping `while alive >= 3` without also stopping when a round has no losers: with three equal scores left, the loop then runs forever.
- Rescanning every player every round: correct, but `O(n²)`.
- Forgetting to skip players who already left when they appear as candidates.
- Reusing the arrays of one circle for the next circle without resetting them, so `gone` or `seen` carries over.
- Printing the rounds in the order the players left instead of by seat number.

### Edge cases our tests check

One and two players, three players with one leaver, the lowest player at seat 1 (next to seat `n`), three players leaving at once, ties around the lowest player, decreasing and increasing seats, one player per round until two are left, many small circles, and circles of `10^5` players with about `n` rounds.

### Interview follow-ups

- "The players sit in a line, not a circle." Use the sentinels HEAD and TAIL with score infinity, so the end players compare against infinity on their open side; nothing else changes.
- "Remove players lower than **at least one** neighbour." Then two neighbours can both lose, and the removal step must handle runs of losers; the candidate idea still works.
- "Print the order in which players left inside each round." Sort each round's losers by seat number before recording them.
- "Which player leaves last?" Track the last round that removed someone and the players removed in it; ties inside that round are broken by seat number.
- "Answer only the number of rounds." The same simulation; count the rounds that removed someone.
- "Players can also join the circle between rounds." Inserting a node next to a held node is O(1); the new player and its two neighbours become candidates for the next round.
- "Use a different rule: a player leaves if the sum of its neighbours' scores is more than twice its own." Any rule that looks only at a player and its two neighbours works with the same candidate list; if such a rule lets two neighbours lose together, unlink each run of losers as one block.

**Reflection: when a removal only changes the neighbours of what was removed, keep a list of who might change and recheck only them; and when a rule says "at the same time", decide everything before you change anything.**
