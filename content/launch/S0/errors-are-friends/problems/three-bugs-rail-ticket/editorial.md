## Problem

**The ticket card must show 3 lines: `Passenger: <name>`, `Train: <train>` and `Coach: <coach>`. The starter program runs, but it has 3 mistakes of 3 different kinds. Find all 3 and fix them.**

```text
Input:  Meera 12951 B2
Output: Passenger: Meera
        Train: 12951
        Coach: B2
```

This is a stretch problem. Each bug alone is one you have already met in this chapter. The new skill is keeping calm when several bugs are mixed together.

## Understand The Problem

This is a "fix the bug" problem with 3 bugs. When the output is wrong in many places at once, it is tempting to rewrite everything. Do not. The method still works: compare, fix one thing, run again. It just takes 3 rounds.

> **Note:** With several bugs, always fix the topmost difference first. A fix near the top can move every line below it, so the rest of the table only makes sense after the top is right.

**Input.** One line: a name of 1 to 20 English letters, a train number from 10000 to 99999, and a coach like `B2` (1 capital letter, then 1 digit). The starter has already read them into `name`, `train` and `coach`. That part is correct.

**Output.** Exactly 3 lines, in this order: `Passenger: ` and the name, `Train: ` and the train number, `Coach: ` and the coach.

**The starter.** Here is the C++ version. The other languages have the same lines.

```cpp
cout << "DEBUG name=" << name << " train=" << train << " coach=" << coach << "\n";
cout << "Passenger: " << name << "\n";
cout << "Train: " << coach << "\n";
cout << "Coch: " << train << "\n";
```

Round 1: run the starter on the sample `Meera 12951 B2` and compare.

| Line | Expected | Starter prints |
|---|---|---|
| 1 | `Passenger: Meera` | `DEBUG name=Meera train=12951 coach=B2` |
| 2 | `Train: 12951` | `Passenger: Meera` |
| 3 | `Coach: B2` | `Train: B2` |
| 4 | (nothing) | `Coch: 12951` |

Every line differs. That looks bad, but look again: the starter prints 4 lines, and the expected output has 3. Line 1 is the extra one. The rest of the table is shifted down by one line. We cannot judge lines 2 to 4 until line 1 is fixed.

## Coming Up With The Solution

Let us work out the right card for a few inputs.

**Example 1:** `Meera 12951 B2` → `Passenger: Meera`, `Train: 12951`, `Coach: B2`.

Why this example? It is the sample, and the round-by-round tables in this editorial all come from it.

**Example 2:** `A 10000 A0` → `Passenger: A`, `Train: 10000`, `Coach: A0`.

Why this example? It has the smallest values. The bugs do not depend on the values, so this fails exactly like the sample until all 3 are fixed.

**Example 3:** `Coch 12345 C0` → `Passenger: Coch`, `Train: 12345`, `Coach: C0`.

Why this example? The name is the same as the wrong label. We fix labels in the code. We never change the input, so `Coch` stays as the name.

**Example 4:** `Kiran 16032 M3` → `Passenger: Kiran`, `Train: 16032`, `Coach: M3`.

Why this example? It is our anti test. Any half-fix that leaves 1 of the 3 bugs fails on it, like on every other test.

**Observations.**

- The 3 bugs are of 3 kinds: an extra line, values in the wrong lines, and a misspelt label.
- The input reading is correct. Every bug is in the printing.
- The debug line is actually helpful for one moment: it shows that `train` is 12951 and `coach` is `B2`. So the swap is in the print lines, not in the reading.

### Brute force

The brute force way is to give up on the starter and write the program again from scratch: read 3 words and print them with the 3 labels.

```text
READ name, train, coach
PRINT "Passenger: " + name
PRINT "Train: " + train
PRINT "Coach: " + coach
```

For 4 lines this can work. But a rewrite under pressure often brings a new bug, and it trains the wrong habit. In a real project with 200 lines and 3 bugs, rewriting is not an option. The method below is.

### Optimal

The optimal way is 3 targeted fixes, one run after each.

**Fix 1: the topmost difference.** Line 1 starts with `DEBUG`. Delete that code line. Run again:

| Line | Expected | Now prints |
|---|---|---|
| 1 | `Passenger: Meera` | `Passenger: Meera` |
| 2 | `Train: 12951` | `Train: B2` |
| 3 | `Coach: B2` | `Coch: 12951` |

Line 1 matches now, and the table is no longer shifted. Now we can read it properly.

**Fix 2: line 2.** After `Train:` we see `B2`, which is the coach. The code prints `coach` where it should print `train`, and the next line does the opposite. Swap the 2 variables in those print lines. Run again: line 2 is `Train: 12951`, and line 3 is `Coch: B2`.

**Fix 3: line 3.** Spell it letter by letter: `C`, `o`, then `c` where we expect `a`. Change `Coch` to `Coach`. Run again: all 3 lines match.

```text
round 1: delete the DEBUG line           → run, compare
round 2: swap train and coach in prints  → run, compare
round 3: "Coch: " → "Coach: "            → run, compare: all 3 lines match
```

**A wrong turn.** A learner sees 4 wrong rows in the first table and decides "everything is broken", so they change the labels, the order and the reading all at once. Now the reading is broken too, and they cannot tell which change did what. **Lesson: one fix, one run. The table after each run tells you what is left.**

**Another wrong turn.** After 2 fixes the output looks almost right, and the learner submits. Every half-fix with 1 bug left fails every test, because each bug is on every test. Our tests include 3 such half-fixes.

## Writing The Solution

The fixed program is the starter with one line deleted and 2 lines changed. Check these before you submit:

- Did I delete the `DEBUG` line completely?
- Does `train` come after `Train:` and `coach` after `Coach:`?
- Is the last label spelt `Coach`, with a colon and one space?
- Did I run both samples after the third fix?

[[code-tabs]]

> **Note:** Keep a small table on paper while you debug: the round, what you changed, and which lines match after the run. It stops you from going in circles.

## Testing / Reflection

Let us dry-run the fixed code on the sample `Meera 12951 B2`.

[[visual:rail-ticket-dry-run]]

| Step | name | train | coach | printed so far |
|---|---|---|---|---|
| read | `Meera` | 12951 | `B2` | – |
| passenger | `Meera` | 12951 | `B2` | 1 line |
| train | `Meera` | 12951 | `B2` | 2 lines |
| coach | `Meera` | 12951 | `B2` | 3 lines |

**What is the time complexity?** O(L), where L is the length of the name (at most 20). The train number and the coach are short and fixed in size.

**What is the space complexity?** O(L) for the name, and nothing extra.

**Interesting observations.**

- An extra line at the top makes every line below look wrong. Fixing it first made the other 2 bugs easy to see.
- The debug line, before we deleted it, proved the values were read correctly. A bug can also be a clue.
- The number of wrong rows in the table went 4, then 2, then 1, then 0. That is what progress looks like.

**Common mistakes.**

- Trying to fix all 3 bugs at once.
- Fixing the swap by changing the reading order. `train` is a number and `coach` is a word, so in C++ and Java that breaks the reading.
- Submitting after 2 fixes.
- Moving the debug line instead of deleting it.

**Related problems.** Go back to `two-bugs-fee-slip` if 3 bugs felt like too many, then try `greeting-lines-swapped` (lines in the wrong order, which this table method also finds).

**Interview follow-up.** "A test fails and you find 3 problems. Which do you fix first?" The one that comes first in the output, because it can hide or shift the others. Then re-run and look again.

> **Note:** In your mistake diary, write the 3 kinds you met here: extra output, values in the wrong place, misspelt label. Most Wrong Answers in this stage are one of these.

**However many bugs there are, the loop is the same: compare, fix the topmost difference, run again.**
