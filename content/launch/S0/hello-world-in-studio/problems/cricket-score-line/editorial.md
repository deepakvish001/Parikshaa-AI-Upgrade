## Problem

**Kabir keeps the score of the Sunday gully cricket match on a slate. For a team, its runs and its wickets, the program must print one line: `<team> <runs>/<wickets>`.**

```text
Input:  Bijlee 124 3
Output: Bijlee 124/3
```

The team name comes first, then one space, then the runs, a slash, and the wickets.

## Understand The Problem

Before you type any code, find the three parts of the program: input, process, output.

> **Note:** On the judge, the output is checked character by character. A space in the wrong place is a wrong character, just like a wrong digit.

**Input.** One line with three values, already read by the starter:

- `team`: one word of English letters, 1 to 10 letters long.
- `runs`: a whole number from 0 to 999.
- `wickets`: a whole number from 0 to 10.

Ask yourself a few questions about the input.

- Can the team name have a space, like `Royal Lions`? **No.** It is always one word.
- Can the runs be 0? **Yes.** A team that has not scored yet has 0 runs.
- Can the wickets be 10? **Yes.** Then the team is all out.
- Can the runs be smaller than the wickets? **Yes.** For example 9 runs and 10 wickets. The order on the slate does not depend on which number is bigger.

**Output.** One line. Look at it piece by piece:

1. The team name, exactly as typed.
2. **One** space.
3. The runs.
4. A slash `/`, with no space before or after it.
5. The wickets.

**Process.** There is no maths here. We only place the three values in the right order with the right marks between them. The skill in this problem is order and spacing.

Here is the shape of the solution:

```text
READ team, runs, wickets      (already done by the starter)
PRINT team + " " + runs + "/" + wickets
```

## Coming Up With The Solution

Let us try a few inputs by hand and write the slate line for each.

**Example 1:** `Bijlee 124 3` → `Bijlee 124/3`

Why this example? It is the sample. It shows the normal case: some runs and some wickets.

**Example 2:** `Toofan 87 10` → `Toofan 87/10`

Why this example? The wickets have 2 digits here. The slash still sits right between the 2 numbers. Nothing else changes.

**Example 3:** `Tigers 0 10` → `Tigers 0/10`

Why this example? The team is all out for 0. A program that swaps the numbers prints `Tigers 10/0`, which means 10 runs and no wicket lost. That is a very different match.

**Example 4:** `A 0 0` → `A 0/0`

Why this example? It is the smallest input: a 1-letter name and zeros everywhere. Zero is a real value, and it must still be printed.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- The output always has the same 2 marks: one space after the name and one slash between the numbers.
- Runs always come before wickets. This is how cricket scores are written in India: "124 for 3" is written `124/3`.
- The values are printed as they are. We do not add, subtract or compare anything.

> **Note:** In some countries the score is written wickets first, like `3/124`. Our slate follows the rule in the statement, not a habit. Always read the statement for the order.

### Brute force

The most careful way is to build the line one character at a time. Add each letter of the team, then a space, then each digit of the runs, then `/`, then each digit of the wickets. Then print the whole line.

```text
out ← empty
FOR each letter c in team: add c to out
add " " to out
FOR each digit c in runs: add c to out
add "/" to out
FOR each digit c in wickets: add c to out
PRINT out
```

This is correct, but it is long. Every extra line is one more place for a typo. It shows us one useful fact: **the output is five pieces in a row.**

### Optimal

Since the output is five pieces in a row, print the five pieces in a row with one print statement. In C++ send each piece to `cout` with `<<`. In Java join them with `+` inside `System.out.println`. In C use one `printf` with the format `"%s %d/%d\n"`.

```text
line ← team + " " + runs + "/" + wickets
PRINT line
```

**A wrong turn.** Many beginners write the variables in the order they think of them, not in the order the statement asks. They print wickets first: `cout << team << " " << wickets << "/" << runs`. On the sample this gives `Bijlee 3/124`. The judge says Wrong Answer. **Lesson: read the output order from the statement, and write the variables in that exact order.**

**Another wrong turn.** Some people make the line "look nice" by adding spaces around the slash: `Bijlee 124 / 3`. To a person it looks fine. To the judge it has 2 extra characters, so it is wrong. The judge only forgives spaces at the very end of a line, never in the middle.

**One more.** In C, writing `printf("%s%d/%d\n", ...)` forgets the space after the name. The output becomes `Bijlee124/3`. The name and the runs are glued together.

## Writing The Solution

The code is one line of real work. Check these before you submit:

- Did I use the variables `team`, `runs` and `wickets`, not numbers from the sample?
- Is the order team, runs, wickets?
- Is there exactly one space after the team name?
- Is the slash right between the numbers, with no spaces?
- Did I print nothing else, like `Score:` or `Enter runs`?

[[code-tabs]]

> **Note:** In Java, `team + " " + runs` works because a `String` joined with an `int` turns the number into text. In C++ you either send pieces one by one with `<<` or turn the numbers into text with `to_string`.

## Testing / Reflection

Let us dry-run the code on the sample `Bijlee 124 3`.

[[visual:score-dry-run]]

| Step | team | runs | wickets | line | printed |
|---|---|---|---|---|---|
| read | `Bijlee` | 124 | 3 | – | – |
| build | `Bijlee` | 124 | 3 | `Bijlee 124/3` | – |
| print | `Bijlee` | 124 | 3 | `Bijlee 124/3` | `Bijlee 124/3` |

**What is the time complexity?** O(L), where L is the length of the output line. The line has at most 10 letters, 1 space, 3 digits, 1 slash and 2 digits, so at most 17 characters. Printing them takes a few steps.

**What is the space complexity?** O(L) if you build the line first. If you print the pieces one by one with `cout <<` or `printf`, you need no extra space.

**Interesting observations.**

- Numbers and words can sit on the same line. The print statement turns each number into its digits.
- The same 3 values can make very different lines if the order is wrong. Order is part of the meaning.
- A test where runs and wickets are equal, like `Hawa 5 5`, cannot catch a swap. That is why the hidden tests also use very different numbers, like 0 and 10.

**Common mistakes.**

- Printing wickets before runs.
- Spaces around the slash.
- No space after the team name.
- Typing the sample's numbers instead of the variables.
- Printing extra words like `Score:`.

**Related problems.** Try `train-platform-board` (a word and a number on one line), then `chai-order-slip` (3 lines with labels).

**Interview follow-up.** What if the slate should also show the overs, like `Bijlee 124/3 (18)`? Then you add one more variable and one more fixed piece, the brackets. The method does not change: list the pieces in order, then print them in order.

> **Note:** When a judge says Wrong Answer on such a problem, print your output and the expected output one under the other. Compare them character by character. The difference is usually one space or one swapped value.

**The order of the pieces is part of the answer: read it from the statement, then print exactly that.**
