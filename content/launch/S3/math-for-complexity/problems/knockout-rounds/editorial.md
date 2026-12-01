## Problem

**A knockout carrom tournament starts with `n` players. Each round, players are paired, every loser leaves, and an unpaired player gets a bye to the next round. For each `n`, print the number of rounds until 1 champion is left, and the total number of matches played.**

```
Input:
3
8
5
1

Output:
3 7
3 4
0 0
```

With 8 players the rounds go 8 → 4 → 2 → 1: 3 rounds and 4 + 2 + 1 = 7 matches. With 5 players they go 5 → 3 → 2 → 1: again 3 rounds, but only 2 + 1 + 1 = 4 matches. With 1 player there is nothing to play.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, ask about the input before you write code. "How large can n be?" tells you whether you can play every match one by one.

Break the statement into parts:

- **Players are paired, losers leave.** A round with `n` players has `n / 2` matches (integer division).
- **An unpaired player gets a bye.** When `n` is odd, 1 player moves on without playing.
- **So after a round,** the players left are the `n / 2` winners plus the bye, if there is one. That is `(n + 1) / 2` in integer division, which is ceil(n / 2).
- **Two answers:** the number of rounds and the number of matches.

The shape of the solution, before we know it:

```
answer(n) -> (rounds, matches)
```

### Questions about the input

- Can `n` be 1? **Yes.** Then the answer is `0 0`.
- How large can `n` be? **Up to 10^18.** That needs `long long` (C++) or `long` (Java).
- How many questions? **1 to 100.**

### Questions about the output

- What is the largest number of matches? **10^18 − 1**, so it also needs a 64-bit type.
- What is the largest number of rounds? **60**, as we will see.

We cannot play 10^18 matches one by one. But maybe we never need to.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `n = 1` → 0 rounds, 0 matches.

**Why this example?** It is the smallest input. A program that always plays at least 1 round prints `1 0` and fails.

**Example 2:** `n = 8` → 8 → 4 → 2 → 1: 3 rounds, 7 matches.

**Why this example?** 8 is a power of 2. There is never a bye, and every round exactly halves the players.

**Example 3:** `n = 5` → 5 → 3 → 2 → 1: 3 rounds, 4 matches.

**Why this example?** 5 is not a power of 2. The bye in the first round keeps 3 players, not 2, so it takes 1 more round than plain halving gives.

**Example 4:** `n = 6` → 6 → 3 → 2 → 1: 3 rounds, 3 + 1 + 1 = 5 matches.

**Why this example?** The bye appears in the second round, not the first. Byes can show up at any point.

Look at the matches column: 8 players → 7, 5 players → 4, 6 players → 5, 1 player → 0. It is always `n − 1`. Why?

- Every match sends exactly 1 player home.
- A bye sends nobody home.
- At the end, exactly 1 player is left, so exactly `n − 1` players went home.

So there were exactly `n − 1` matches. No simulation is needed at all. The order of the matches and the byes does not change this.

Now the rounds. Write the largest `n` that finishes in `r` rounds:

| rounds | largest n |
|---|---|
| 0 | 1 |
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| r | 2^r |

So `n` needs `r` rounds exactly when **2^(r−1) < n ≤ 2^r**. That is **rounds = ceil(log2 n)**. Here is why. Say 2^(r−1) < n ≤ 2^r. After 1 round there are ceil(n / 2) players, and 2^(r−2) < ceil(n / 2) ≤ 2^(r−1). So 1 round moves us exactly 1 row up the table. After `r` rounds we are at 1 player.

With `n ≤ 10^18` and 2^60 ≈ 1.15 · 10^18, there are at most 60 rounds.

### Brute force

Play the tournament round by round:

```
rounds = 0, matches = 0
while n > 1:
    matches = matches + n / 2
    n = n / 2 + n % 2
    rounds = rounds + 1
```

This is already fast: each round halves `n`, so the loop runs at most 60 times. It is the brute force only because it plays every round instead of using `n − 1` for the matches.

A tempting shortcut for the rounds is "count how many times you can halve `n`", using `n = n / 2`. **But this gives the wrong answer!** That loop throws away the bye player. For `n = 5` it goes 5 → 2 → 1 and prints 2 rounds. The real tournament needs 3. Plain halving gives floor(log2 n), and we need ceil(log2 n). The two agree only when `n` is a power of 2.

The other shortcut is `ceil(log2((double)n))` in C++. It is also wrong, in a sneakier way. Take `n = 2^50 + 1 = 1125899906842625`. The true value of log2(n) is about 50.0000000000000013. The nearest `double` to that is exactly 50, so `ceil` gives 50, but the answer is 51.

> **Note:** A `double` near 50 can only step in jumps of about 7 · 10^(−15). Any extra part smaller than that is lost. Small tests never show this, so the bug survives until a test with a huge `n` near a power of 2.

### Optimal

Use integers for both answers:

```
rounds = 0
while n > 1:
    n = (n + 1) / 2     (integer division: the winners plus the bye)
    rounds = rounds + 1
matches = original n - 1
```

The loop runs at most 60 times per question. The matches are one subtraction.

> **Note:** `(n + 1) / 2` is the integer way to write ceil(n / 2). For `n = 10^18`, `n + 1` still fits easily in a 64-bit type, so there is no overflow.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Is `n` read as **64-bit** (`long long`, `long`), and are the matches printed as 64-bit?
- Does the loop use `(n + 1) / 2`, not `n / 2`?
- Does `n = 1` give `0 0`?
- Did you keep the original `n` for the matches, before the loop changed it?
- In JavaScript, is `n` a `BigInt`? 10^18 is far above 2^53.

[[code-tabs]]

## Testing / Reflection

Let's run the code on two tournaments, `n = 1` and `n = 6`, and watch the players shrink.

[[visual:knockout-dry-run]]

**Time complexity:** O(log n) per question for the rounds: at most 60 steps, so at most 60 · 100 steps in all. The matches are O(1).

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Counting what disappears is often easier than counting what happens.** Every match removes 1 player, so the matches are `n − 1` without any simulation.
- **Halving with a bye is ceil, not floor.** `(n + 1) / 2` keeps the bye player; `n / 2` loses them.
- **Rounds grow like log2 n.** Even 10^18 players need only 60 rounds. That is why halving loops are so cheap.

Common mistakes:

- Using `n / 2` and forgetting the bye (wrong for every `n` that is not a power of 2).
- Using `ceil(log2(n))` on a `double` (wrong for 2^50 + 1 and similar values).
- Storing the matches in an `int`.

Related problems in this chapter: `halving-steps` (halving without a bye, which is the floor version) and `rumour-doubling` (the same powers of 2, read upwards).

Interview follow-ups:

- What if everyone played everyone once (a league, not a knockout)? Then there are n · (n − 1) / 2 matches. For `n = 10^18` that is about 5 · 10^35, far beyond 64 bits.
- How many byes are given in total? Each round with an odd number of players gives 1 bye. Count them in the same loop.

**Revision card:** rounds = ceil(log2 n), found with `n = (n + 1) / 2` in integers; matches = `n − 1` because every match removes exactly 1 player.

**When every step removes exactly one thing, the number of steps is just how many things had to go.**
