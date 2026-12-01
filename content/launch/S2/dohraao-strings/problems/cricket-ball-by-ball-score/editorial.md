## Problem

**One line lists every ball of an innings as tokens: runs `0`..`6`, a wicket `W`, a wide `wd`, a no-ball `nb`, or a no-ball with runs like `nb4`. We print the score `runs/wickets` and the overs `O.B`, where only legal balls count towards overs, and nothing after the 10th wicket counts.**

```text
Input                       Output
1 4 wd 0 W nb4 6 2 nb 3     23/1 1.1
```

The runs are `1 + 4 + 1 + 0 + 0 + 5 + 6 + 2 + 1 + 3 = 23`. One wicket fell. The legal balls are `1`, `4`, `0`, `W`, `6`, `2` and `3`: seven of them, which is one over and one ball, `1.1`. The `wd`, `nb4` and `nb` give runs but are not legal balls.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. A line of short codes, each with its own rule, is a "split into words, then decide per word" problem, and the hard part is the rules, not the splitting.

Let's break the statement into its **key parts**:

- The input is **one line** of tokens with single spaces, up to `10^5` tokens.
- Each token is one of **five kinds**: a run digit, `W`, `wd`, `nb`, or `nb` plus a digit.
- Each kind changes up to **three counters**: runs, wickets and legal balls.
- The overs are **not a fourth counter**. They come from the legal balls at the end: `legal / 6` and `legal % 6`.
- After the **10th wicket**, every token is ignored. The 10th wicket itself still counts.

Let's put the rules in a table, because the whole solution is this table:

| Token | Runs | Wicket | Legal ball |
|---|---|---|---|
| `0`..`6` | that digit | no | yes |
| `W` | 0 | yes | yes |
| `wd` | 1 | no | no |
| `nb` | 1 | no | no |
| `nbK` | 1 + K | no | no |

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read the whole line and split it into tokens
    // runs = 0, wickets = 0, legal = 0
    // for each token:
    //     if wickets == 10, stop: the side is all out
    //     W: wickets++, legal++
    //     wd: runs += 1
    //     nb or nbK: runs += 1, plus K if there is a digit
    //     a digit: runs += digit, legal++
    // print runs/wickets legal/6.legal%6
    return 0;
}
```

### Questions about the input

- How are tokens separated? **Single spaces**, and the line has no space at either end.
- Can a wide give more than 1 run, like `wd4`? **No**. A wide is always `wd`, 1 run.
- Can there be a `nb0`? **No**. A no-ball with no runs off the bat is just `nb`.
- Can the line have more than 10 wickets? **Yes**. The scorer may keep writing; we stop after the 10th.
- Can the line have no wicket at all? **Yes**. Then we read every token.

### Questions about the numbers

- How many runs at most? Each token gives at most 7 runs (`nb6`), so at most `7 · 10^5`. That fits in an `int`; `long long` / `long` costs nothing.
- How many legal balls at most? `10^5`, so up to `16666` overs.

### Questions about the output

- One line: `runs/wickets O.B`, for example `23/1 1.1`.
- Can the overs be `0.0`? **Yes**, when the line has only wides and no-balls: `wd nb` gives `2/0 0.0`.
- After exactly 6 legal balls, do we print `1.0` or `0.6`? **`1.0`**. `B` is between 0 and 5.

### Which tool from the module?

The method table of this chapter has three big rows: **count**, **two pointers** and **build**. Before writing code, let's ask which one this problem is.

- **Two pointers** compare the two ends of a string. Nothing here is read from both ends; the innings goes forward, ball after ball.
- A **26-box count** answers "how many of each letter". We do count, but not letters: we count runs, wickets and legal balls, and each token changes them by a different rule. Three plain counters are enough.
- **Building** a string is for long answers. Our answer is one short line.

So the real tool is the row "words, sentence, line": **split the line into tokens**, then make one decision per token. Inside each decision we use two smaller tools from the characters chapter: looking at one character of the token, and `c − '0'` to turn a digit into a number. This mix is exactly what the revision lesson asked for: name the rows first, then combine them.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 4 wd 0 W nb4 6 2 nb 3   ->  23/1 1.1
```

**Why this example?** Every kind of token appears once or more. It checks each row of the table, and the extras make the legal-ball count (7) differ from the token count (10).

```text
0 0 0 0 0 wd 0   ->  1/0 1.0
```

**Why this example?** Six legal balls make exactly one over, so the overs are `1.0`, not `0.6`. The wide in the middle gives a run but does not move the over forward. A program that counts every token prints `1.1`.

```text
W W 1 W W W wd W W W W W 4 6   ->  2/10 1.5
```

**Why this example?** The 10th wicket falls on the 12th token. The `4` and `6` after it must be ignored. A program that keeps going prints `12/10 2.1`.

Some observations:

- The tokens are separated by spaces, so splitting the line gives exactly one token per ball. `stringstream` / `StringTokenizer` / `split()` all work.
- Each token can be classified by **looking at its first character**: a digit, `W`, `w` (only `wd` starts with `w`) or `n` (only no-balls start with `n`). A no-ball with runs has length 3, and its third character is the digit.
- A digit character becomes a number with `c − '0'`.
- The overs need no counting of their own. If we know the number of legal balls, `legal / 6` is the complete overs and `legal % 6` is the rest.
- The all-out rule is a **stop condition** for the loop. It must be checked **before** a token is used, so that the token after the 10th wicket is the first one ignored.

### Brute force

A direct, safe approach: do one job per pass.

1. Walk the tokens and cut the list just after the 10th `W`.
2. Walk the kept tokens and add the runs.
3. Walk them again and count the `W`.
4. Walk them again and count the legal balls.
5. Turn the legal balls into overs by counting one ball at a time: `balls += 1`, and when `balls` reaches 6, `overs += 1` and `balls = 0`.

```python
for _ in range(legal):
    balls += 1
    if balls == 6:
        overs += 1
        balls = 0
```

This is correct, and each pass is easy to check on its own. It walks the line four or five times and keeps a copy of the kept tokens. With `10^5` tokens that is still fast, so here the brute force is not too slow; it is just longer than it needs to be, with more places for a bug to hide.

### Optimal

All the counters can be updated in **one walk**, because each token changes them independently. And the over counting by hand is the same as `/` and `%`.

1. `runs = wickets = legal = 0`.
2. For each token `tok`:
   - if `wickets == 10`, stop;
   - if `tok` is `W`: `wickets += 1`, `legal += 1`;
   - else if `tok` is `wd`: `runs += 1`;
   - else if `tok` starts with `n`: `runs += 1`, and if its length is 3, `runs += tok[2] − '0'`;
   - else (a digit): `runs += tok[0] − '0'`, `legal += 1`.
3. Print `runs`, `/`, `wickets`, a space, `legal / 6`, `.`, `legal % 6`.

The order of the `if`s is not random. `W` and `wd` are checked with full string equality. The no-ball test looks only at the first letter, which is safe because no other token starts with `n`. The last branch is "everything else", which, by the rules, can only be a digit.

Let's run it by hand on the first sample, starting from token 0:

- `1`: runs 1, legal 1. Overs `0.1`.
- `4`: runs 5, legal 2. Overs `0.2`.
- `wd`: runs 6. Legal stays 2.
- `0`: runs 6, legal 3.
- `W`: wickets 1, legal 4.
- `nb4`: runs `6 + 1 + 4 = 11`. Legal stays 4.
- `6`: runs 17, legal 5.
- `2`: runs 19, legal 6. Overs `1.0`: the first over is complete.
- `nb`: runs 20. Legal stays 6.
- `3`: runs 23, legal 7. Overs `1.1`.

The answer is `23/1 1.1`.

And the all-out example, `W W 1 W W W wd W W W W W 4 6`: the first 12 tokens give 10 wickets, 2 runs (the `1` and the wide) and 11 legal balls. When the loop reaches `4`, `wickets` is already 10, so it stops. The answer is `2/10 1.5`.

> **Note:** In Java, compare tokens with `tok.equals("W")`, not `tok == "W"`. A token from `StringTokenizer` is a new `String` object, so `==` is false even when the letters match, and every `W` would fall through to the digit branch.

A wrong turn worth seeing: the first program many people write counts the overs with "one token, one ball". On a line with no extras it is right, so it passes the first quick test they try. Then a line with a wide or a no-ball comes, and the overs run ahead. The cricket rule is the reason: a wide or a no-ball is **bowled again**, so it is not one of the six balls of the over. **Lesson: before counting, ask what exactly is being counted. Here it is legal balls, not tokens.**

A second wrong turn: seeing `nb4` and thinking "it starts with nb, so it is a no-ball, 1 run". The rule says the batter also scored 4 off it. Reading only the first two characters of the token loses the third. **Lesson: when a token has optional parts, check its length and read every part.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the all-out check at the **top** of the loop, before the token is used? Yes. Then the 10th wicket is counted and the next token is the first ignored.
- Do `wd`, `nb` and `nbK` add runs but **not** a legal ball? Yes.
- Does `nbK` add `1 + K`? Yes: 1 for the no-ball, `K` from `tok[2] − '0'`.
- Does `W` add a legal ball and no runs? Yes.
- Are the overs `legal / 6` and `legal % 6`, so 6 legal balls print `1.0`? Yes.
- In Java, are tokens compared with `equals`? Yes.

Before writing, it helps to push a few tricky tokens through the branches by hand, to be sure each one lands where the table says:

- `W` is equal to `"W"`: first branch. It never reaches the digit branch, where `'W' − '0'` would add 39 runs.
- `wd` is equal to `"wd"`: second branch, 1 run.
- `nb` starts with `n` and has length 2: third branch, 1 run and nothing more.
- `nb6` starts with `n` and has length 3: third branch, `1 + 6 = 7` runs.
- `0` is none of the above: last branch, 0 runs, and **still a legal ball**. A dot ball moves the over forward even though the score does not change.

On input size: the line can have `10^5` tokens, about `4·10^5` characters. Read it once with `getline` / `nextLine` / `sys.stdin.readline()`, then split it. Reading it character by character with slow input calls, or building a list of every token as a separate line, is not needed.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, ball by ball: the score and the overs after every token.

[[visual:cricket-ball-by-ball-score-dry-run]]

### What is the time complexity?

Each token is looked at once, and each look is a few character checks, so the time complexity is `O(n)` for `n` tokens, or `O(L)` for a line of length `L`. The early stop can only make it faster.

### What is the space complexity?

`O(1)` extra: three counters. The line itself takes `O(L)` while we read it.

### Interesting observations

- **The rules table is the program.** Five rows, three columns. Once the table was written, every branch of the code was one row of it.
- **Classifying by the first character** works because the kinds were chosen so that no two share a first character, except the two no-ball forms, which differ by length.
- **Overs are division with remainder.** The hand count "6 balls, then a new over" is exactly `/ 6` and `% 6`. Seeing a counting loop as division is a useful habit.
- **A stop rule belongs at the top of the loop.** Putting it at the bottom would also count the token after the 10th wicket.
- The brute force and the optimal solution do the same work in a different shape: many simple passes, or one pass with several counters.
- The scorer's line is a tiny language with five words. Reading it is the same skill as reading any command line or log file: split, classify each word, and act on it.

### Common mistakes

- Counting wides and no-balls as legal balls, so the overs are too high.
- Reading `nb4` as a plain no-ball worth 1 run.
- Ignoring the all-out rule, so the score can even show 12 wickets.
- Printing `0.6` instead of `1.0` by counting balls with `% 7` or by printing before carrying.
- In Java, comparing tokens with `==`.
- Checking the all-out rule after the token is used, which counts one token too many.

### Edge cases our tests check

A line with a single token of each kind, a line of only wides, a line with no wicket, a line where the 10th wicket is the last token, a line where the 10th wicket is followed by many tokens, a line whose legal balls are an exact number of overs, lines with many `nb4` and `nb6`, and lines of `10^5` tokens.

### How each wrong program is caught

- Counting extras as legal balls fails on the very first sample: its 10 tokens are only 7 legal balls, so it prints `1.4` instead of `1.1`.
- Reading `nb4` as 1 run also fails on the first sample: the score comes out as 19, not 23.
- Ignoring the all-out rule needs a line with tokens after the 10th wicket: the second sample, and several generated tests with many wickets.

### A quick self-test before submitting

Three tiny lines check almost every rule, and you can work them out in your head:

- `wd nb` must print `2/0 0.0`: runs without a single legal ball.
- `0 0 0 0 0 0` must print `0/0 1.0`: six dot balls are a full over.
- `W W W W W W W W W W 6` must print `0/10 1.4`: ten wickets are ten legal balls, and the `6` after them is ignored.

If your program gets all three right, together with the two samples, the remaining risk is mostly in reading the input.

### Interview follow-ups

- "Wides can also have runs, like `wd4` for a wide that went to the boundary." Treat `wd` like `nb`: 1 plus the digit, if there is one, and still not a legal ball.
- "Print the score at the end of every over." When `legal % 6` becomes 0 after a legal ball, print the current `runs/wickets`.
- "Also find the best over: the most runs in one over." Keep `runs_this_over`, add to it on every token, and when the over ends compare it with the best and reset it.
- "The innings also ends after 20 overs." Add a second stop rule at the top of the loop: stop when `legal == 120`.

**Reflection links a new idea to an old one: this is the word-splitting pattern again, but each word now carries a rule, and the overs are the old division-and-remainder trick for turning a count into groups of six.**
