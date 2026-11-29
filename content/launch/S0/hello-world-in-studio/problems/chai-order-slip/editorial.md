## Problem

**Munna's chai stall gives every customer a small paper slip. For a name and a number of cups, the program must print 3 lines: `Order for: <name>`, `Cups: <cups>` and `Thank you!`.**

```text
Input:  Ravi 2
Output: Order for: Ravi
        Cups: 2
        Thank you!
```

The output has 3 lines. Only the name and the number change from customer to customer.

## Understand The Problem

This is the first problem in the chapter with more than one output line. Find the input, the process and the output, and look hard at where each line ends.

> **Note:** A new line is a real character, `\n`. The judge sees `Cups: 2` on line 2 and `Cups: 2` at the end of line 1 as different outputs, even if the words are the same.

**Input.** One line with two values, already read by the starter:

- `name`: one word of English letters, 1 to 20 letters long.
- `cups`: a whole number from 1 to 50.

A few questions about the input:

- Can the number of cups be 0? **No.** Nobody makes a slip for zero cups. The smallest value is 1.
- Can the name be in any case, like `pRiYa`? **Yes.** We print it as typed.
- Does the input have the word `Cups`? **No.** The input has only the name and the number. The words on the slip come from our program.

**Output.** Exactly 3 lines, in this order:

1. `Order for: ` and then the name. There is a colon right after `for`, then one space.
2. `Cups: ` and then the number. Again a colon, then one space.
3. `Thank you!`, which is the same for everyone.

**Process.** We do not calculate anything. We print 2 labels with values and 1 fixed line. The skill here is lines: each print must end its own line.

The shape of the solution:

```text
READ name, cups      (already done by the starter)
PRINT "Order for: " + name
PRINT "Cups: " + cups
PRINT "Thank you!"
```

## Coming Up With The Solution

Let us write a few slips by hand.

**Example 1:** `Ravi 2` → `Order for: Ravi`, `Cups: 2`, `Thank you!`

Why this example? It is the sample. It shows all 3 lines and the exact labels.

**Example 2:** `Meenakshi 15` → `Order for: Meenakshi`, `Cups: 15`, `Thank you!`

Why this example? The name is longer and the number has 2 digits. The labels and the last line stay exactly the same.

**Example 3:** `Ravi 3` → `Order for: Ravi`, `Cups: 3`, `Thank you!`

Why this example? It has the same name as the sample but a different number. A program that types `Cups: 2` from the sample would print the wrong count here.

**Example 4:** `Q 50` → `Order for: Q`, `Cups: 50`, `Thank you!`

Why this example? It has the shortest name and the biggest number. Both limits at once.

We will follow Example 1 in the dry run.

**Observations.**

- Line 3 never changes. We can print it as plain fixed text.
- Lines 1 and 2 have the same pattern: a label, a colon, one space, a value.
- The input order (name, then cups) is the same as the output order. That makes this problem kinder than it looks, but you still must not mix them up.

### Brute force

A very literal way is to build each line one character at a time, keep the 3 finished lines in a list, and then print the list line by line.

```text
lines ← empty list
first ← "Order for: " then each letter of name
second ← "Cups: " then each digit of cups
add first, second, "Thank you!" to lines
FOR each line in lines: PRINT line
```

It is correct. It is also much more code than the job needs. It does show the structure clearly: **3 separate lines, each printed with its own line end.**

### Optimal

Use 3 print statements, one per line. In Python each `print` ends the line for you. In C++ end each line with `"\n"`. In Java use `System.out.println` 3 times. In C use 3 `printf` calls, each ending with `\n`.

```text
PRINT "Order for: " + name
PRINT "Cups: " + cups
PRINT "Thank you!"
```

**A wrong turn.** In Java, a beginner writes `System.out.print` instead of `System.out.println`. Both print the text, but only `println` ends the line. The slip comes out as `Order for: Ravi Cups: 2 Thank you!` on a single line. The judge says Wrong Answer because the output has 1 line, not 3. **Lesson: know which print ends the line in your language.**

**Another wrong turn.** Someone copies the label by memory and writes `Order for Ravi`, with no colon. It reads well, but one character is missing, so the line does not match.

**And one more.** Looking at the sample, a beginner writes `printf("Cups: 2\n")`. It passes the first sample. It fails the second sample, where the answer is `Cups: 15`, and every hidden test with another count.

> **Note:** The judge ignores spaces at the end of a line and empty lines at the very end of the output. It never ignores a missing line break in the middle.

## Writing The Solution

Before you submit, check:

- Do I print exactly 3 lines?
- Is there a colon and one space after `Order for` and after `Cups`?
- Did I use the variables `name` and `cups`, not the sample's values?
- Is `Thank you!` spelt exactly, with a capital `T` and the `!`?
- Did I print nothing else, like a blank line at the start?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `Ravi 2`.

[[visual:slip-dry-run]]

| Step | name | cups | printed so far |
|---|---|---|---|
| read | `Ravi` | 2 | – |
| order | `Ravi` | 2 | `Order for: Ravi` |
| cups | `Ravi` | 2 | 2 lines, ending with `Cups: 2` |
| thanks | `Ravi` | 2 | 3 lines, ending with `Thank you!` |

**What is the time complexity?** O(L), where L is the total length of the output. The longest slip has 20 letters in the name and 2 digits in the count, so it is about 50 characters. That is tiny.

**What is the space complexity?** O(1) extra with 3 direct prints. The brute force keeps the lines in a list, which is O(L).

**Interesting observations.**

- A label like `Cups: ` is fixed text, and the value after it is a variable. Most real reports, bills and slips are built from such pairs.
- The number of print statements does not have to match the number of lines, but the number of line ends must. One print with 2 `\n` inside it can also make 3 lines.
- Python's `print("Cups:", cups)` puts one space between the 2 items by itself. That also gives `Cups: 2`. If you add your own space too, you get 2 spaces.

**Common mistakes.**

- `print` instead of `println` in Java, so all text lands on one line.
- A missing colon, or no space after the colon.
- A hard-coded count from the sample.
- Writing `Thankyou!` or `thank you!`.
- Printing the lines in another order.

**Related problems.** Try `cricket-score-line` (numbers and a slash on one line), then `birthday-banner` (2 lines with a name and an age).

**Interview follow-up.** What if each cup costs 12 rupees and the slip should show the total? Then the process step is no longer empty: you multiply `cups` by 12 before printing. You will learn arithmetic in a later chapter.

> **Note:** When you have several output lines, test your code on the sample and compare line by line, from the top. The first line that differs tells you where the bug is.

**Each line of output needs its own line end: count the lines in the statement, then count them in your output.**
