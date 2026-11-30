## Problem

**Each player is a record: a name and a list of `k` scores, where `k` differs from player to player. Print the player with the best average and that average with exactly 2 digits after the point, rounded half up. Averages that are equal as fractions are a tie, and the first player wins it. Write `totalOf`, `bestPlayer` and `avgHundredths`.**

```text
Input                  Output
5                      Bhumi 80.50
Anmol 3 70 80 90
Bhumi 2 85 76
Charu 4 81 80 80 81
Daksh 1 80
Esha 2 90 70
```

The averages are `240 / 3 = 80`, `161 / 2 = 80.5`, `322 / 4 = 80.5`, `80 / 1 = 80` and `160 / 2 = 80`. Bhumi and Charu tie at exactly `80.5`, and Bhumi comes first.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide the code: how big is a total, what counts as a tie, and how exactly do we round?

Let's break the statement into its **key parts**:

- We get `n` **players**. Each player is **one record** with two fields: a `name` and a list of `scores`.
- Players have **different numbers of scores**. So we cannot compare totals; we must compare **averages**, `total / k`.
- An average is a **fraction**. Two averages are a tie when they are **equal as fractions**: `161 / 2` and `322 / 4` are the same number, `80.5`. This is important: the tie must be detected exactly.
- On a tie for the best, the player who comes **first** wins.
- We print the average with **exactly 2 digits** after the point, **rounded half up**: `0.125` becomes `0.13`.

Why not simply compare totals? Because the players did not play the same number of matches. In the sample, Anmol has the biggest total, `240`, but he needed `3` matches for it. Bhumi has only `161`, from just `2` matches, and that is a better rate. A total rewards playing more; an average rewards playing better. The statement asks for the average, so every comparison must involve both the total and the count.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct Player {
    string name;
    vector<int> scores;
};

long long totalOf(const Player& p);
int bestPlayer(const vector<Player>& players);
long long avgHundredths(const Player& p);
```

We don't know the bodies yet. But each function has one clear job. `totalOf` adds. `bestPlayer` is the topper loop, with a new way to say "better". `avgHundredths` turns one player's average into a whole number of hundredths, like `8050` for `80.50`, so that `main` can print it without any floating point.

### Questions about the list

- Can the list be empty? **No**. There is at least `1` player.
- How many players? **Up to 1000.**
- How many scores in all? **Up to 10^5**, shared among the players.
- Is the list sorted in any way? **No**.

### Questions about the fields

- Can a player have no scores? **No**. `k ≥ 1`, so we never divide by `0`.
- Can a score be `0`? **Yes**. Scores go from `0` to `10^6`.
- How big can a total be? **Up to 10^5 × 10^6 = 10^11**. That is far above `2^31 - 1`, so a total must be `long long` in C++ and `long` in Java. One score still fits in an `int`.
- Can a name repeat? **Yes**, it does not matter: we print whatever name the winner has.

> **Note:** Before you pick a type, multiply the biggest count by the biggest value. One player can hold almost all `10^5` scores, each up to `10^6`.

### Questions about the output

- One line: the name, one space, the average.
- The average always has exactly 2 digits after the point: `80.50`, not `80.5`; `0.05`, not `0.5`.
- Rounding is **half up**: exactly halfway goes up. `0.125` is `0.13`, `999999.995` is `1000000.00`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
P 1 7, Q 2 7 8   ->  Q 7.50
```

**Why this example?** Q's average `7.5` is bigger than P's `7`. But with integer division `15 / 2 = 7`, the two look equal, and the first player, P, would stay. It shows that the averages must be compared **exactly**.

```text
R 2 3 4, S 1 3, T 4 4 3 4 3   ->  R 3.50
```

**Why this example?** R has `7 / 2` and T has `14 / 4`: both are exactly `3.5`, with different `k`. It is a true tie, so the first one, R, wins.

```text
Farid 9 1 0 0 0 0 0 0 0 0, Gita 8 1 0 0 0 0 0 0 0, Hari 2 0 0   ->  Gita 0.13
```

**Why this example?** Gita's average is `1 / 8 = 0.125`, exactly halfway between `0.12` and `0.13`. It checks the rounding rule.

```text
Anmol 80, Bhumi 80.5, Charu 80.5, Daksh 80, Esha 80   ->  Bhumi 80.50
```

**Why this example?** It is the first sample. It has a strict improvement (Bhumi over Anmol), an exact tie with a different `k` (Charu), and two averages just below the best. With integer division all five look like `80`. We will use it for the hand run.

Some observations:

- We must look at **every** score of **every** player, so we cannot beat `O(S)`, where `S` is the total number of scores.
- Comparing averages is comparing **fractions**. Division with whole numbers throws away the part after the point; division with `double` gives a value that may be rounded.
- The winner is a **running best**: keep the index of the best player so far, and move only on strictly better.

How fast must it be? There are at most `10^5` scores in all and at most `1000` players. Any plan that reads every score a fixed number of times is about `10^5` steps, which is instant. So speed is not the hard part here; **exactness** is. The real work is to compare and round without losing anything. That is a useful shift: the constraints tell us that the challenge is correctness, not time.

### Brute force

The most direct idea is to compute each average as a number with a point and compare those. In Python we can even keep averages as exact fractions:

```python
from fractions import Fraction
avgs = [Fraction(sum(p.scores), len(p.scores)) for p in players]
top = max(avgs)
b = avgs.index(top)
```

This is correct: a `Fraction` is exact, equal fractions compare equal, and `index` returns the first one. Our `brute.py` checks the answers this way. But C++ and Java have no fraction type built in. And the obvious replacement, `double`, brings its own traps.

Let's try `double` and see what goes wrong. A first try often looks like this:

```cpp
double a = (double)totalOf(players[i]) / players[i].scores.size();
double b = (double)totalOf(players[best]) / players[best].scores.size();
if (a >= b) best = i;
```

On the first sample, Charu's `322 / 4` and Bhumi's `161 / 2` are both exactly `80.5` as doubles, so `>=` moves `best` to Charu. **But that is a wrong answer!** The tie belongs to the first player. Changing `>=` to `>` fixes this example. Still, every comparison now depends on how a division was rounded, and for other numbers two different fractions can come out close enough that we have to think hard about whether they stay apart. **Lesson: when the inputs are whole numbers, try to keep the whole comparison in whole numbers.**

### Optimal

Let's remove the division from the comparison. For player `i` with total `cur` and `k` scores, and the best so far with total `bestTotal` and `bk` scores:

```text
cur / k  >  bestTotal / bk
```

Both `k` and `bk` are positive, so we can multiply both sides by `k · bk` without changing the direction of `>`:

```text
cur * bk  >  bestTotal * k
```

Now there is no division at all. Is it safe? `cur` is at most `10^11` and `bk` is at most `10^5`, so a product is at most `10^16`, well below the `long long` limit of about `9.2·10^18`. Equal fractions give **exactly** equal products: `161 × 4 = 644 = 322 × 2`. So with strict `>`, a tie never moves `best`, and the first player stays.

> **Note:** Cross-multiplying keeps the direction of `>` only because both counts are positive. If a denominator could be negative, the inequality would flip. Always check the sign before you multiply both sides.

```python
def best_player(players):
    best = 0
    best_total = total_of(players[0])
    for i in range(1, len(players)):
        cur = total_of(players[i])
        k = len(players[i].scores)
        bk = len(players[best].scores)
        if cur * bk > best_total * k:
            best = i
            best_total = cur
    return best
```

Notice that we keep `best_total` next to `best`. A first version often calls `total_of(players[best])` inside the loop. That gives the right answer, but if the best player has `99000` scores and stays best for `999` more players, we add those `99000` scores `999` times: about `10^8` additions, too slow in Python. Keeping the best total costs one variable and makes the whole function `O(S)`.

Now the rounding. We want the average times `100`, rounded half up:

```text
h = floor(100 * total / k + 1/2)
```

Put it over one denominator, `2k`:

```text
100 * total / k + 1/2  =  (200 * total + k) / (2 * k)
```

So `h = (200 * total + k) / (2 * k)` with **integer** division, which floors for non-negative numbers. Let's check it on our examples:

- `1 / 8`: `(200 + 8) / 16 = 208 / 16 = 13`. Printed `0.13`. Correct: half goes up.
- `2 / 3`: `(400 + 3) / 6 = 403 / 6 = 67`. Printed `0.67`.
- `161 / 2`: `(32200 + 2) / 4 = 32202 / 4 = 8050`. Printed `80.50`.
- `199999999 / 200`, which is `999999.995`: `(39999999800 + 200) / 400 = 100000000`. Printed `1000000.00`. The rounding carries into the whole part, and the formula handles it with no special case.

To print `h`, the whole part is `h / 100` and the two digits are `h % 100`, with a leading `0` when it is below `10`: `13` prints `0.13`, `5` prints `0.05`.

Why the padding? If we printed `h % 100` as it is, `5` would come out as `0.5`, which reads as fifty hundredths, ten times too much. The output must always show two digits after the point, so a value below `10` gets a `0` in front.

```python
def avg_hundredths(p):
    k = len(p.scores)
    return (200 * total_of(p) + k) // (2 * k)
```

Let's run `bestPlayer` by hand on the first sample, starting from index `0`:

- `best = 0`: Anmol, `bestTotal = 240`, `bk = 3`.
- `i = 1`: Bhumi, `cur = 161`, `k = 2`. Is `161 × 3 = 483 > 240 × 2 = 480`? Yes. `best = 1`, `bestTotal = 161`.
- `i = 2`: Charu, `cur = 322`, `k = 4`, now `bk = 2`. Is `322 × 2 = 644 > 161 × 4 = 644`? No, they are equal: a tie. `best` stays `1`.
- `i = 3`: Daksh, `cur = 80`, `k = 1`. Is `80 × 2 = 160 > 161 × 1 = 161`? No.
- `i = 4`: Esha, `cur = 160`, `k = 2`. Is `160 × 2 = 320 > 161 × 2 = 322`? No.
- `bestPlayer` returns `1`. `avgHundredths` gives `8050`, and we print `Bhumi 80.50`.

Two more wrong turns are worth seeing.

**Wrong turn: integer division.** Writing `total / k` with two integers gives `80` for every player in the first sample, so the loop never moves and prints Anmol. **Lesson: integer division is a floor, and a floor hides exactly the differences we are looking for.**

**Wrong turn: float rounding.** Computing `avg = total / k` as a float and printing `round(avg * 100)` looks fine. But Python's `round` sends an exact half to the **even** neighbour, so `12.5` becomes `12` and `0.125` prints `0.12`. Worse, `29 / 200 * 100` is `14.499999999999998` as a double, so `0.145` prints `0.14` even with a round-half-up function. **Lesson: when a rule says "half up" exactly, compute it with whole numbers.**

Let's recap:

1. Totals in 64 bits, because one total can reach `10^11`.
2. Compare `a / k` with `b / m` as `a * m` against `b * k`: exact, no division, ties detected.
3. Round with `(200 * total + k) / (2 * k)` and print the hundredths with two digits.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every total `long long` / `long`, and are the products computed in that type too? Yes: in C++, `cur * bk` with `cur` a `long long` is done in `long long`.
- Is the comparison strict `>`, so a tie keeps the first player? Yes.
- Do we update `bestTotal` together with `best`? Yes, or the next comparison uses the old player's total.
- Is the rounding `(200 * total + k) / (2 * k)`, not `100 * total / k`? Yes.
- Does the print pad the cents to two digits, so `5` prints as `05`? Yes.
- In JavaScript, a product can pass `2^53`, so the comparison uses `BigInt`. Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each player's total and count, the two products, the move of `best`, and the printed line.

[[visual:best-average-dry-run]]

### What is the time complexity?

`totalOf` is called once per player in `bestPlayer`, so all of them together touch every score once: `O(S)`, where `S ≤ 10^5` is the total number of scores. Each comparison is `O(1)`. `avgHundredths` adds one player's scores once more. The time complexity is `O(S)`, and reading the input is also `O(S)`.

### What is the space complexity?

The records hold all the scores, `O(S)`. The functions need only `O(1)` extra: an index, a total, two counts.

### Interesting observations

- Cross-multiplying turns a fraction comparison into a whole-number comparison, as long as the denominators are positive and the products fit.
- Exact comparison makes the tie rule easy: equal fractions give equal products, and strict `>` does the rest.
- The rounding formula is the same trick as rounding `a / b` to the nearest whole number with `(2a + b) / (2b)`, here with `a = 100 · total`.
- Keeping the hundredths as one integer means the decimal point exists only when we print.

### Common mistakes

- Integer division of the averages, so close averages look equal.
- Comparing `double` averages with `>=`, so the last of tied players wins.
- An `int` total, which wraps past `2^31 - 1` once a player has about `2148` scores of `10^6`.
- Rounding with floats, which breaks exact halves like `0.125` and near-halves like `0.145`.
- Printing `80.5` or `0.5` instead of `80.50` and `0.05`.
- Calling `totalOf` for the best player inside the loop, which can make the code `O(n · S)`.

### Edge cases our tests check

One player, every average `0`, `7.5` against `7`, a tie of equal fractions with different `k`, `0.125`, `2 / 3`, `0.145`, `999999.995` carrying to `1000000.00`, a player whose total passes `2^31 - 1`, `1000` players with `99000` scores, and many averages that differ only after the point.

### Interview follow-ups

- "Print the average with 3 digits." Use `2000 * total + k` over `2 * k` and pad to three digits; check that the products still fit.
- "Ignore each player's lowest score." Keep the minimum while you add, subtract it, and use `k - 1`, and ask what happens when `k = 1`.
- "Rank all the players by average." Use the same cross-multiplied test as the comparison of a sort, which you will meet in the next stage.
- "Scores can be negative." The comparison still works, because the counts stay positive. But integer division of a negative number rounds toward `0` in C++ and Java and toward minus infinity in Python, so the rounding formula needs extra care for negative totals.

**Reflection links a new idea to an old one: finding the best average is the same topper loop as always, and the new part is only the meaning of "better", written as `cur * bk > bestTotal * k` so that whole numbers do all the work.**
