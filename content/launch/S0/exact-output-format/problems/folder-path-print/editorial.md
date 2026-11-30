## Problem

**Mr. Yadav, the lab assistant at an ITI, writes each new trainee's folder path on a slip. The path is `D:\Projects\`, then the user name, then `\code`.**

```text
Input:  Nandini
Output: D:\Projects\Nandini\code
```

The output has 3 backslashes. Each one is a single character, and that is exactly what makes this problem tricky.

## Understand The Problem

In the last problem we printed a quote with `\"`. Here we must print the backslash itself. The backslash is the character that starts every escape sequence, so it needs an escape of its own.

> **Note:** Inside a string in C, C++, Java, JavaScript and Python, `\\` prints **one** backslash. The code has 2 characters; the output has 1. If you write only one, the language reads it as the start of some other escape.

**Input.** One word: the user name. The starter has already read it into `name`.

- Can the name have 1 letter? **Yes.** It has 1 to 15 letters.
- Can it be in any case, like `SHRADDHA` or `arjunK`? **Yes.** We print it as typed.
- Can it be a word like `code` or `Projects`? **Yes.** We still print it in its place.

**Output.** One line, built from these pieces:

1. `D:`
2. a backslash
3. `Projects`
4. a backslash
5. the name
6. a backslash
7. `code`, and then the newline.

There are no spaces anywhere in the line, and no forward slashes.

**Process.** None. We join the name with 2 fixed pieces of text.

Here is the shape of the solution:

```text
READ name                       (already done by the starter)
PRINT the fixed start + name + the fixed end
```

## Coming Up With The Solution

The key is to know how each backslash looks in code and in the output.

| In code | In the output |
|---|---|
| `\\` | `\` |
| `\n` | a new line |
| `\"` | `"` |

**Example 1:** `Nandini` → `D:\Projects\Nandini\code`

Why this example? It is the sample. It shows all 3 backslashes: 2 before the name and 1 after it.

**Example 2:** `B` → `D:\Projects\B\code`

Why this example? It is the shortest name. Almost the whole line is fixed text, so every backslash in the fixed text must be right.

**Example 3:** `n` → `D:\Projects\n\code`

Why this example? The output contains a backslash followed by `n`. In the output these are just 2 plain characters. In code, the string `"\n"` would be a newline, which is exactly why you must write `"\\"` and then the name separately.

**Example 4:** `code` → `D:\Projects\code\code`

Why this example? The name equals a fixed word. The program must not treat it in any special way.

We will follow Example 1 in the dry run.

**Observations.**

- The output is always the name plus the same 17 characters.
- The name never touches the escape: we add it with `+` or `%s`, outside the fixed strings. So a name like `n` cannot turn into a newline.
- A forward slash `/` needs no escape. That is why it is tempting, and why it is wrong here.

### Brute force

A literal way avoids escapes completely. Put the 4 parts in a list, and join them with the backslash character, written by its code `chr(92)` in Python.

```text
parts ← ["D:", "Projects", name, "code"]
path ← parts[0]
FOR each later part p: path ← path + backslash + p
PRINT path
```

This is correct, and it shows the real structure: 4 parts and 3 backslashes between them. But it uses a list and a loop for something that one print can do.

### Optimal

Write the fixed parts as strings with `\\` for each backslash, and put the name between them.

```text
path ← "D:\\Projects\\" + name + "\\code"
PRINT path
```

**A wrong turn.** Some learners type forward slashes, `D:/Projects/Nandini/code`, because they compile without trouble. The judge compares characters, and `/` is not `\`. **Lesson: when a character is hard to type, learn its escape. Do not replace it with a different character.**

**Another wrong turn.** In Python, a learner hears "backslashes must be doubled" and also uses a raw string, `r"D:\\Projects\\"`. A raw string turns escapes off, so both backslashes stay, and the output is `D:\\Projects\\Nandini\\code`. Use one or the other: `\\` in a normal string, or a raw string with single backslashes, never both.

**A third wrong turn.** In JavaScript, `"D:\Projects\\"` has one single backslash before `P`. JavaScript reads `\P` as just `P`, and prints `D:Projects\Nandini\code`. C and C++ compilers give a warning for the same mistake. Read warnings; they often point at exactly this.

## Writing The Solution

Check these before you submit:

- Does my output have exactly 3 backslashes?
- Is every backslash in my code written as `\\`?
- Did I avoid forward slashes and raw strings?
- Is there a colon right after `D`?
- Are there no spaces in the line?

[[code-tabs]]

> **Note:** In C, `printf("D:\\Projects\\%s\\code\n", name)` has 4 escape sequences: 3 backslashes and 1 newline. The `%s` is not an escape; it is where `printf` puts the name.

## Testing / Reflection

Let us dry-run the code on the sample `Nandini`.

[[visual:folder-path-dry-run]]

| Step | name | path | printed |
|---|---|---|---|
| read | `Nandini` | – | – |
| build | `Nandini` | `D:\Projects\Nandini\code` | – |
| print | `Nandini` | `D:\Projects\Nandini\code` | `D:\Projects\Nandini\code` |

**What is the time complexity?** O(L), where L is the length of the name (at most 15). The fixed parts always have the same length.

**What is the space complexity?** O(L) for the joined path, or O(1) extra if you print the pieces one after the other.

**Interesting observations.**

- The string in memory holds 1 backslash for each `\\` you typed. The doubling exists only in the source code.
- A debugger or the editor's "inspect" view may show the string with `\\` again. That is the editor writing it back as code; the real text still has one.
- The rule for `\\` is the same in all 5 languages of this course, so one habit covers them all.
- Windows paths use backslashes, and web addresses use forward slashes. Programs that mix them up are a common source of real bugs.

**Common mistakes.**

- Forward slashes instead of backslashes.
- A single backslash in code, so one escape is wrong.
- A raw string and doubled backslashes together.
- A space around the name.

**Related problems.** Look back at `quote-the-captain` for the other escape in this chapter. Then try `tab-separated-bill`, where `\t` prints a tab that must not be replaced with spaces.

**Interview follow-up.** How many characters does the C string `"\\\\"` print? It prints 2 backslashes. Each pair `\\` in code becomes 1 character in the output.

> **Note:** Before you print any text with a backslash, read your string from left to right and pair up every `\` with the character after it. Each pair is one escape and becomes one character in the output.

**To print a backslash, escape the escape character: `\\` in code is one `\` in the output.**
