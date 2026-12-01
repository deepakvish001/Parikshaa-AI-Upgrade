## Problem

**Arjun starts with `E` energy and 0 points. Each of `n` cards, with numbers `a[i]`, can be used at most once: face up (pay `a[i]` energy, gain 1 point) or face down (lose 1 point, gain `a[i]` energy). He may stop at any time. Print the most points he can have when he stops.**

```
Input:
6 50
80 20 200 30 90 60

Output:
3
```

Play 20 and 30 face up: energy 0, 2 points. Turn 200 face down: energy 200, 1 point. Play 60 and 80 face up: energy 60, 3 points. The last card, 90, is too dear, and turning it down would only cost a point, so Arjun stops with 3.

## Understand The Problem

Let's not jump to code. This is a small game with 2 kinds of moves, so let's be exact about what each move does and what it needs.

- **Face up is buying a point.** It needs energy at least `a[i]` (equal is enough). Energy goes down by `a[i]`, points go up by 1.
- **Face down is selling a point.** It needs at least 1 point. Points go down by 1, energy goes up by `a[i]`.
- **Each card is used at most once,** either way, and many cards may stay unused.
- **The order is ours.** We are not forced to take the cards in the order of the input.
- **We may stop at any moment,** so the answer is the **highest** number of points we can ever hold, not the points after some fixed number of moves.

A face-down move on its own only makes things worse: it costs a point. It is useful only as a way to get energy for later face-up moves. That tension, "lose a point now to gain more later", is the whole problem.

> **Note:** In an interview, ask "is the answer the score at the end, or the best score at any time?" and "do I have to use every card?". Here we may stop any time and leave cards unused, so the answer is the best score seen. Getting this wrong turns a correct algorithm into a wrong answer, as one of the mistakes below shows.

The shape of the solution, before we know it:

```
read n, E and the cards -> choose an order of moves -> print the best points seen
```

### Questions about the input

- How many cards? **From 1 to 2 · 10^5.**
- How much energy at the start? **From 0 to 10^9.** 0 is possible: then nothing can happen at all, because we also start with 0 points.
- How big is a card? **From 1 to 10^9.** Cards can repeat.
- Is the input sorted? **No.**

### Questions about the output

- What is printed? **1 integer, the most points.**
- What is the smallest answer? **0,** when the energy is below every card.
- What is the largest answer? **`n`,** when the energy pays for every card.
- Can the energy overflow an `int`? Look at when energy grows: only by a face-down move, and we will only do that when stuck, that is, when the energy is smaller than the cheapest card left. Then it grows by at most `10^9`, so it stays below about `2 · 10^9`, just under `2^31 - 1 = 2,147,483,647`. That is too close for comfort, and it depends on the algorithm, so the reference solutions keep the energy in **64 bits** anyway. It costs nothing.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's play a few games by hand.

**Example 1:** energy 50, cards `80 20 200 30 90 60` → `3`.

**Why this example?** It needs a face-down move to reach the best score: without one, Arjun gets stuck at 2 points. It also ends with a card that should **not** be touched. It is the full story in 6 cards.

**Example 2:** energy 0, cards `5 10 15` → `0`.

**Why this example?** Nothing can be done. No energy for a face-up move, no point for a face-down move. The answer 0 checks that a solution does not "sell" without points.

**Example 3:** energy 150, cards `200 100` → `1`.

**Why this example?** After playing 100, Arjun is stuck with 1 point and 1 card left. Turning that card down gives energy, but there is nothing left to spend it on, and the score drops to 0. A solution that prints the score at the end of its loop prints 0 here.

**Example 4:** energy 1, cards `1 1000000000 1 1 1 1` → `4`.

**Why this example?** 1 huge card is worth far more face down than face up. Play one 1 face up (energy 0, 1 point), turn the huge card down (energy `10^9`, 0 points), and then play the other four 1s: 4 points.

Let's start from index 0 and do Example 1 by hand, trying the obvious moves first.

- The cards in the input order are `80 20 200 30 90 60`. With energy 50, we cannot play 80. But we are free to choose the order, so let's look for the cheapest card: 20. Play it: energy 30, 1 point.
- The next cheapest is 30. Play it: energy 0, 2 points.
- The next cheapest is 60, but energy is 0. We are stuck. We have 2 points, so we can turn a card face down. Which one? The one that gives the most energy: 200. Energy 200, 1 point.
- Play 60: energy 140, 2 points. Play 80: energy 60, 3 points.
- Left: 90. Energy 60 is not enough. Turning 90 face down would give energy 150 and 2 points, but then there is no card left to play. So we stop. Best: 3.

Observations:

- **The order of the input does not matter; the values do.** We choose the order, so sorting the cards costs us nothing and tells us everything.
- **To play a card face up, the cheapest one is best.** It costs the least energy and gives the same 1 point.
- **To turn a card face down, the dearest one is best.** It gives the most energy for the same 1 point lost.
- **A face-down move only makes sense when we are stuck,** and only if a card is left to play afterwards. After turning down the dearest card, the energy is at least that card's value, which is at least the cheapest card's value, so we can always play the cheapest card right after.
- **The answer is the best score seen,** because the last moves may lower the score.

### A tempting greedy and its counter-example

**Tempting greedy: "never turn a card face down."** A face-down move loses a point, and we want points, so why ever do it? Sort the cards and play the cheapest ones face up while the energy lasts.

On Example 1: play 20 and 30 (energy 0, 2 points), and then 60 is out of reach. It prints 2. **But this gives the wrong answer!** Turning 200 face down loses 1 point and pays for 60 and 80, which gain 2. The answer is 3. **Lesson: a move that is bad on its own can be good as part of a pair. Before you rule a move out, ask what it makes possible next.** Here the pair is "turn the dearest down, then play the cheapest up": the points stay the same, and the energy changes by `dearest - cheapest`, which is never negative. That pair is what makes progress when we are stuck.

**A second mistake: printing the score at the end.** Suppose we write the right moves but forget the "only if a card is left" part, and print the points when the loop stops. On Example 3: play 100 (1 point), stuck at 200, turn 200 down (0 points), and no cards are left. It prints 0. **But this gives the wrong answer!** We may stop at 1 point. **Lesson: when you may stop any time, the answer is a maximum over time. Keep a `best` variable, or prove the last state is the best one.**

**A third: turning a card down with 0 points.** On Example 2 a careless loop sells 15 (points -1, energy 15), then plays 5 and 10 and reaches 1 point. **That move was never allowed:** points cannot go below 0. The right answer is 0.

### Brute force

The safe way is to try everything. A state of the game is fully described by 2 sets: the cards already played face up and the cards already turned down. From those, the energy is `E - (sum of face-up cards) + (sum of face-down cards)` and the points are `(number face up) - (number face down)`. From a state, every unused card can be played face up (if the energy allows) or turned down (if there is a point). Search all reachable states and keep the best point count seen.

```
best = 0
search from (up = {}, down = {}):
    compute energy and points of this state; best = max(best, points)
    for each unused card i:
        if energy >= a[i]: go to (up + {i}, down)
        if points >= 1:    go to (up, down + {i})
print best
```

It is correct, because it really does try every order of every move. But each card is in 1 of 3 situations (unused, up, down), so there are up to `3^n` states. For 10 cards that is about 59,000 states, fine. For 20 cards it is about `3.5 · 10^9`, and for `2 · 10^5` cards it is unthinkable. It is a checker for tiny tests only.

There is also a slow version of the right idea: make the greedy moves below, but find the cheapest and the dearest unused card by scanning all cards before every move. That is up to `n` moves of `n` steps, `4 · 10^10` steps for `2 · 10^5` cards, far over the 1 second limit. The fix is the same as in many greedy problems: **sort once, then the cheapest and the dearest are at the 2 ends.**

### Optimal

Sort the cards. Keep 2 pointers: `lo` at the cheapest unused card, `hi` at the dearest unused card. Keep `score` and `best`.

1. If `energy >= a[lo]`: play `a[lo]` face up. Energy goes down by `a[lo]`, `lo` moves right, `score` goes up by 1, and `best = max(best, score)`.
2. Else, if `score > 0` and `lo < hi`: turn `a[hi]` face down. Energy goes up by `a[hi]`, `hi` moves left, `score` goes down by 1.
3. Else: stop.

Repeat while `lo <= hi`, then print `best`.

Why `lo < hi` in step 2? If `lo == hi`, the only card left is the one we cannot afford. Turning it down would leave no card to play, so it can only lower the score. With `lo < hi`, after turning `a[hi]` down, the energy is at least `a[hi] ≥ a[lo]`, so step 1 will play `a[lo]` right away.

Let's run it on Example 1, sorted to `20 30 60 80 90 200`, energy 50:

| move | lo | hi | card | energy | score | best |
|---|---|---|---|---|---|---|
| up | 0 | 5 | 20 | 30 | 1 | 1 |
| up | 1 | 5 | 30 | 0 | 2 | 2 |
| down | 2 | 5 | 200 | 200 | 1 | 2 |
| up | 2 | 4 | 60 | 140 | 2 | 2 |
| up | 3 | 4 | 80 | 60 | 3 | 3 |
| stop | 4 | 4 | 90 > 60, and lo = hi | | | 3 |

The answer is 3. On Example 3, `100 200` with energy 150: up 100 (energy 50, score 1), then 200 is too dear and `lo == hi`, so we stop: 1. On Example 2, energy 0 is below 5 and the score is 0, so we stop at once: 0. On Example 4, sorted `1 1 1 1 1 1000000000` with energy 1: up 1 (energy 0, score 1), down `10^9` (energy `10^9`, score 0), then up four times: 4.

**Why is it right? Part 1: play the cheapest card.** Take any plan, and look at a moment where it plays card `x` face up while a cheaper card `y` (`a[y] ≤ a[x]`) is still unused. **Exchange the roles of `x` and `y`** from that moment on: play `y` now, and later do with `x` whatever the plan did with `y`.

- Now: we pay `a[y] ≤ a[x]`, so the energy is at least as high as in the plan.
- If the plan later plays `y` face up, we play `x` face up then. We pay `a[x]` instead of `a[y]`, giving back exactly what we saved. From that moment the energy is the same as in the plan, and before it, it was higher.
- If the plan later turns `y` down, we turn `x` down then. We gain `a[x] ≥ a[y]`, so the energy only gets higher.
- If the plan never uses `y`, we simply never use `x`.

The points are the same at every moment, and the energy is never lower, so every move of the new plan is still allowed. **So some best plan always plays the cheapest unused card face up.**

**Part 2: turn down the dearest card.** The same exchange, the other way round: if a plan turns `x` down while a dearer card `y` is unused, turn `y` down instead and give `x` the role of `y`. We gain more energy now; if the plan later plays `y` face up, we play the cheaper `x`; if it later turns `y` down, we turn `x` down and the totals match. Points never change and energy is never lower. **So some best plan always turns down the dearest unused card.**

**Part 3: turn a card down only when stuck.** Suppose a plan turns a card down while it could play the cheapest card face up. Swap the 2 moves: play up first, then turn down. Playing up first is allowed (we could afford it), and turning down after is allowed (we now have at least 1 point). After both moves the state is the same, and in between the score was 1 higher instead of 1 lower, so the best score cannot drop. Repeating such swaps, we get a plan that only turns cards down when stuck.

Put together: there is a best plan that makes exactly the greedy's moves, except that it may stop earlier, or make some useless moves at the end. And the greedy records the best score along the way, so stopping earlier is covered by `best`. **So the greedy's `best` is the answer.**

**A "stays ahead" view.** Look at the greedy as a sequence of rounds: each face-down move is followed at once by a face-up move. Such a pair keeps the score and changes the energy by `a[hi] - a[lo] ≥ 0`. So the greedy only trades when the trade makes it richer, and it always plays a card when it can. At every point count, it holds the most energy any plan could hold with the cards it has left. That is the sense in which it stays ahead.

**Counting the moves.** Every face-down move of the greedy is followed at once by a face-up move, because after it the energy is at least `a[hi] ≥ a[lo]` and a card is still left. So the moves come in 2 shapes only: a single "up" (+1 point) or a "down, up" pair (0 points, more energy). The score after each shape is never lower than before it. That has a neat consequence: **with the `lo < hi` guard, the score when the loop stops is already the best score**, and `best` is only a safety net. Without the guard, the loop can end on a lonely "down", and then the final score is 1 below the best, which is exactly the bug of the second mistake above. It also shows that there are at most about `n / 2` face-down moves, since each one uses up 2 cards together with its partner.

> **Note:** Exchange arguments for "which item" (Parts 1 and 2) and for "when" (Part 3) are different. The first swaps 2 items; the second swaps 2 neighbouring moves. Many greedy proofs need both kinds. When you write your own, say which one you are using.

**Complexity boxes.** The search is exponential; the scanning greedy is O(n^2). What could be better? O(n log n) means sorting, and sorting is exactly what turns "find the cheapest and the dearest unused card" into reading 2 pointers. After the sort, each card is used at most once, so the loop runs at most `n` times with O(1) work each. O(n log n) in all; reading the input is already O(n), and sorting is the only extra.

## Writing The Solution

If the table is clear, the code is short. Sanity checks first:

- Are the cards sorted ascending, with `lo = 0` and `hi = n - 1`?
- Does the face-up test use `>=`? Energy exactly equal to a card is enough.
- Does the face-down branch need **both** `score > 0` and `lo < hi`?
- Is `best` updated after every face-up move, and is `best` printed, not `score`?
- Does the loop stop when neither move is possible? Without the `else break`, it would spin forever.
- Is the energy 64-bit? It is safe with these limits, but there is no reason to be close to the edge.

**C++.**

```cpp
sort(a.begin(), a.end());
int lo = 0, hi = n - 1;   // the cheapest and the dearest card not used yet
int score = 0, best = 0;
while (lo <= hi) {
    if (power >= a[lo]) {
        power -= a[lo];
        lo++;
        score++;
        best = max(best, score);
    } else if (score > 0 && lo < hi) {
        power += a[hi];
        hi--;
        score--;
    } else {
        break;
    }
}
cout << best << "\n";
```

`power` and the cards are `long long`. The score and `best` are at most `n`, so `int` is fine for them.

**Java.**

```java
Arrays.sort(a);
int lo = 0, hi = n - 1;   // the cheapest and the dearest card not used yet
int score = 0, best = 0;
while (lo <= hi) {
    if (power >= a[lo]) {
        power -= a[lo];
        lo++;
        score++;
        best = Math.max(best, score);
    } else if (score > 0 && lo < hi) {
        power += a[hi];
        hi--;
        score--;
    } else {
        break;
    }
}
System.out.println(best);
```

`a` is a `long[]` and `power` a `long`. `Arrays.sort` on a primitive array is fast; there is no need for a comparator, because ascending order is what we want.

**Test it against the brute force.** The state search is exact, so compare it with the greedy on random games with up to 7 cards, values up to 12 and energy up to 15. Small values make ties and "just enough energy" cases common. The never-sell greedy and the end-score bug both fail within the first few dozen games.

[[code-tabs]]

The C version sorts with `qsort` and a comparison function that returns `(a > b) - (a < b)`, which never overflows. The JavaScript version sorts a `Float64Array`, which compares numbers by value; a plain array's `sort()` without a comparator would compare them as text.

## Testing / Reflection

Let's run the code on Sample 1, energy 50 and cards `80 20 200 30 90 60`. We watch the 2 pointers, the energy, the score and the best score.

[[visual:energy-cards-dry-run]]

The sorted cards are 20, 30, 60, 80, 90, 200. The moves are: up 20, up 30, down 200, up 60, up 80. Then 90 costs more than the 60 energy left, and it is the last card, so the loop stops. The program prints 3.

**Time complexity:** O(n log n) for the sort and O(n) for the loop, because every move uses up 1 card. For `n = 2 · 10^5` that is a few million steps, against `4 · 10^10` for the scanning version.

**Space complexity:** O(n) for the cards, and O(1) extra.

Interesting observations:

- **Choosing the order is power.** When the problem lets you pick the order, sort first and ask which end of the sorted list each move should use.
- **A bad move can be half of a good pair.** "Turn down the dearest, play up the cheapest" keeps the score and never loses energy. Thinking in pairs is what breaks the never-sell idea.
- **The 2 ends of a sorted array serve 2 different moves.** This is the same 2-pointer shape as pairing problems: one pointer for "cheapest", one for "dearest", and each step moves exactly one of them.
- **A maximum over time needs a `best` variable.** A loop that may end on a bad move must remember the best moment.
- **Guard conditions carry the edge cases.** `score > 0` handles "nothing to sell"; `lo < hi` handles "nothing to buy afterwards". Each guard matches one sample.

How we tested it:

- The full state search checked every small test (up to 10 cards).
- Cards with a few very dear ones among many cheap ones catch the never-sell greedy.
- Games that end with 1 unaffordable card catch printing the score at the end.
- A game with no energy and a dear card (`0` energy, cards `1 1 10`) catches selling without points.
- Energy exactly equal to a card checks `>=` against `>`.
- `2 · 10^5` cards make the scanning version run far past the time limit.

Common mistakes:

- Never turning a card face down.
- Turning the cheapest card down, or playing the dearest card up.
- Turning the last card down (missing `lo < hi`), and then printing the score after it.
- Turning a card down with 0 points.
- Playing the cards in input order instead of sorted order.

Related problems in this chapter: `kabaddi-lineup-most-wins` (sort both sides and use 2 pointers to decide which item meets which), `two-centre-exam-allotment` (a sort that decides which items go which way, proved by an exchange) and `chai-stall-change` (a greedy where the guard "can I pay this now?" decides the answer).

Interview follow-ups:

- **What if a face-down move gave `a[i]` energy but cost 2 points?** Then a down-up pair loses a point. It pays only if it unlocks more face-up moves; the simple greedy no longer works as is, and you have to compare plans by how many cheap cards one sale buys.
- **What if each card had separate up and down values?** Then "cheapest" and "dearest" are no longer the same order, and sorting by one value does not settle both moves. This needs a different idea.
- **Print the moves, not just the score.** Record each move in the loop, and cut the list at the moment `best` was last reached.
- **Answer many games with the same cards and different starting energies.** Sort once. Each game is still O(n) with the 2 pointers; with prefix sums of the sorted cards you can jump over long runs of face-up moves with a binary search.
- **What if the score must stay at least 1 after the first move?** Then the down move needs `score >= 2`. Change the guard; the exchange arguments still hold.

**Revision card:** sort; `lo` cheapest, `hi` dearest; up if `energy >= a[lo]` (update `best`), else down `a[hi]` if `score > 0` and `lo < hi`, else stop; print `best`; O(n log n); exchange: cheapest up, dearest down, down only when stuck.

**When a move looks bad on its own, pair it with the move it makes possible; a greedy that trades only when the pair leaves it richer can beat one that refuses to trade.**
