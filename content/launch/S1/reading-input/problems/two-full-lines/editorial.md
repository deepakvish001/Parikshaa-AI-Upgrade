## Problem

**A couplet for the school magazine was typed upside down. The input has 2 lines, each with spaces. Read both lines whole and print them in the other order: line 2 first, then line 1.**

```text
Input:
but the old neem tree still gives shade
the sun is hot on the school ground
Output:
the sun is hot on the school ground
but the old neem tree still gives shade
```

There is no calculation at all. The whole problem is one question: how do you read a line that has spaces in it, without losing any part of it?

## Understand The Problem

Make the reading table first.

| Value | Where | Type | Spaces? |
|---|---|---|---|
| first | line 1 | a whole line | yes |
| second | line 2 | a whole line | yes |

- Each line has 1 to 80 characters.
- A line can have letters, digits, punctuation and spaces, even 2 spaces in a row. It never starts or ends with a space.
- There are no numbers to read, so there is no `int` and no `long long` here. A line like `Room 12 opens at 9` is still just text.

**Output.** 2 lines: the second input line, then the first input line, each exactly as it was typed.

> **Note:** A **word** read (`cin >> s`, `in.next()`, `scanf("%s")`) stops at the first space. A **line** read (`getline`, `in.nextLine()`, `fgets`) stops only at the end of the line. When the statement says a value "can contain spaces", you need a line read.

## Coming Up With The Solution

Let us try some inputs by hand.

**Example 1:** `but the old neem tree still gives shade` / `the sun is hot on the school ground` → the same 2 lines, swapped.

Why this example? It is the first sample. Both lines have many words, so a word read keeps only `but` and `the`, and the output is clearly broken.

**Example 2:** `and Maa says, "Come home by 7."` / `When the street lights come on,` → `When the street lights come on,` / `and Maa says, "Come home by 7."`

Why this example? It has commas, quotes, a full stop and a digit. A line read copies every character. Nothing in it is special.

**Example 3:** `Jai` / `Ho` → `Ho` / `Jai`

Why this example? Each line is one word. Here even a word read prints the right answer. So a test with one-word lines can never prove that your line read works.

**Example 4:** `two  spaces  here` / `x` → `x` / `two  spaces  here`

Why this example? It has 2 spaces in a row. If you read words and then join them back with single spaces, you lose a space and the judge sees a different line.

We will follow Example 1 in the dry run.

**Observations.**

- The order of the reads is the input order: line 1, then line 2. Only the prints are swapped.
- There is no number before the lines. So there is no leftover newline, and no empty-line trap in this problem.

### Brute force

The most literal way reads one character at a time. It adds each character to `first` until it meets a newline. Then it does the same for `second`.

```text
first ← ""
REPEAT: c ← next character; IF c is a newline: STOP; first ← first + c
second ← ""
REPEAT: c ← next character; IF c is a newline: STOP; second ← second + c
PRINT second
PRINT first
```

This is exactly what a line read does inside. It is useful to see once, but it is long, and it uses loops you have not met yet. Every language already gives you this as one call.

### Optimal

Use one line read per line:

```text
first  ← read a whole line
second ← read a whole line
PRINT second
PRINT first
```

**A wrong turn.** In C++ a learner writes `cin >> first >> second;`. That reads 2 **words**: `but` and `the`, both from line 1. The program prints `the` and then `but`. It does not even look at line 2. **Lesson: a word read stops at a space, so it can never read a line with spaces.**

**Another wrong turn.** In C a learner reads with `fgets` and prints with `printf("%s\n%s\n", second, first)`. But `fgets` keeps the newline at the end of each line. So the output gets one newline from the string and one more from the format, and a blank line appears between the two lines. The fix is to cut the newline off: `first[strcspn(first, "\n")] = '\0';`.

> **Note:** In JavaScript, `split(/\s+/)` cuts at every space and newline, so it gives words, not lines. For lines, split only at `"\n"`. In Python, `sys.stdin.read().split()` also gives words; `split("\n")` gives lines.

## Writing The Solution

Check these before you submit:

- Did I read 2 **lines**, not 2 words?
- Did I print line 2 first and line 1 second?
- In C, did I make each buffer big enough (at least 82 characters: 80, the newline, the end mark) and remove the newline that `fgets` keeps?
- In JavaScript and Python, did I split at `"\n"` only?
- Did I copy each line exactly, with every space and punctuation mark?

[[code-tabs]]

> **Note:** In Java, `in.nextLine()` returns the next line whole. Because nothing was read before it, there is nothing to skip, and the second call simply gives line 2.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:couplet-dry-run]]

| Step | first | second | printed |
|---|---|---|---|
| read-first | `but the old neem tree still gives shade` | – | – |
| read-second | `but the old neem tree still gives shade` | `the sun is hot on the school ground` | – |
| print-second | same | same | `the sun is hot on the school ground` |
| print-first | same | same | 2 lines, swapped |

Now replay the table for `cin >> first >> second`. In the first row, `first` is `but`. In the second row, `second` is `the`, still from line 1. Line 2 is never read at all. A wrong read in the first rows silently decides the whole output.

**What is the time complexity?** O(L), where L is the total length of the 2 lines (at most 160 characters). Each character is read once and printed once.

**What is the space complexity?** O(L), for the 2 strings.

**Interesting observations.**

- Only line reads keep spaces. Word reads, `split()` and `scanf("%s")` all throw them away.
- One-word lines hide every word-read bug. Your own tests should always have spaces.
- In C, the newline that `fgets` keeps is a real character. Printing it gives a real blank line.

**Common mistakes.**

- `cin >> s` or `in.next()` for a line with spaces.
- Forgetting to remove the newline after `fgets`.
- Splitting on all spaces in JavaScript or Python.
- Printing the lines in the input order, forgetting the swap.

**Related problems.** Go back to `form-fields-reorder`, where a line read comes right after a number and the empty-line trap appears. Then try `values-across-lines`, the opposite case, where numbers are spread over messy lines and you should **not** read line by line.

**Interview follow-up.** What if the first line of the input were a number, the count of the lines, and then the 2 lines? Then the first line read would come right after a number read. In C++ you would need `getline(cin >> ws, first)`. The same code can be right or wrong depending on what was read just before it.

> **Note:** Before every line read, look one read back. If it was a number or a word read, a newline is waiting; skip it first.

**A value that can contain spaces needs a line read; only the order of the prints changes here, never the order of the reads.**
