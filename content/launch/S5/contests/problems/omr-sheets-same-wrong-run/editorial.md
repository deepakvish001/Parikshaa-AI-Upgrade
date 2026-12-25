## Problem

**Find the run of shared wrong answers with the most matches, and where it starts and ends.**

```text
Input      Output
8          3 2 5
ABCDABCD
ACA-DBAA
ACABDCAA
```

Questions 2, 3 and 5 match and question 4 is skipped, so the first run has 3. Question 6 ends it. Questions 7 and 8 make a run of 2.

## Understand The Problem

- A blank on either sheet means the question does not count at all.
- Both correct ends a run, just like two different options.
- The start and end are matching questions, never skipped ones.

> **Note:** There are three kinds of question and each does one thing to the run. Write the three cases in that order.

## Coming Up With The Solution

### Example 1: a skipped question at the front

Take key AAAA with both sheets -BBA. Question 1 is skipped. Question 2 is a match, so the run starts at 2 with 1. Question 3 makes it 2. Question 4 is correct for both and ends it. The answer is 2 2 3.

**Why this example?** The run does not start at question 1, although nothing ended a run there.

### Brute force

From every question walk right until the run ends and count the matches. With 200000 questions this can take 20 billion steps.

### Optimal

Keep the number of matches in the current run and its first matching question. Skip blanks. On a match, set the first question if the count was 0, add 1, and copy the run into the best if it is strictly larger. On anything else, set the count to 0.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:omr-sheets-same-wrong-run-run]]

The time complexity is O(q) and the extra space is O(1).

Common mistake: setting the start when a run ends, so a skipped question is reported as the first match.

**Decide what each kind of position does, then one pass is enough.**
