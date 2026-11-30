## Problem

**The coaching fee slip must show `Student: <name>` and then `Fee: Rs. <f>`. The starter program runs, but it has 2 mistakes: one in each line. Find both and fix them.**

```text
Input:  Tanvi 4500
Output: Student: Tanvi
        Fee: Rs. 4500
```

This is the first problem in the chapter with more than one bug. The method does not change. We just go round the loop twice.

## Understand The Problem

This is a "fix the bug" problem. The starter is a complete program that compiles and runs, and gets a Wrong Answer. The statement tells us there are 2 mistakes. In real life nobody tells you how many there are, so learn to keep checking until every line matches.

> **Note:** When a program has 2 bugs, fixing one still gives Wrong Answer. That does not mean your fix was wrong. It means you are not done yet.

**Input.** One line: a name of 1 to 20 English letters, a space, and a fee `f` from 1 to 100000. The starter has already read both into `name` and `f`. That part is correct.

**Output.** Exactly 2 lines:

1. `Student: ` and then the name, exactly as typed.
2. `Fee: Rs. ` and then the fee. There is a space after the dot.

**The starter.** Here is the C++ version. The other languages have the same lines.

```cpp
cout << "Studnet: " << name << "\n";
cout << "Fee: Rs." << f << "\n";
```

Step one: run the starter on the sample `Tanvi 4500` and compare.

| Line | Expected | Starter prints |
|---|---|---|
| 1 | `Student: Tanvi` | `Studnet: Tanvi` |
| 2 | `Fee: Rs. 4500` | `Fee: Rs.4500` |

At a quick look, both lines seem fine. That is the trap. Read them character by character:

- Line 1: `S`, `t`, `u`, `d`, then `n` where we expect `e`. The letters `e` and `n` are swapped. **Bug 1: the label is misspelt.**
- Line 2: after `Rs.` we expect a space, and the starter goes straight to `4`. **Bug 2: a missing space.**

The judge ignores spaces at the end of a line, but this space is in the middle. A missing space in the middle is a real difference, and the judge says Wrong Answer.

## Coming Up With The Solution

Let us work out the right slip for a few inputs.

**Example 1:** `Tanvi 4500` → `Student: Tanvi` and `Fee: Rs. 4500`.

Why this example? It is the sample, and the comparison table above came from it. It shows both bugs at once.

**Example 2:** `A 1` → `Student: A` and `Fee: Rs. 1`.

Why this example? It is the smallest input. It shows that the bugs do not depend on the values. Every test fails until both are fixed.

**Example 3:** `STUDNET 777` → `Student: STUDNET` and `Fee: Rs. 777`.

Why this example? The name looks like the wrong label. We fix the label in the code, never the name from the input. The name is printed exactly as typed.

**Example 4:** `Vishwanathanarayanan 100000` → `Student: Vishwanathanarayanan` and `Fee: Rs. 100000`.

Why this example? It has the longest name and the largest fee. In C the name fits in `char name[32]`, and 100000 fits in an `int`.

**Observations.**

- Both bugs are in fixed text, not in the variables. The input reading is correct.
- Each bug is in a different line. So the comparison table shows 2 wrong rows.
- A misspelt word is easy to miss because the brain reads what it expects. Slow down and spell the label letter by letter.

The method, with 2 bugs:

1. Run on the sample.
2. Compare line by line, then character by character.
3. Find the first difference and its code line.
4. Fix that one thing.
5. Run again. If something still differs, go back to step 2.

### Brute force

The brute force way is to delete the 2 print lines and type them again from the statement, or to write the whole program from scratch.

```text
READ name, f
PRINT "Student: " + name
PRINT "Fee: Rs. " + f
```

This can work. But when you retype, you can make a new typo, maybe the same one. Worse, you never learn what was wrong, so next time you will make the same mistake again.

### Optimal

The optimal way is 2 targeted fixes, one at a time:

```text
fix 1: "Studnet: "  →  "Student: "
run the sample: line 1 now matches, line 2 still differs
fix 2: "Fee: Rs."   →  "Fee: Rs. "
run the sample: both lines match
```

Fixing one thing at a time matters. If you change 5 things and the output is still wrong, you do not know which change helped and which one hurt. With one change per run, every run tells you something.

**A wrong turn.** A learner fixes the label, runs the sample, sees that line 1 now matches, and submits. The judge says Wrong Answer, because line 2 still prints `Fee: Rs.4500`. **Lesson: after a fix, compare every line again, not only the line you changed.**

**Another wrong turn.** Another learner sees the space problem first, fixes it, and submits. Line 1 still says `Studnet:`. Same verdict. Either half-fix alone fails every test, which is why our tests include both half-fixes as wrong solutions.

## Writing The Solution

The fixed program is the starter with 2 small changes. Check these before you submit:

- Is the label spelt `Student`, with a capital `S` and a colon?
- Is there exactly one space after `Rs.`, and one after `Fee:`?
- Did I run both samples after the second fix?
- Did I leave the name unchanged, with its case as typed?

[[code-tabs]]

> **Note:** Copy labels from the statement instead of typing them from memory. Copying cannot misspell a word.

## Testing / Reflection

Let us dry-run the fixed code on the sample `Tanvi 4500`.

[[visual:fee-slip-dry-run]]

| Step | name | f | printed so far |
|---|---|---|---|
| read | `Tanvi` | 4500 | – |
| label | `Tanvi` | 4500 | `Student: Tanvi` |
| fee | `Tanvi` | 4500 | `Student: Tanvi`, `Fee: Rs. 4500` |

**What is the time complexity?** O(L), where L is the length of the name (at most 20). We print the name and a few fixed characters.

**What is the space complexity?** O(L) for the name, and nothing extra.

**Interesting observations.**

- The output "looked right" at a glance. Only a character-by-character check found the bugs.
- After fix 1 the verdict did not change, but the comparison table did. The table shows progress even when the verdict does not.
- The judge ignores a missing space at the end of a line, never one in the middle.

**Common mistakes.**

- Fixing one bug and submitting without comparing again.
- "Fixing" the student's name instead of the label.
- Adding 2 spaces after `Rs.` instead of one.
- Changing `Rs.` to `Rs` or `Rs:` while fixing the space.

**Related problems.** Try `tiffin-share-zero-divide` (one bug that crashes), then `three-bugs-rail-ticket` (3 bugs, one of them a debug line).

**Interview follow-up.** "You fixed a bug and the test still fails. What do you do?" Do not undo the fix in a panic. Compare the output again. Often the first fix was right and there is a second bug.

> **Note:** In your mistake diary, write both: "misspelt label" and "missing space in the middle". Note also that you found them one at a time.

**One fix, one run, compare every line again: repeat until nothing differs.**
