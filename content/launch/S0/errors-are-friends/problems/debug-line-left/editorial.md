## Problem

**The patwari's record line must be `Plot: <length> by <width>`. The starter program runs, but a debug line that a helper forgot to remove is printed first. Find it and fix it.**

```text
Input:  40 25
Output: Plot: 40 by 25
```

The helper did something good: he printed the values to check them. He forgot the last step of debugging, which is to remove the debug line.

## Understand The Problem

This is a "fix the bug" problem. The starter is a complete program that compiles and runs. The judge still says Wrong Answer, so the output must differ from the expected output somewhere. Our first job is to see where.

> **Note:** Debugging has a last step that people forget: delete every debug line before you submit. A debug print on the normal output is part of your answer.

**Input.** One line with 2 whole numbers: `length` and `width`, each from 1 to 1000. The starter has already read them. That part is correct.

**Output.** Exactly one line: `Plot: `, the length, ` by `, the width. The length always comes first, even when it is the smaller number.

**The starter.** Here is the C++ version. The other languages have the same lines.

```cpp
cout << "DEBUG length=" << length << " width=" << width << "\n";
cout << "Plot: " << length << " by " << width << "\n";
```

Step one of the method: run the starter on the sample `40 25` and compare.

| Line | Expected | Starter prints |
|---|---|---|
| 1 | `Plot: 40 by 25` | `DEBUG length=40 width=25` |
| 2 | (nothing) | `Plot: 40 by 25` |

The values in the debug line are right: 40 and 25. So the reading is fine. The problem is that this line exists at all. It goes to `cout`, the normal output, and the judge compares the normal output. Line 1 is wrong, so the answer is wrong.

## Coming Up With The Solution

Let us find the right output for a few plots, and what the starter prints.

**Example 1:** `40 25` → `Plot: 40 by 25`. The starter prints the debug line first.

Why this example? It is the sample. Our comparison table came from it, and it showed the extra line at once.

**Example 2:** `12 300` → `Plot: 12 by 300`.

Why this example? The length is smaller than the width. A fix that "tidies" the line and puts the bigger number first would break here. The order is length, then width, always.

**Example 3:** `50 50` → `Plot: 50 by 50`.

Why this example? It is a square plot. If you swap length and width by mistake, the output still looks right. A single square test cannot catch a swap, so we also need tests with different sides.

**Example 4:** `1000 1` → `Plot: 1000 by 1`.

Why this example? It has the largest and the smallest value. Both fit easily in an `int`, and the line has no extra spaces around the numbers.

**Observations.**

- The `Plot:` line in the starter is already right. Only the debug line is wrong.
- The debug line fails every test, because it is printed every time.
- There are 2 output streams. The normal output (`cout`, `System.out`, `print`, `printf`, `console.log`) is checked by the judge. The error stream (`cerr`, `System.err`) is not.

The method from the lesson, once more:

1. Run on the sample.
2. Compare line by line.
3. Find the code line that prints the first wrong line.
4. Fix one thing.
5. Run again and compare.

### Brute force

The brute force way is to delete the whole starter and write the program again from scratch: read 2 numbers, print the record line.

```text
READ length, width
PRINT "Plot: " + length + " by " + width
```

This works, but it has a real risk. While you retype the print line, you can make a new mistake, like writing width first. That is exactly the wrong solution we test against. Rewriting throws away the part that was already correct.

### Optimal

The optimal way is a targeted fix. The table told us the extra line starts with `DEBUG`. Search the code for `DEBUG`. There is one line. Delete it and touch nothing else.

```text
READ length, width                        (already done)
PRINT "Plot: " + length + " by " + width  (unchanged)
```

Run the sample again. The output is one line, `Plot: 40 by 25`. Run the second sample too.

**If you still want to see values.** Do not print them to the normal output. Print them to the error stream:

- C++: `cerr << "DEBUG length=" << length << "\n";`
- Java: `System.err.println("DEBUG length=" + length);`

The Studio shows the error stream separately, and the judge ignores it. Even so, delete those lines before you submit, so your code stays clean.

**A wrong turn.** Some learners move the debug line below the answer. Now line 1 is right, but there is a second line, `DEBUG length=40 width=25`. The judge expects 1 line and gets 2: Wrong Answer. **Lesson: moving a debug line does not remove it.**

**Another wrong turn.** A learner deletes both lines and retypes the answer quickly as `Plot: <width> by <length>`. It looks fine on `50 50` and fails on `40 25`. This is why we prefer a targeted fix over a rewrite.

## Writing The Solution

The fixed program is the starter without the debug line. Check these before you submit:

- Did I search for `DEBUG` and delete every such line?
- Is the length printed first and the width second?
- Is the word ` by ` there, with one space on each side?
- Did I run both samples after the fix?

[[code-tabs]]

> **Note:** Start every debug line with `DEBUG`. Then one search finds all of them before you submit, even in a long program.

## Testing / Reflection

Let us dry-run the fixed code on the sample `40 25`.

[[visual:plot-record-dry-run]]

| Step | length | width | line | printed |
|---|---|---|---|---|
| read | 40 | 25 | – | – |
| build | 40 | 25 | `Plot: 40 by 25` | – |
| print | 40 | 25 | `Plot: 40 by 25` | `Plot: 40 by 25` |

**What is the time complexity?** O(1). We read 2 numbers and print one short line, whatever the values are.

**What is the space complexity?** O(1). Two numbers and one short line.

**Interesting observations.**

- The debug line was useful while testing. It became a bug only because it stayed on the normal output.
- The values inside the debug line told us the reading was correct. That is what a debug print is for.
- A square plot hides a swap. Good tests use different values for different variables.

**Common mistakes.**

- Moving the debug line instead of deleting it.
- Changing `cout` to `cerr` on the wrong line, the answer line.
- Retyping the answer and swapping length and width.
- Leaving a second debug line somewhere else in the code.

**Related problems.** Try `prompt-text-removed` (an extra prompt line, the same kind of bug), then `tiffin-share-zero-divide` (a bug that crashes the program instead).

**Interview follow-up.** "How do you debug without a debugger?" Print the variables to the error stream at the point you are unsure about, compare them with values you worked out by hand, and remove the prints when you are done.

> **Note:** In your mistake diary, write: "debug print left on `cout`". Then add the rule: debug only with `cerr` or `System.err`.

**A debug line helps you find the bug, and then it must go: debug on the error stream, delete before you submit.**
