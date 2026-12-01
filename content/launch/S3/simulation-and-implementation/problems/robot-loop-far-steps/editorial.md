## Problem

**A robot repeats a string of moves forever. Print its cell after each of `q` step counts `k` (up to 10^18), and the first moment it stands on the dock cell, or -1 if it never does.**

```
Input:
3 5
RRU
0
1
4
7
1000000000000000000
6 3

Output:
0 0
1 0
3 1
5 2
666666666666666667 333333333333333333
9
```

The robot starts on `(0, 0)`. The string `RRU` moves it right, right, up, and then the string starts again. After 0 steps it is still home. After 1 step it is on `(1, 0)`. After 4 steps it has done 1 full pass, which moves it by `(2, 1)`, and 1 more letter `R`, so it stands on `(3, 1)`. After 10^18 steps it has done 333333333333333333 full passes and 1 more letter. The dock `(6, 3)` is reached after exactly 3 passes, at time 9.

This is a simulation problem where the literal simulation is far too slow. The statement tells us exactly what happens at every step. Our job is to keep that meaning, but jump over the repeated part. We will see that a full pass of the string is the unit of repetition, and that the whole problem lives inside 1 pass plus a count of passes.

## Understand The Problem

Let's not jump to code. First let's write the rules of the statement as a checklist. Every line below is something the code must get right.

1. The robot starts on the cell `(0, 0)` at time 0.
2. `U` adds 1 to `y`, `D` takes 1 from `y`, `R` adds 1 to `x`, and `L` takes 1 from `x`.
3. Step 1 runs the first letter, step 2 the second letter, and so on. After the last letter, the next step runs the first letter again. So step `t` runs the letter at index `(t - 1) mod m`, counting from 0.
4. A question `k` asks for the cell **after** `k` steps. `k = 0` means no step at all, so the answer is `(0, 0)`.
5. The dock question asks for the smallest time `t ≥ 0` at which the robot is on the dock cell. Time 0 counts: if the dock is `(0, 0)`, the answer is 0.
6. If the robot never stands on the dock, print -1.

> **Note:** Rule 3 is where most off-by-one bugs come from. "Step `t`" counts from 1, but string indices count from 0. Write the rule down once, as `(t - 1) mod m`, and then never think about it again.

### Questions about the input

- How long is the string? **From 1 to 10^5 letters.** A loop over the string is fine. A loop over the string for every question is 10^5 · 2 · 10^4 = 2 · 10^9 steps, which is too slow.
- How many questions? **From 1 to 2 · 10^4.** Each one must be answered in about O(1).
- How big is `k`? **From 0 to 10^18.** It needs `long long` in C++ and `long` in Java. Walking 10^18 steps is out of the question: even 10^9 simple steps take about a second.
- How far is the dock? **Each coordinate is between -10^12 and 10^12.** That is a 64-bit value too, and so is the answer time.

### Questions about the output

- How many lines? **`q + 1`.** First `q` lines with 2 numbers `x y`, then 1 line with the dock time.
- How big can a coordinate get? After 10^18 steps of a string made only of `L`, the robot is on `(-1000000000000000000, 0)`. That still fits in a signed 64-bit integer, whose limit is about 9.2 · 10^18.
- Is the output unique? **Yes.** The robot's walk is fixed by the string, and "the smallest time" is a single number.

### The state

What do we need to remember? Not the whole walk. We need:

- `px[i]` and `py[i]`: the cell after the first `i` letters, for `i` from 0 to `m`. So `px[0] = py[0] = 0`.
- `dx = px[m]` and `dy = py[m]`: the shift of 1 full pass.

That is all. The rest of this editorial explains why these `2m + 2` numbers answer every question.

## Coming Up With The Solution

Let's work small cases by hand and see what happens.

**Example 1:** the sample above, string `RRU`.

The prefix cells are `(0, 0)`, `(1, 0)`, `(2, 0)` and `(2, 1)`. So 1 pass shifts the robot by `(2, 1)`.

| `k` | full passes | extra letters | cell |
|---|---|---|---|
| 0 | 0 | 0 | `(0, 0)` |
| 1 | 0 | 1 | `(1, 0)` |
| 4 | 1 | 1 | `(2, 1) + (1, 0) = (3, 1)` |
| 7 | 2 | 1 | `(4, 2) + (1, 0) = (5, 2)` |

**Why this example?** It shows the 2 parts of every answer: the full passes and the extra letters. `k = 0` checks that "after 0 steps" means home. `k = 4` and `k = 7` have the same extra letter, so their cells differ by exactly 1 pass. And `k = 10^18` is far beyond any walk.

**Example 2:** string `URDL`, dock `(1, 1)`.

The prefix cells are `(0, 0)`, `(0, 1)`, `(1, 1)`, `(1, 0)` and `(0, 0)` again. A full pass brings the robot back home. So the robot visits only 4 cells, forever. After 2 steps it is on `(1, 1)`, so the dock time is 2. After 5 steps it is on `(0, 1)`. And since 10^18 is a multiple of 4, after 10^18 steps it is home again.

**Why this example?** The shift is `(0, 0)`. Then the robot never leaves the first pass's cells. A dock outside those 4 cells is never reached, and every formula that divides by the shift must treat this case on its own.

**Example 3:** string `RLR`, dock `(-2, 0)`.

The prefix cells are `(0, 0)`, `(1, 0)` and `(0, 0)`, and the shift is `(1, 0)`. Every pass moves the robot 1 cell to the right. After 2 · 10^12 steps it has done 666666666666 passes and 2 more letters, so it is on `(666666666666, 0)`. The dock is at `x = -2`, to the left of every cell the robot will ever visit. The answer is -1.

**Why this example?** The dock is on the robot's line, and the arithmetic "almost" works: from the prefix cell `(0, 0)`, the dock is exactly -2 passes away. A negative number of passes means "2 passes before the start", which never happened. A solution that forgets to check the sign prints a negative time.

**Example 4:** string `RRUL`, dock `(3, 2)`.

The prefix cells are `(0, 0)`, `(1, 0)`, `(2, 0)` and `(2, 1)`, and the shift is `(1, 1)`. The robot reaches the dock in 2 different ways. From prefix 1, the cell `(1, 0)`, it needs 2 passes: `(1, 0) + 2 · (1, 1) = (3, 2)`, at time `2 · 4 + 1 = 9`. From prefix 3, the cell `(2, 1)`, it needs only 1 pass: `(2, 1) + (1, 1) = (3, 2)`, at time `1 · 4 + 3 = 7`. The answer is 7.

**Why this example?** The first prefix that works is not the best one. We must check every prefix and keep the smallest time.

What do we notice?

- **The walk is made of copies of 1 pass.** Each pass is the same path, moved by the shift `(dx, dy)`.
- **Any time `t` splits into passes and extra letters:** `t = j · m + i`, with `j = t / m` and `i = t mod m`, so `0 ≤ i < m`.
- **The cell at time `t` is `(px[i] + j · dx, py[i] + j · dy)`.** The `j` full passes add `j` shifts, and the `i` extra letters are the start of the next pass.

### Brute force

Do exactly what the statement says, 1 step at a time:

```
x = y = 0
for t = 0, 1, 2, ..., k - 1:
    apply letter s[t mod m] to (x, y)
print x, y
```

For the dock, walk the robot from time 0 and stop when it stands on the dock.

Why is it correct? It is the statement itself. The letter for step `t + 1` is `s[t mod m]`, by rule 3.

How fast is it? A question costs `k` steps. With `k = 10^18`, that is 10^18 steps. At 10^9 steps per second, it is about 30 years. Even a single large question makes it useless.

The dock walk has a worse problem: when does it stop if the robot never reaches the dock? We need a bound. Suppose the robot reaches the dock at time `t = j · m + i`, and suppose `dx` is not 0. Then `x = px[i] + j · dx`, so `j · |dx| = |x - px[i]| ≤ |x| + m`, because a prefix cell is at most `m` steps from home. Since `|dx| ≥ 1`, we get `j ≤ |x| + m`. The same holds with `y` when `dy` is not 0. So if the dock is reached at all, it is reached before time `(max(|x|, |y|) + m + 1) · m`. If the shift is `(0, 0)`, the robot only revisits the first `m` cells, so `m` steps are enough.

That bound makes a correct brute force for small tests. Our checker uses it: it counts how often each letter has run for the position questions, and walks step by step for the dock. For a dock at 10^12 and `m = 10^5`, though, the bound is about 10^17 steps.

### Optimal

We use the 3 observations directly.

**Part 1: the position after `k` steps.** Split `k` into full passes and extra letters:

```
loops = k / m       (integer division)
r     = k mod m
cell  = (loops · dx + px[r], loops · dy + py[r])
```

Why is it correct? By rule 3, steps `1` to `loops · m` run the string exactly `loops` times, so they move the robot by `loops` shifts. Steps `loops · m + 1` to `k` run the letters at indices `0` to `r - 1`, the first `r` letters of a fresh pass. They move the robot by `(px[r], py[r])`. Adding the 2 moves gives the cell.

Each question now costs O(1): 1 division, 1 remainder, 2 multiplications and 2 additions.

> **Note:** `px[r]` is the cell after the first `r` letters, so `px` has `m + 1` entries, with `px[0] = 0`. This "exclusive" prefix is what makes `k mod m = 0` work: the answer is then `loops` shifts and nothing more.

**Part 2: the first visit to the dock.** Every time `t ≥ 0` is `j · m + i` for exactly 1 pair with `j ≥ 0` and `0 ≤ i < m`. So we try every `i`, which means every prefix of the string, and ask: is there a number of passes `j ≥ 0` with

```
px[i] + j · dx = x    and    py[i] + j · dy = y ?
```

Let `ox = x - px[i]` and `oy = y - py[i]`, the gap from the prefix cell to the dock. We need `j · dx = ox` and `j · dy = oy`. There are 3 cases.

- **The shift is `(0, 0)`.** Then `j` does not matter. The prefix works with `j = 0` exactly when the gap is `(0, 0)`.
- **`dx` is not 0.** Then `j` is forced: `j = ox / dx`. It must be a whole number, so `ox mod dx` must be 0. It must be at least 0. And it must also fit the other coordinate: `oy = j · dy`.
- **`dx` is 0 but `dy` is not.** Then `ox` must be 0, `oy mod dy` must be 0, and `j = oy / dy` must be at least 0.

If a prefix `i` works with `j` passes, the time is `j · m + i`. We keep the smallest over all `i`. If no prefix works, the answer is -1.

Why is the smallest such time the answer? Every time `t ≥ 0` matches exactly 1 pair `(j, i)`, and for each `i` there is at most 1 working `j`. So the list of "times when the robot is on the dock" is exactly the set of times we compute, and we take its minimum.

Let's run Example 4, string `RRUL` with shift `(1, 1)` and dock `(3, 2)`:

| `i` | prefix cell | gap `(ox, oy)` | `j = ox / dx` | `oy = j · dy`? | time |
|---|---|---|---|---|---|
| 0 | `(0, 0)` | `(3, 2)` | 3 | 2 vs 3, no | - |
| 1 | `(1, 0)` | `(2, 2)` | 2 | 2 vs 2, yes | 9 |
| 2 | `(2, 0)` | `(1, 2)` | 1 | 2 vs 1, no | - |
| 3 | `(2, 1)` | `(1, 1)` | 1 | 1 vs 1, yes | 7 |

The smallest time is 7.

**Why not just compare `j` first?** Within 1 prefix, the time grows with `j`. Across prefixes, a smaller `j` always wins, because a whole pass is `m` steps and the `i` part is smaller than `m`. So "smallest `j`, then smallest `i`" gives the same answer as "smallest `j · m + i`". Computing the time and taking the minimum is simpler and needs no argument.

We write the check as a small helper with a clear name, `loopsTo(ox, oy, dx, dy)`, which returns the number of passes or -1. The main loop then reads like the sentence "try every prefix, keep the earliest time".

**How big can the answer be?** With `dx` not 0, `j ≤ |x| + m ≤ 10^12 + 10^5`, so `j · m + i` is at most about 10^17. It fits in 64 bits with room to spare. The same holds for `dy`.

### The overflow trap: passes in an `int`

`k` is a `long long`, so most people write `k / m` without a second thought. But where does the result go?

```cpp
int loops = k / m;          // wrong
long long loops = k / m;    // right
```

With `m = 3` and `k = 10^18`, the number of passes is 333333333333333333. That is far beyond 2147483647, the largest `int`. C++ converts the value to `int` without a word and keeps only the low 32 bits. Then `loops * dx` is a nonsense number, and so is the printed cell. The program does not crash. It prints a wrong cell for every large `k`.

In Java, `int loops = k / m;` does not compile, because Java refuses to narrow a `long` silently. You would have to write `(int)(k / m)`. That cast is easy to spot in a review, so the bug is much rarer in Java. In both languages, keep `loops`, `dx`, `dy`, the prefix cells and the dock time in 64-bit types.

> **Note:** The remainder `k mod m` is less than `m`, so it fits in an `int` and can index the prefix arrays. The quotient `k / m` has no such bound. Before you choose a type, ask "how big can this value get?" for every variable, not just for the input.

Is `loops · dx` itself safe? `|dx| ≤ m`, so `|loops · dx| ≤ (k / m) · m ≤ k ≤ 10^18`. Adding `px[r]`, at most 10^5 in size, keeps it well below 9.2 · 10^18.

### The off-by-one trap: an inclusive prefix

Another natural way to build the prefix array is "inclusive": `pre[i]` = the cell after letters `0` to `i`. It has `m` entries, and `pre[m - 1]` is the shift. If we then read `pre[r]` as "the cell after `r` letters", every answer is 1 letter too far. For `k = 4` and the string `RRU`, it prints `(2, 1) + (2, 0) = (4, 1)` instead of `(3, 1)`. For `k = 3` the remainder is 0, which should add nothing, but `pre[0]` is the cell after the first letter. So it prints `(2, 1) + (1, 0) = (3, 1)` instead of `(2, 1)`.

**But this gives the wrong answer!** On sample 1 it prints `(1, 0)` for `k = 0`, a step the robot never took. The fix is the exclusive prefix with `m + 1` entries and `px[0] = 0`. Then `px[r]` means "after `r` letters", for every `r` from 0 to `m`.

### The sign trap: passes that never happened

In Example 3, the prefix cell `(0, 0)` and the dock `(-2, 0)` differ by `-2` shifts of `(1, 0)`. The division gives `j = -2` with no remainder. If we forget the condition `j ≥ 0`, we accept a time of `-2 · 3 + 0 = -6`. The best time then becomes negative, which the statement never allows.

Division in C++ and Java rounds toward zero, so `-3 / 2` is `-1` and `-3 % 2` is `-1`. That is fine here: we only divide when the remainder is 0, and then the division is exact in every language. Python's `//` rounds down, but again, an exact division gives the same answer.

### The tempting wrong turns

**Wrong turn 1: simulate every step.** It is the statement, word for word, and it is correct. It needs 10^18 steps for 1 large question.

**Wrong turn 2: `int loops = k / m;` in C++.** The quotient reaches 10^18 / `m` and is cut to 32 bits. Every large question prints a wrong cell.

**Wrong turn 3: the inclusive prefix read as exclusive.** Every remainder is off by 1 letter, and `k = 0` already fails.

**Wrong turn 4: no check of `j ≥ 0`.** A dock "behind" the robot's drift gives a negative time instead of -1.

**Wrong turn 5: check only the first pass.** "If the dock is not on the first pass, it is never reached" is true only when the shift is `(0, 0)`. With `RU`, the dock `(3, 3)` is reached after exactly 3 passes, at time 6.

**Wrong turn 6: stop at the first prefix that works.** Example 4 shows that prefix 1 gives time 9, but prefix 3 gives 7.

## Writing The Solution

The plan is clear. Sanity checks first:

- Does `px` have `m + 1` entries, with `px[0] = py[0] = 0`?
- Are `k`, `loops`, `dx`, `dy`, the coordinates and the dock time all 64-bit?
- Is the remainder `k mod m` used as the number of extra letters, not one more?
- Does the dock check handle the shift `(0, 0)` on its own, before any division?
- Does it check that the division is exact and that `j ≥ 0`?
- Does it keep the smallest time over all prefixes, and print -1 when none works?
- Is all output built once and printed at the end?

[[code-tabs]]

The C++ and Java code match line by line. Both build the prefix arrays in 1 loop over the string, answer each question with 1 division and 1 remainder, and call the helper `loopsTo` for every prefix. C++ collects the output in a `string`, and Java in a `StringBuilder`. Java reads each `k` with `Long.parseLong`, because 10^18 does not fit in an `int`.

In JavaScript, a `Number` is exact only up to 2^53, about 9 · 10^15. `k = 10^18` and the final coordinates are beyond that, so the reference reads `k` with `BigInt(...)` and does the arithmetic of passes in `BigInt`. The prefix cells stay small `Number` values and are converted when they are added. Python's integers never overflow, so its code is the plain formula. C uses `long long` and `%lld` everywhere.

## Testing / Reflection

Let's run the Python reference on a small input: the string `RRUL`, the questions `k = 3` and `k = 9`, and the dock `(3, 2)`.

[[visual:robot-loop-dry-run]]

The shift of `RRUL` is `(1, 1)`. For `k = 3` there are 0 passes and 3 extra letters, so the cell is `(2, 1)`. For `k = 9` there are 2 passes and 1 extra letter, so the cell is `(2, 2) + (1, 0) = (3, 2)`. Then the dock loop tries the 4 prefixes. Prefix 1 needs 2 passes, time 9. Prefix 3 needs 1 pass, time 7. The other 2 prefixes do not fit. The printed time is 7.

**Time complexity:** O(m + q). Building the prefix arrays is 1 pass over the string, each question is O(1), and the dock check is 1 more pass over the prefixes. That is about 1.2 · 10^5 simple steps for the largest test. The literal simulation is O(k) per question, up to 10^18.

**Space complexity:** O(m) for the 2 prefix arrays, plus the output.

Interesting observations:

- **A repeated process is a pass plus a remainder.** Whenever the rules repeat with period `m`, write the time as `j · m + i`. Most "simulate for a very long time" problems start with that split.
- **The prefix array should be exclusive.** With `m + 1` entries and a 0 at the front, "after `r` letters" is `px[r]` for every `r`, including 0 and `m`.
- **Every division needs 3 questions:** is the divisor 0, is the division exact, and is the result in range? The dock check is just those 3 questions, asked carefully.
- **A trivial case can need its own branch.** A shift of `(0, 0)` makes the robot walk in a closed loop, and no division by the shift is possible.

How we tested it:

- The brute force counted each letter for the position questions and walked the robot step by step for the dock, within the bound from the brute force section. It checked every small test.
- Strings with shift `(0, 0)`, with only `R` and `L`, and with only `U` and `D` test every branch of the helper, including `dx = 0` with `dy` not 0.
- Docks "behind" the drift, docks reached only after several passes, and docks reached from 2 different prefixes test the sign check, the "first pass only" mistake and the minimum.
- `k = 0`, `k` a multiple of `m`, and `k = 10^18` with `m = 1` test the remainder and the 64-bit types.
- Docks near 10^12 away make the answer time about 10^17.
- Large tests with `m = 10^5` and `q = 2 · 10^4` check the speed.

Common mistakes:

- Walking `k` steps one by one.
- `int loops = k / m;` in C++.
- An inclusive prefix read as an exclusive one, or `pre[r + 1]` with the wrong array.
- Dividing by `dx` when it is 0.
- Accepting `j < 0`, or a division with a remainder.
- Stopping at the first prefix that reaches the dock.
- `Number` instead of `BigInt` in JavaScript.

Related problems in this chapter: `state-cycle-shortcut` (a process that repeats only after a tail, so the jump needs the start of the cycle) and `paint-robot-cells` (a robot walk where the visited cells matter, simulated step by step).

Interview follow-ups:

- **What if there were many docks?** Run the dock loop for each of them. With `d` docks that is O(d · m). To do better, group the prefixes by the line they lie on. 2 cells lie on the same line of the shift when `x · dy - y · dx` is the same. Then each dock needs 1 lookup and 1 binary search.
- **What if the grid were a torus of size `W × H`, with wrapping edges?** The position is the same formula taken mod `W` and mod `H`. Compute `loops mod W` before multiplying, so the products stay small.
- **How many different cells does the robot visit in the first `k` steps?** If the shift is `(0, 0)`, it is the number of distinct prefix cells. Otherwise, prefixes on the same line overlap after a few passes, and counting needs the grouping idea above.

**Revision card:** cell after `k` steps = `(k / m) · (dx, dy) + (px[k mod m], py[k mod m])` with an exclusive prefix of `m + 1` cells; the passes `k / m` are 64-bit, never an `int`; the dock is reached at `t = j · m + i` when `j · (dx, dy)` equals the gap from prefix `i`, with the shift `(0, 0)` handled first, an exact division and `j ≥ 0`; take the smallest time over all prefixes, else -1; O(m + q).

**Split the time into full passes and extra letters, and a robot walking for 10^18 steps becomes 1 pass of the string plus a multiplication.**
