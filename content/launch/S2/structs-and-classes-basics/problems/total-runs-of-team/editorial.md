## Problem

**A scorer lists cricket players as records: a name, a team letter (`A` or `B`) and runs. Print the total runs of each team, then the name of the top scorer of the winning team, or `TIE` if the totals are equal. Write `teamTotal` and `winnerLine`.**

```text
Input          Output
5              110 72
Kabir A 45     Kabir
Rohit B 60
Dev A 45
Sameer B 12
Arnav A 20
```

Team `A` has `45 + 45 + 20 = 110` and team `B` has `60 + 12 = 72`, so `A` wins. Kabir and Dev share the top score of team `A`, and Kabir comes first.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question (how big can a total get?) decides the data type.

Let's break the statement into its **key parts**:

- We get `n` **players**, one per line. Each player is **one record** with three fields: `name`, `team` and `runs`.
- Line 1 is **two totals**: all runs of team `A`, then all runs of team `B`.
- Line 2 is a **name from the winning team only**. The best player of the whole match may be in the losing team. This is important.
- On equal totals, line 2 is the word `TIE`.
- Inside the winning team, a tie for the most runs goes to the **first** player in the input.

Before any logic, let's write the shape of the code:

```cpp
struct Player {
    string name;
    char team;
    int runs;
};

long long teamTotal(const vector<Player>& players, char t);
string winnerLine(const vector<Player>& players, long long totalA, long long totalB);
```

We don't know the bodies yet. But we know what goes in and what comes out. One function works for **both** teams, because the team letter is a parameter.

### Questions about the list

- Can the list be empty? **No**. There is at least `1` player.
- How long can it be? **Up to 2·10^4 players.**
- Are the players grouped by team? **No**. `A` and `B` come mixed.
- Can a team have no players? **Yes**. Its total is then `0`.

### Questions about the fields

- Can runs be `0`? **Yes**. Runs go from `0` to `10^9`.
- Can a total pass `2^31 - 1`? **Yes**. Three players with `10^9` runs already make `3·10^9`, and the biggest total is `2·10^13`. So a total must be `long long` in C++ and `long` in Java. One player's runs still fit in an `int`.
- Can the team letter be lowercase? **No**. It is always `A` or `B`.

> **Note:** Before you pick `int`, multiply the biggest count by the biggest value. Here `2·10^4 × 10^9 = 2·10^13`, far above `2^31 - 1`, which is about `2.1·10^9`.

### Questions about the output

- Two lines, always.
- When the totals differ, is there always a top scorer? **Yes**. The winning team has more than `0` runs, so it has at least one player.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Amit A 50, Babu B 90, Chintu A 45, Dinu B 4   ->  95 94, Amit
```

**Why this example?** Team `A` wins by just `1` run, but Babu of team `B` has the most runs in the match. The answer must come from the winning team, so it is Amit.

```text
Jeet A 7, Karan B 7   ->  7 7, TIE
```

**Why this example?** The totals are equal, so we must print `TIE` and not any name.

```text
Kabir A 45, Rohit B 60, Dev A 45, Sameer B 12, Arnav A 20   ->  110 72, Kabir
```

**Why this example?** It mixes both teams, it has a tie for the top inside the winning team, and the best player overall is in the losing team. We will use it for the hand run.

Some observations:

- A total is a **filtered sum**: walk all players, add only those with the right team.
- The same walk, with `t = 'A'` and then `t = 'B'`, gives both totals.
- The top scorer is a **running best**, but only over players with `team == win`.

### Brute force

The most direct idea copies each team into its own list, adds each list, and sorts the winners by runs.

```python
team_a = [p for p in players if p.team == "A"]
team_b = [p for p in players if p.team == "B"]
sa = sum(p.runs for p in team_a)
sb = sum(p.runs for p in team_b)
winners = team_a if sa > sb else team_b
top = sorted(winners, key=lambda p: -p.runs)[0]
```

This is correct when the totals differ, because a stable sort keeps the first player on a tie. But it copies every record, sorts when we only need one player, and it still needs a separate check for `TIE`.

### Optimal

Let's do it with two small functions. `teamTotal` starts a 64-bit total at `0` and adds `p.runs` only when `p.team == t`.

```python
def team_total(players, t):
    total = 0
    for p in players:
        if p.team == t:
            total += p.runs
    return total
```

`winnerLine` first handles the tie. Then it keeps `best`, the **index** of the best player of the winning team so far. We start it at `-1`, which means "no player of this team seen yet", because index `0` may be a player of the other team.

```python
def winner_line(players, total_a, total_b):
    if total_a == total_b:
        return "TIE"
    win = "A" if total_a > total_b else "B"
    best = -1
    for i in range(len(players)):
        if players[i].team == win:
            if best == -1 or players[i].runs > players[best].runs:
                best = i
    return players[best].name
```

Let's run it by hand on the third example, starting from index `0`:

- `teamTotal(players, 'A')`: Kabir `45`, total `45`; Dev `45`, total `90`; Arnav `20`, total `110`. Rohit and Sameer are skipped.
- `teamTotal(players, 'B')`: Rohit `60`, total `60`; Sameer `12`, total `72`.
- `110 == 72`? No. `110 > 72`, so `win = 'A'`.
- `i = 0`: Kabir is in `A` and `best == -1`, so `best = 0`.
- `i = 1`: Rohit is in `B`. Skip, even though `60` is the most in the match.
- `i = 2`: Dev is in `A`. Is `45 > 45`? No. `best` stays `0`.
- `i = 3`: Sameer is in `B`. Skip.
- `i = 4`: Arnav is in `A`. Is `20 > 45`? No.
- The answer is `players[0].name`: `Kabir`. We print `110 72`, then `Kabir`.

A wrong turn worth seeing: a first try often finds the winning team and then picks the best player with the old topper loop, without checking `players[i].team == win`. On our example it prints Rohit, who lost. **Lesson: when a question is about one group, every loop that answers it must filter by that group.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the total `long long` / `long`, not `int`? Yes, so `3000000000` stays correct.
- Is `TIE` checked before we look for a name? Yes.
- Does `best` start at `-1`, and does every comparison also check the team? Yes.
- Is the comparison strict `>`? Yes, so the first player stays on a tie.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each added run, the moves of `best`, and the two printed lines.

[[visual:team-runs-dry-run]]

### What is the time complexity?

`teamTotal` looks at each player once, and we call it twice. `winnerLine` makes one more pass. Each step is `O(1)`, so the time complexity is `O(n)`.

### What is the space complexity?

The list of records takes `O(n)`. The functions need only `O(1)` extra: a total, a letter and an index.

### Interesting observations

- Passing the team letter as a parameter turns one function into two answers.
- `best = -1` is the honest start when the first record may not belong to the group we search.
- The type of a sum depends on how many values we add, not on the size of one value.

### Common mistakes

- An `int` total, which wraps past `2^31 - 1` and can even make the losing team look like the winner.
- Forgetting the `TIE` case and printing some name.
- Searching the top scorer over all players instead of the winning team.

### Edge cases our tests check

One player, a team with no players, every run `0`, a win by `1` run, a tie for the top in the winning team, totals of `3·10^9` and `10^13`, and `2·10^4` players.

### Interview follow-ups

- "Print the top scorer of each team." Call the same search twice, once with each letter.
- "There are `26` teams, `A` to `Z`." Keep an array of `26` totals and add `runs` at index `team - 'A'`.

**Reflection links a new idea to an old one: a team total is the plain running sum with one `if` in front of it, and the top scorer is the topper loop with that same `if`.**
