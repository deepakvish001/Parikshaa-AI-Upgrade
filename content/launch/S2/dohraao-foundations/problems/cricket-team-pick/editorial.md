## Problem

**Each tournament gives a list of players as "name runs wickets". We must print three names: the player with the most runs, the player with the most wickets (or `NONE` if nobody took a wicket), and the player with the highest `runs + 20 · wickets`. On every tie the player who comes first in the list wins, and every tournament starts from zero.**

```text
Input          Output
2              Rohit Bumrah Jadeja
4              Pant NONE Pant
Rohit 45 0
Bumrah 5 3
Jadeja 38 2
Kohli 45 1
2
Gill 12 0
Pant 30 0
```

In tournament 1, Rohit and Kohli both have 45 runs, and Rohit comes first. Bumrah has the most wickets, 3. Jadeja has the best score, `38 + 20 · 2 = 78`. In tournament 2 nobody took a wicket, so the bowler is `NONE`, and Pant wins both other awards.

This is the last problem of the foundations revision, and it is built to touch many of the old lessons at once: reading many test cases, a struct per record, three "max with index" loops in one, strict comparisons for ties, a "no answer" case, and the reset rule from our mistake diary.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. Polya's four steps are: understand the problem, make a plan, carry out the plan, and look back. In this editorial we will follow them in that order, and we will name each step when we reach it.

> **Note:** In an interview, ask your questions before you write code. The answers decide the data type and the edge cases, and asking shows that you think about the input, not only the happy path.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

**Step 1 of Polya: understand.** Let's break the statement into its **key parts**:

- We get `t` **tournaments**. Each one is **separate**: nothing carries over.
- A tournament is a list of `n` **players**. Each player is **three values**: a name, runs and wickets. These three belong together, so they should travel together in our code.
- There are **three awards**, and each is a "who has the most" question, but each looks at a **different value**:
  - batsman: `runs`;
  - bowler: `wickets`, and only players with **at least one** wicket can win;
  - all-rounder: `runs + 20 · wickets`.
- On a **tie**, the player **first in the list** wins. This is true for all three awards.
- If **nobody** took a wicket, the bowler is `NONE`. The batsman and the all-rounder always exist, because every tournament has at least one player.
- We print **names**, not numbers.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct Player {
    string name;
    int runs;
    int wickets;
    int score() const { return runs + 20 * wickets; }
};

string pickTeam(const vector<Player>& players) {
    // walk the players once
    // keep the best batsman, the best bowler and the best all-rounder so far
    // return "batsman bowler allrounder", with NONE when there is no bowler
}

int main() {
    // read t
    // for each tournament: read n and the n players, print pickTeam(players)
    return 0;
}
```

We do not know the body of `pickTeam` yet. But we know what goes in (a list of players), what comes out (one line of three names), and that each tournament gets its own call. That last point already protects us from one classic mistake: if the bests live inside `pickTeam`, they are made fresh for every tournament.

### Questions about the players

- Can a player have 0 runs? **Yes**.
- Can a player have 0 wickets? **Yes**, and many will.
- Can every player of a tournament have 0 wickets? **Yes**. Then the bowler is `NONE`.
- Can two players have the same name? **Yes**, it does not matter: we print the name of the winner, and we pick the winner by position, not by name.
- How big are the values? Runs from 0 to 2000 and wickets from 0 to 10, so a score is at most `2000 + 200 = 2200`. An `int` is plenty.

### Questions about the list

- Can a tournament have one player? **Yes**. That player is the batsman and the all-rounder, and the bowler too if they took a wicket.
- How many players in all? Up to 10^4 in one tournament, and at most `3·10^4` over all tournaments.
- Is the list sorted in any way? **No**. "First in the list" means first in the input order.

### Questions about the output

- One line per tournament, three words separated by single spaces.
- The bowler can be `NONE`; the other two are always real names.
- One player can appear twice or three times in the same line.

> **Note:** Write the three award rules down in your own words before you plan. When one problem has three similar rules, the bug is usually in the one rule that is a little different: here, the bowler's "at least one wicket".

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

**Step 2 of Polya: make a plan.** Let's look at a few examples first.

```text
Rohit 45 0
Bumrah 5 3
Jadeja 38 2
Kohli 45 1      ->  Rohit Bumrah Jadeja
```

**Why this example?** It has a tie for the batsman (45 and 45), so it checks "first in the list". And the three awards go to three different players, so it checks that we keep three separate bests.

```text
Gill 12 0
Pant 30 0       ->  Pant NONE Pant
```

**Why this example?** Nobody took a wicket. It checks the `NONE` case, and it shows one player winning two awards. It is also the second tournament of the sample, so it checks that the bests of tournament 1 (45 runs, a score of 78) do not leak into tournament 2.

```text
Asha 20 1
Mithali 40 0
Jhulan 0 2      ->  Mithali Jhulan Asha
```

**Why this example?** All three players have the same score: `20 + 20 = 40`, `40 + 0 = 40` and `0 + 40 = 40`. The all-rounder must be the first of them, Asha. A three-way tie is the strongest test of the tie rule.

```text
Ravi 0 0        ->  Ravi NONE Ravi
```

**Why this example?** The smallest tournament: one player with nothing. The batsman with 0 runs is still a batsman, but a bowler with 0 wickets is not a bowler.

We will use the first example for our hand run. It is small, it has a tie, and every award goes to someone different, so every comparison in the code matters.

Some observations:

- Each award is the **"max with index"** pattern from the arrays chapter: keep the best so far, and replace it only when a **strictly** better one comes. Strict `>` is what makes the first player win a tie.
- The three awards look at the **same list**. We can run all three checks inside **one loop**, one player at a time.
- Each player is a **record** of three values. A `struct` (C++), a small `class` (Java, Python, JavaScript) keeps them together, so we never mix the runs of one player with the name of another.
- The best bowler has a **filter**: a player with 0 wickets is skipped. And if every player is skipped, the answer is `NONE`. So the bowler's best must start as "nobody", not as the first player.
- The batsman and the all-rounder can start as "nobody" too, and the first player always replaces "nobody". That way all three bests follow one rule.
- We need at least `O(n)`: the winner can be anywhere, so every player must be seen.

### Brute force

The most direct plan is to solve each award on its own. For one award: first walk the list to find the best value, then walk again from the start and take the first player who has that value.

```python
def first_with_best(value):
    best = max(value(r) for r in rows)
    for r in rows:
        if value(r) == best:
            return r[0]

bat = first_with_best(lambda r: r[1])
if max(r[2] for r in rows) == 0:
    bowl = "NONE"
else:
    bowl = first_with_best(lambda r: r[2])
allr = first_with_best(lambda r: r[1] + 20 * r[2])
```

This is correct. The tie rule is clear, because the second walk starts from the front, and the `NONE` case has its own check. It is still `O(n)`, but it walks the list about six times. It also needs the whole list in memory, and the special case for the bowler sits outside the normal flow, where it is easy to forget.

### Optimal

Let's walk the list once and keep three "best so far" players: `bat`, `bowl` and `allr`. All three start as **nobody** (`None` in Python, `-1` as an index in C++, `null` in Java).

For each player `p`:

1. If `bat` is nobody, or `p.runs > bat.runs`, then `bat = p`.
2. If `p.wickets > 0`, and `bowl` is nobody or `p.wickets > bowl.wickets`, then `bowl = p`.
3. If `allr` is nobody, or `p.score() > allr.score()`, then `allr = p`.

After the loop, the bowler's name is `bowl.name`, or `NONE` if `bowl` is still nobody.

Let's run it by hand on the first example, starting from index 0:

- Index 0, Rohit, 45 runs, 0 wickets, score 45.
  - `bat` is nobody, so `bat = Rohit`.
  - 0 wickets: the bowler check is skipped.
  - `allr` is nobody, so `allr = Rohit`.
- Index 1, Bumrah, 5 runs, 3 wickets, score `5 + 60 = 65`.
  - `5 > 45`? No.
  - 3 wickets, and `bowl` is nobody, so `bowl = Bumrah`.
  - `65 > 45`? Yes, `allr = Bumrah`.
- Index 2, Jadeja, 38 runs, 2 wickets, score `38 + 40 = 78`.
  - `38 > 45`? No.
  - `2 > 3`? No.
  - `78 > 65`? Yes, `allr = Jadeja`.
- Index 3, Kohli, 45 runs, 1 wicket, score `45 + 20 = 65`.
  - `45 > 45`? **No**. Equal is not better, so Rohit stays. This is the tie rule at work.
  - `1 > 3`? No.
  - `65 > 78`? No.
- The line is `Rohit Bumrah Jadeja`.

Then tournament 2 calls `pickTeam` again, and all three bests start as nobody again. Gill becomes `bat` and `allr`, then Pant replaces both with 30 runs and a score of 30. Nobody took a wicket, so `bowl` stays nobody and we print `Pant NONE Pant`.

**Recap of the insights:**

1. Three awards are three "max with index" checks in **one** loop.
2. Strict `>` gives the **first** player on a tie, for free.
3. Starting every best as **nobody** handles the first player and the `NONE` case with the same code.
4. The bests live **inside** the function that handles one tournament, so they reset by themselves.

Now let's look at the wrong turns. Each of them is a real entry in a mistake diary, so let's write each one down with its lesson.

**Wrong turn 1: `>=` instead of `>`.** It feels harmless, because "bigger or equal" sounds like "at least as good". But with `>=` every equal player **replaces** the earlier one. On the first example Kohli takes the batsman award from Rohit, and the line becomes `Kohli Bumrah Jadeja`. **Lesson: when the first of equal items must win, replace the best only on strictly better.**

**Wrong turn 2: the bowler starts as the first player.** A common way to start a max is `best = players[0]`. For runs and score that is fine. For wickets it breaks the filter: in tournament 2, Gill becomes the bowler with 0 wickets, and the line is `Pant Gill Pant`. **Lesson: when a value must pass a test to count, the starting best must be "nobody", and the answer must check for it.**

**Wrong turn 3: the bests live outside the tournament loop.** If `bestRuns`, `batName` and the others are global, tournament 2 starts with 45 runs already on the board. Gill's 12 and Pant's 30 are never better, and the line repeats `Rohit Bumrah Jadeja`. **Lesson: everything a test case changes must be made fresh for that test case. The safest way is to keep it inside a function that handles one test case.**

> **Note:** None of these three wrong turns fails on every test. Each one passes when there are no ties, when someone takes a wicket, or when the later tournaments are stronger. That is why the sample has a tie, a tournament without wickets, and a weaker second tournament: each example was chosen to catch one mistake.

## Writing The Solution

**Step 3 of Polya: carry out the plan.** If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is each player read as **three values into one record**, in the order name, runs, wickets? Yes.
- Do all three bests start as **nobody**, inside the function for one tournament? Yes.
- Are all three comparisons **strict** `>`? Yes.
- Does the bowler check skip players with **0 wickets**? Yes: `p.wickets > 0` comes first.
- Is `NONE` printed when `bowl` is still nobody? Yes.
- Is the score `runs + 20 * wickets`, with the 20 on the wickets? Yes.
- Is the output built in one buffer, so `3·10^4` players and `1000` lines print fast? Yes.

In C++ the bests are **indices** into the vector (`-1` means nobody). In Java and Python they are references to the player objects (`null` / `None` means nobody). Both work the same way; an index is often easier to print while debugging.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

**Step 4 of Polya: look back.** Let's watch the code on the first sample, step by step: every time one of the three bests changes, and each printed line.

[[visual:cricket-team-pick-dry-run]]

### What is the time complexity?

Each player is read once and compared three times, so the time complexity is `O(n)` per tournament and `O(3·10^4)` for the whole input. The brute force is also `O(n)`, but with about six walks instead of one.

### What is the space complexity?

`O(n)` for the players of one tournament. The logic itself keeps only three references or indices. If we wanted, we could even drop the list and compare each player as we read it, for `O(1)` extra space.

### Interesting observations

- Three questions about the same list do not need three loops. One loop can carry several "best so far" values side by side, as long as each has its own rule.
- "Nobody" is a real value. Starting a best as nobody is cleaner than starting it as the first element, and it is the only correct start when some elements are not allowed to win.
- A struct turns "the runs of player `i`" and "the name of player `i`" into one thing, `players[i]`. Bugs where a name and a number come from different players become impossible.
- The tie rule and the loop direction work together: because we walk from the front and replace only on strictly better, the earliest best always survives.

### Common mistakes

- `>=` instead of `>`, so the last of equal players wins.
- Starting the bowler as the first player, so a 0-wicket player wins or `NONE` is never printed.
- Bests declared outside the tournament loop and never reset.
- Writing the score as `20 * runs + wickets`.
- Printing the best value instead of the name.
- Reading the three values into three separate arrays and then mixing up the indices.

### Edge cases our tests check

A one-player tournament with 0 runs and 0 wickets, tournaments where nobody takes a wicket, three-way ties for every award, ties between the first and the last player, one player winning all three awards, every award going to a different player, many tournaments that get weaker one after another (so leftover bests would win), the largest values, and `3·10^4` players in all.

### Entries for your mistake diary

Write these three lines in your own words, with today's date:

1. "First on a tie" means strict `>`.
2. A best that must pass a test starts as nobody, and the output checks for nobody.
3. Per-test state lives inside the per-test function.

Next time a problem says "first", "if there is none" or "t test cases", read your diary before you code.

### Interview follow-ups

- "Also print the runs, wickets and score of each winner." The bests are whole records, so the values are already there: print `bat.runs`, `bowl.wickets`, `allr.score()`.
- "Give the batsman award by runs, and on a tie by fewer wickets." Change one comparison into two: `runs` bigger, or `runs` equal and `wickets` smaller. Writing it as a small function `betterBatsman(a, b)` keeps the loop readable.
- "Print the top 3 batsmen." Now one best is not enough; keep the three best so far, or sort the players, which comes in S3.
- "The list is too big to store." Compare each player as it is read; nothing in the plan needs the list after the player is seen.

**Reflection links a new idea to an old one: the whole problem is the max-with-index loop from the arrays chapter, run three times at once over structs, with the tie rule, the "nobody" start and the per-test reset from this chapter's mistake diary.**
