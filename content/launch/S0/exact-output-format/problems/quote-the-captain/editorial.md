## Problem

**Before the district kabaddi final, the school newsletter prints one line from the team captain: the name, then ` said `, then `We will win` inside double quotes.**

```text
Input:  Pranali
Output: Pranali said "We will win"
```

The name changes from test to test. The rest of the line, quotes included, never changes.

## Understand The Problem

The output looks like plain text, and it is. The hard part is not the output. The hard part is writing the double quote inside your code, because in C, C++, Java and JavaScript a `"` is also the mark that ends a string.

> **Note:** The quote characters are part of the expected output. The judge compares them like letters. A single quote `'` is a different character from a double quote `"`, even though they look alike.

**Input.** One word: the captain's name. The starter has already read it into `name`.

- Can the name have 1 letter? **Yes.** It has 1 to 20 letters.
- Can it be in any case, like `MEHUL` or `dEvAnSh`? **Yes.** We print it as typed.
- Can it have spaces? **No.** It is one word of English letters.

**Output.** One line. Look at it piece by piece:

1. The name, unchanged.
2. One space, the word `said`, one space.
3. A double quote `"`.
4. The 3 words `We will win`, with single spaces between them.
5. A double quote `"`, right after `win`.

There is no space between the opening quote and `We`, and no space between `win` and the closing quote.

**Process.** None. We join the name with a fixed piece of text.

Here is the shape of the solution:

```text
READ name                       (already done by the starter)
PRINT name + the fixed text: said "We will win"
```

## Coming Up With The Solution

The new skill is the **escape sequence** `\"`. Inside a string, a backslash followed by a quote means "put a quote character here, and do not end the string". The backslash itself is not printed.

**Example 1:** `Pranali` → `Pranali said "We will win"`

Why this example? It is the sample. It shows the space before `said`, and both quotes touching the words inside them.

**Example 2:** `Q` → `Q said "We will win"`

Why this example? It is the shortest name. The fixed part is the same length for every name, so with a short name the fixed part is most of the line. Every quote and space in it must be right.

**Example 3:** `dEvAnSh` → `dEvAnSh said "We will win"`

Why this example? It checks the case rule. We do not change the name, and we do not change `We` or `win` either.

**Example 4:** `We` → `We said "We will win"`

Why this example? The name is the same as the first quoted word. Only the exact quote marks and spaces tell the 2 parts apart, so the line must be copied character by character.

We will follow Example 1 in the dry run.

**Observations.**

- The output is always the name plus the same 19 characters: ` said `, 2 quotes, and `We will win`.
- In code, each quote takes 2 characters (`\"`), but in the output it is 1 character.
- Python and JavaScript also let you wrap the text in single quotes, like `' said "We will win"'`, so the double quotes need no backslash. C, C++ and Java do not allow that for strings.

### Brute force

A literal way avoids the escape completely. Build the line one character at a time, and add the quote by its character code, `chr(34)` in Python.

```text
out ← empty
FOR each letter c in name: add c to out
FOR each character c in " said ": add c to out
add the quote character to out
FOR each character c in "We will win": add c to out
add the quote character to out
PRINT out
```

This is correct, but it is long, and it hides a simple idea behind a lot of steps. It does show that each quote is just one more character in the line.

### Optimal

Write the fixed part as one string with `\"` for each inner quote, and print the name and that string together.

```text
line ← name + " said \"We will win\""
PRINT line
```

**A wrong turn.** A learner who cannot get the double quote to work switches to single quotes: `said 'We will win'`. The program now runs, but it prints a different character. Wrong Answer. **Lesson: do not change the output to fit your code. Change your code to fit the output.**

**Another wrong turn.** Some learners write the opening `\"` and then forget the closing one: `" said \"We will win"`. The program compiles, and the line ends with `win`. The second quote is missing, and the judge sees it.

**A third wrong turn.** `" said \" We will win \""` puts a space inside each quote. On screen it looks friendly. To the judge it has 2 extra characters.

## Writing The Solution

Check these before you submit:

- Is there one space before `said` and one space after it?
- Does every inner quote in my code have a backslash before it?
- Do I have exactly 2 quotes in the output, one opening and one closing?
- Are there no spaces inside the quotes?
- Did I print the name as typed?

[[code-tabs]]

> **Note:** In C the same `\"` works inside `printf`. The line `printf("%s said \"We will win\"\n", name)` has 3 escape sequences: 2 quotes and 1 newline.

## Testing / Reflection

Let us dry-run the code on the sample `Pranali`.

[[visual:captain-dry-run]]

| Step | name | line | printed |
|---|---|---|---|
| read | `Pranali` | – | – |
| build | `Pranali` | `Pranali said "We will win"` | – |
| print | `Pranali` | `Pranali said "We will win"` | `Pranali said "We will win"` |

**What is the time complexity?** O(L), where L is the length of the name (at most 20). The fixed part always has the same length.

**What is the space complexity?** O(L) for the joined line, or O(1) extra if you print the name and the fixed part one after the other.

**Interesting observations.**

- What you type in code and what appears in the output are not always the same. `\"` is 2 characters in code and 1 in the output.
- The backslash is a signal to the compiler, not part of the text.
- Single and double quotes are different characters. So are straight quotes and the curly quotes that some word processors add. Always type quotes in your code editor, not in a document.

**Common mistakes.**

- Single quotes instead of double quotes.
- The closing quote is missing.
- Spaces inside the quotes.
- No space before or after `said`.

**Related problems.** Next try `folder-path-print`, where the backslash itself must be printed. Then look back at `line-per-value` for newlines.

**Interview follow-up.** How would you print a line that has a backslash and a quote next to each other, like `\"`? Each one needs its own escape: `\\` for the backslash and `\"` for the quote, so the code has 4 characters for 2 in the output.

> **Note:** When a program will not compile after you add quotes, look at the colours in the editor. If the text after your quote changes colour, the string ended too early, and a `\` is missing.

**An escape sequence lets you print a character that would otherwise break your string: `\"` prints one double quote.**
