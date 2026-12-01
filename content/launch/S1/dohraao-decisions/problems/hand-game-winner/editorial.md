## Problem

**2 players each show a move: `R` (stone), `P` (paper) or `S` (scissors). Stone breaks scissors, paper covers stone, scissors cut paper. Print `FIRST` if the first move wins, `SECOND` if the second wins, and `DRAW` if the moves are the same.**

```text
Input:  S P
Output: FIRST
```

Everyone has played this game, so the rules feel easy. There are 9 possible pairs and 3 answers. The task is to sort those 9 pairs into 3 groups with as few conditions as possible, and without leaving any pair in the wrong group.

## Understand The Problem

**Input.** One line with 2 letters, `a` and `b`. The starter has already read them. In C, C++ and Java they are `char` values; in Python and JavaScript they are 1-letter strings.

- Can both moves be the same? **Yes.** `R R`, `P P` and `S S` are all allowed, and each is a draw.
- Are the letters always capital? **Yes.** Only `R`, `P` and `S` appear.
- Does the order matter? **Yes.** `R S` is a win for the first player, but `S R` is a win for the second.

**Output.** One word: `FIRST`, `SECOND` or `DRAW`.

**Process.** Check for a draw. If it is not a draw, check whether the first move beats the second. If it does not, the second move must win.

> **Note:** When the moves differ, exactly one player wins. There is no fourth result. So once we know it is not a draw and the first player did not win, we do not need to test anything for `SECOND`: it is simply the `else`.

## Coming Up With The Solution

Let us play a few rounds by hand.

**Example 1:** `R P` → `SECOND`

Why this example? It is the first sample. The moves differ. Paper covers stone, so the second player wins. Notice that the winning pair here is `P R`, but in the input it appears as `R P`, the other way round. Reading the table the wrong way is the easiest mistake in this problem.

**Example 2:** `S P` → `FIRST`

Why this example? It is the second sample. Scissors cut paper, and the scissors are in the first position, so `FIRST`. If your code has the paper-scissors pair reversed, this sample catches it at once.

**Example 3:** `R R` → `DRAW`

Why this example? Equal moves are the case people forget. `R R` is not in the winning table at all. If the code checks only "does the first move win?" and puts everything else in `else`, a draw comes out as `SECOND`.

**Example 4:** `S R` → `SECOND`

Why this example? Stone breaks scissors, and the stone is the second move. Together with `R S` → `FIRST`, it shows that swapping the 2 letters swaps the answer, unless the moves are equal.

Here is the whole game as a table: rows are the first move, columns the second.

| a \ b | R | P | S |
|---|---|---|---|
| R | DRAW | SECOND | FIRST |
| P | FIRST | DRAW | SECOND |
| S | SECOND | FIRST | DRAW |

**Observations.**

- The 3 draws sit on the diagonal: `a == b`. One comparison catches all of them.
- Out of the other 6 pairs, exactly 3 are wins for the first player: `R S`, `P R`, `S P`. These are the 3 rows of the rule table in the statement.
- The last 3 pairs are wins for the second player. We never have to list them.

So the decision is an `else-if` ladder with 3 rungs: draw, first wins, otherwise second wins. Order matters: the draw rung must come first, so that equal moves never reach the other rungs.

### Brute force

Copy the 3 × 3 table above into the program, all 9 pairs, and look up the given pair:

```text
table ← {
  (R,R): DRAW,   (R,P): SECOND, (R,S): FIRST,
  (P,R): FIRST,  (P,P): DRAW,   (P,S): SECOND,
  (S,R): SECOND, (S,P): FIRST,  (S,S): DRAW
}
PRINT table[(a, b)]
```

It is very literal: nothing is worked out, every pair is written by hand. That makes it a good checker, because it does not share any logic with the ladder. But 9 entries is 9 chances for a typo, and the ladder needs only 4 small comparisons.

### Optimal

```text
READ a, b
IF a = b THEN
    ans ← "DRAW"
ELSE IF (a = R AND b = S) OR (a = P AND b = R) OR (a = S AND b = P) THEN
    ans ← "FIRST"
ELSE
    ans ← "SECOND"
PRINT ans
```

Each winning pair is an `&&` of 2 tests, and the 3 pairs are joined with `||`. The brackets around each pair are not strictly needed, since `&&` is done before `||`, but they make the meaning plain.

A `switch` also works. Switch on the first move, and in each case test the one move it beats. For example, in `case 'R'` the first player wins only if `b == 'S'`. Each case must end with `break`.

**A wrong turn: one pair reversed.** Writing `(a == 'P' && b == 'S')` instead of `(a == 'S' && b == 'P')` says paper beats scissors. The sample `S P` then prints `SECOND`. When you type a winning pair, say the rule aloud: "scissors cut paper", so `S` first, then `P`.

**Another wrong turn: no draw rung.** Without `a == b` first, `R R` is not a winning pair, so it falls into `else` and prints `SECOND`.

**A third wrong turn: `switch` with no `break`.** In C, C++ and Java, a case without `break` falls through into the next case. For `R S`, the `R` case sets `FIRST`, then the `P` and `S` cases run too and overwrite it with `SECOND`.

> **Note:** In Java, `==` on 2 `String` values asks "are these the same object?", not "do they have the same letters?". Strings read from input are new objects, so `a == "R"` is false even when `a` holds `R`. Use `char` values, as the starter does, or `a.equals("R")`.

## Writing The Solution

Check these before you submit:

- Does the draw test `a == b` come first?
- Are the 3 winning pairs exactly `R S`, `P R` and `S P`, in that order inside each pair?
- Is `SECOND` the plain `else`, with no test of its own?
- If you use `switch`, does every case end with `break`?
- In Java, do you compare `char` values, or use `equals` for strings?
- Does `R R` print `DRAW`, and `S P` print `FIRST`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `R P`.

[[visual:hand-game-dry-run]]

| Step | a | b | ans |
|---|---|---|---|
| read | R | P | – |
| same | R | P | – |
| first | R | P | – |
| second | R | P | SECOND |

`a == b` is false. Then each winning pair is false: `R S` needs `b` to be `S`, `P R` and `S P` need `a` to be `P` or `S`. So the `else` runs and `SECOND` is printed.

**What is the time complexity?** O(1): at most 7 comparisons of single letters. The brute force is O(1) too, a single lookup.

**What is the space complexity?** O(1): 2 letters and one answer. The brute force keeps a table of 9 entries.

**How the tests are built.** There are only 9 different inputs, and the tests cover all 9. The hidden tests aim at each trap: all 3 draws, both orders of each pair, and the pairs that a reversed rule or a missing `break` gets wrong.

**Interesting observations.**

- The game is a circle: `R` beats `S`, `S` beats `P`, `P` beats `R`. Each move beats exactly one move and loses to exactly one.
- Because of this circle, there is a neat trick with numbers. Write `R = 0`, `P = 1`, `S = 2`. Then `(x − y + 3) % 3` is 0 for a draw, 1 when the first move wins, and 2 when the second wins. Check `P R`: (1 − 0 + 3) % 3 = 1, `FIRST`.

**Common mistakes.**

- A winning pair typed in reverse.
- No draw check.
- `switch` cases without `break`.
- `==` on Java strings.
- Testing all 3 results with full conditions, and making a typo in the extra, unneeded one.

> **Note:** For a decision with a small, fixed input space, test every input. Here that is just 9 lines, and it removes all doubt.

**Related problems.** `cheapest-data-plan` also has a special rule for the equal case, the tie. `king-moves-count` sorts squares into corner, edge and inside, another small set of cases to cover completely.

**Interview follow-up.** How would you add 2 more moves, as in the 5-move version of this game? With the number trick, give the moves numbers 0 to 4 in a circle where each move beats the 2 moves just before it. Then `(x − y + 5) % 5` is 0 for a draw, 1 or 2 when the first wins, and 3 or 4 when the second wins. A table of 25 pairs, or a ladder of 10 winning pairs, would also work, but the circle keeps the code short.

**Check the draw first, list only the 3 winning pairs for the first player, and let `SECOND` be the plain `else`.**
