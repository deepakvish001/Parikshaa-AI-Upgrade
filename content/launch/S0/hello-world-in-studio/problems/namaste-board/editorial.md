## Problem

**The gate board of Saraswati Vidyalaya greets every visitor. The guard types the visitor's first name, and the board must show `Namaste, <name>!` on one line.**

```text
Input:  Asha
Output: Namaste, Asha!
```

The name `Asha` goes between the fixed words `Namaste, ` and the mark `!`.

## Understand The Problem

Do not jump to the code. Read the statement slowly and find the three parts of every program: input, process, output.

> **Note:** In an interview, and on the judge, the exact output format is part of the problem. Before you write code, say the output out loud, character by character.

**Input.** One line with one word: the name. The starter has already read it into a variable called `name`.

- Can the name be empty? **No.** It has 1 to 20 letters.
- Can it have spaces or digits? **No.** Only English letters, `a` to `z` and `A` to `Z`.
- Can it be in any case, like `MOHAN` or `dEePa`? **Yes.** We print it exactly as typed.

**Output.** One line. Look at it piece by piece:

1. The word `Namaste` with a capital `N`.
2. A comma `,` right after it, with no space before the comma.
3. **One** space.
4. The name, unchanged.
5. An exclamation mark `!`, with no space before it.

**Process.** There is almost none: we only join the pieces. That is the point of this first problem. The whole skill is getting the output exactly right.

Here is the shape of the solution before we know the details:

```text
READ name            (already done by the starter)
PRINT "Namaste, " + name + "!"
```

We have the input, the output and a rough plan. Let us test the plan on examples.

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `Asha` → `Namaste, Asha!`

Why this example? It is the sample. It shows the normal case and the exact spacing.

**Example 2:** `A` → `Namaste, A!`

Why this example? It is the shortest name allowed. A program that assumes "at least 2 letters" would break here.

**Example 3:** `dEePa` → `Namaste, dEePa!`

Why this example? It checks the case rule. We must not "fix" the name to `Deepa`. The judge expects the name as typed.

**Example 4:** `Vishwanathanarayanan` → `Namaste, Vishwanathanarayanan!`

Why this example? It is the longest name allowed (20 letters). In C, a char array that is too small would cut it.

We will follow Example 1 in the dry run, because it is the sample you can see, and it has every piece of the output.

**Observations.**

- The output always has the same fixed text around the name. Only the middle changes.
- The length of the output is the length of the name plus 10 (`Namaste, ` has 9 characters and `!` has 1).
- Nothing in the input changes the fixed text. So there are no decisions and no loops.

### Brute force

The most careful way is to build the line one character at a time: first the 9 characters of `Namaste, `, then each letter of the name, then `!`. Then print it.

```text
out ← empty
FOR each character c in "Namaste, ": add c to out
FOR each letter c in name: add c to out
add "!" to out
PRINT out
```

This is correct. It is also more work than we need, and every extra line is one more place for a mistake. It does show something useful: **the output is just three pieces in a row.**

### Optimal

Since the output is three pieces in a row, print them in a row. In C++ use `<<` to send each piece to `cout`, or join them with `+` into one string. In Java join them with `+` inside `System.out.println`.

```text
line ← "Namaste, " + name + "!"
PRINT line
```

**A wrong turn.** A common first try is to print `Namaste` and `name` as two separate items with a space between them, like `cout << "Namaste" << " " << name`. It looks fine on screen, but it prints `Namaste Asha!` with no comma. The judge says Wrong Answer. **Lesson: copy the fixed text from the statement, including every comma and space.**

**Another wrong turn.** Some beginners look at the sample and print `Namaste, Asha!` directly. It passes the first sample and fails every hidden test with another name. The judge runs many inputs, not just the one you see.

## Writing The Solution

If the examples and the pseudocode are clear, the code is short. Check these before you submit:

- Did I use the variable `name`, not a fixed word from the sample?
- Is there a comma after `Namaste` and exactly one space after the comma?
- Is the `!` right after the name, with no space?
- Did I print nothing else, like `Enter your name`?
- In C, is the char array big enough for 20 letters and the end marker? (32 is safe.)

[[code-tabs]]

> **Note:** Look how short the code is. The real work was reading the output format carefully. That habit will save you many Wrong Answers in later chapters.

## Testing / Reflection

Let us dry-run the code on the sample `Asha`.

[[visual:namaste-dry-run]]

| Step | name | line | printed |
|---|---|---|---|
| read | `Asha` | – | – |
| build | `Asha` | `Namaste, Asha!` | – |
| print | `Asha` | `Namaste, Asha!` | `Namaste, Asha!` |

**What is the time complexity?** O(L), where L is the length of the name (at most 20). Printing L characters takes L steps.

**What is the space complexity?** O(L) for the joined line. With `cout << ... << ...` you can print the pieces without joining them, which needs no extra space.

**Interesting observations.**

- The fixed text is the same for every test; only the variable part changes. Most output in this course works like this.
- A program can look right on the sample and still be wrong. The hidden tests use other names, so always use the variable.
- Spaces and commas are characters too. The judge compares them like letters.

**Common mistakes.**

- Missing comma, or a space before the comma (`Namaste , Asha!`).
- Two spaces after the comma.
- Changing the case of the name.
- Printing a prompt like `Enter name:` first.

**Related problems.** Try `two-line-welcome` next (two lines instead of one), then `train-platform-board` (a word and a number in one line).

**Interview follow-up.** What if the board should show the name in capital letters? Then the process step changes: you convert the name before printing. You will learn how in S2, when we work with strings.

> **Note:** Keep a line in your mistake diary for every Wrong Answer here, even a missing comma. Output mistakes are the most common ones in the first month.

**Reflection connects the new idea to the old one: input → process → output, and the output must match exactly.**
