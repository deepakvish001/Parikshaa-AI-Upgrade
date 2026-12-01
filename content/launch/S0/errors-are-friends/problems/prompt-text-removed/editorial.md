## Problem

**Nurse Kavita types a patient's age, and the slip must show one line, `Age: <a>`. The starter program runs, but it also prints `Enter your age:` above the answer. Find that mistake and fix it.**

```text
Input:  34
Output: Age: 34
```

The program in the starter is almost right. Our job is not to write a new program. Our job is to find the one wrong line.

## Understand The Problem

This is a "fix the bug" problem. The starter is a complete program. It compiles and it runs. It still gets a Wrong Answer, and a Wrong Answer gives no error message at all. So we need a method, not a guess.

> **Note:** A Wrong Answer means the program ran fine and printed the wrong thing. The only way to see the wrong thing is to put your output next to the expected output and compare.

**Input.** One whole number, the age `a`. It is from 1 to 120. The starter has already read it into `a`. That part is correct, so we leave it alone.

**Output.** Exactly one line: the word `Age`, a colon, one space, then the age. Nothing before it and nothing after it.

**The starter.** Here is the C++ version. The other languages have the same lines.

```cpp
cout << "Enter your age:" << "\n";
cout << "Age: " << a << "\n";
```

Let us do the first step of the method: run the starter on the sample `34` and compare.

| Line | Expected | Starter prints |
|---|---|---|
| 1 | `Age: 34` | `Enter your age:` |
| 2 | (nothing) | `Age: 34` |

Now the bug is plain. The starter prints 2 lines, and the judge wants 1 line. The answer `Age: 34` is there, but it is on line 2. The judge reads line 1, sees `Enter your age:`, and stops: Wrong Answer.

Why did someone write that line? On a counter with a keyboard, a person sits in front of the screen, so a prompt is polite. The judge is not a person. It does not read prompts. It only compares your output with the expected output, line by line and character by character.

## Coming Up With The Solution

Let us work out the right output for a few ages, and see what the starter would print.

**Example 1:** `34` → `Age: 34`. The starter prints `Enter your age:` and then `Age: 34`.

Why this example? It is the sample. It is the first thing we run, and the comparison table above came from it.

**Example 2:** `1` → `Age: 1`. The starter prints the same extra line first.

Why this example? It is the smallest age. It shows that the bug does not depend on the value. Every single test fails, big or small.

**Example 3:** `120` → `Age: 120`.

Why this example? It is the largest age, with 3 digits. The fixed program must print all 3 digits, and `int` holds 120 easily.

**Example 4:** `7` → `Age: 7`.

Why this example? It is the second sample. When a fix is done, we run every sample, not only the first one.

**Observations.**

- The line `Age: <a>` in the starter is already correct. Only the extra line is wrong.
- The bug is on every test. That is good news: one run of the sample is enough to see it.
- A prompt is output too. Anything sent to `cout`, `System.out`, `printf`, `print` or `console.log` is part of your answer.

The debugging method from the lesson has 5 steps:

1. Run the program on the sample.
2. Compare your output with the expected output, line by line.
3. Find the first line that differs, and find the code line that prints it.
4. Fix one thing.
5. Run again and compare again.

### Brute force

The brute force way is to throw the starter away and write the program again from scratch. Read the input line, then print the label and the age.

```text
text ← the input line
PRINT "Age: " + text
```

This works, and for a 2-line program it is quick. But it teaches nothing about the bug. In a bigger program you would rewrite 50 lines to fix 1, and you might add new bugs while you type. Rewriting is the slow, risky choice.

### Optimal

The optimal way is a targeted fix. The comparison table told us which output line is extra. Only one code line prints `Enter your age:`. Delete that one line and keep everything else.

```text
READ a                (already done by the starter)
PRINT "Age: " + a     (the starter's second print, unchanged)
```

Then run the sample again. The output is now 1 line, `Age: 34`, the same as the expected output.

**A wrong turn.** Some learners think the problem is the line break. They keep the prompt but print it on the same line, like `print("Enter your age:", end=" ")`. Now the output is `Enter your age: Age: 34`. It is 1 line, but it is still not `Age: 34`. The judge says Wrong Answer again. **Lesson: the prompt itself is the bug, not where it sits.**

**Another wrong turn.** In a hurry, a learner deletes the wrong line: the one with `Age: `. Now the program prints only `Enter your age:`. This is why step 5 matters. Run the sample after every fix, and you catch this in a few seconds.

## Writing The Solution

The fixed program is the starter minus one line. Check these before you submit:

- Did I delete the prompt line completely?
- Is the `Age: <a>` line still there, with the colon and one space?
- Did I run the first sample and then the second sample again?
- Does my program print exactly 1 line?

[[code-tabs]]

> **Note:** If you really want a prompt while you test by hand, print it to the error stream: `cerr` in C++ or `System.err` in Java. The judge does not compare that stream. For this problem, the cleanest fix is to delete the line.

## Testing / Reflection

Let us dry-run the fixed code on the sample `34`.

[[visual:age-slip-dry-run]]

| Step | a | line | printed |
|---|---|---|---|
| read | 34 | – | – |
| build | 34 | `Age: 34` | – |
| print | 34 | `Age: 34` | `Age: 34` |

**What is the time complexity?** O(1). We read one number and print one short line. The work does not grow with the input.

**What is the space complexity?** O(1). We keep one number and one short line.

**Interesting observations.**

- The fix was a deletion. Many bugs are fixed by removing code, not adding it.
- The comparison table found the bug before we read a single line of code closely.
- A program that is right for a person at a keyboard can be wrong for a judge.

**Common mistakes.**

- Keeping the prompt but moving it to the same line.
- Deleting the answer line instead of the prompt line.
- Changing the label while fixing, like `age: 34` or `Age:34`.
- Not running the sample again after the fix.

**Related problems.** Try `missing-newline-two-values` (a line break that is missing, the opposite of an extra line), then `debug-line-left` (another extra line, this time a debug print).

**Interview follow-up.** "Your program passes on your laptop but fails on the judge." A strong first answer is: check for extra output, like prompts or debug prints, then compare the outputs line by line on the sample.

> **Note:** Write this one in your mistake diary: "prompt printed to the output". It is one of the most common Wrong Answers in the first week.

**Run, compare line by line, find the line, fix one thing, run again: that is the whole method.**
