## Problem

**The Bitwise Coding Club in Indore welcomes every new member on the lab screen. The member's name is already read. The screen must show 2 lines: `Welcome to Parikshaa Studio`, then `Happy coding, <name>!`.**

```text
Input:  Meera
Output: Welcome to Parikshaa Studio
        Happy coding, Meera!
```

Line 1 never changes. Line 2 puts the name between `Happy coding, ` and `!`.

## Understand The Problem

In `namaste-board` you printed one line. Now the output has 2 lines, and that brings one new idea: the end of a line is also something you print.

> **Note:** A new line is a real character in the output. It is often written as `\n`. If it is missing, two lines become one long line, and the judge says Wrong Answer.

**Input.** One line with one word: the member's name. The starter has already read it into a variable called `name`.

- Can the name be empty? **No.** It has 1 to 20 letters.
- Can it have spaces or digits? **No.** Only English letters, `a` to `z` and `A` to `Z`.
- Can it be in any case, like `ZOYA` or `rAhUl`? **Yes.** We print it exactly as typed.

**Output.** Two lines. Look at each one piece by piece.

Line 1 is fixed text only:

1. `Welcome`, with a capital `W`.
2. One space, then `to`, then one space.
3. `Parikshaa` with a capital `P`, one space, and `Studio` with a capital `S`.
4. Then the line ends.

Line 2 has 3 pieces:

1. `Happy coding, `: a capital `H`, a comma right after `coding`, and one space after the comma.
2. The name, unchanged.
3. `!`, with no space before it. Then the line ends.

**Process.** We do not change anything. We only print 2 lines in the right order. The whole skill is getting every character right, including the line ends.

Here is the shape of the solution:

```text
READ name            (already done by the starter)
PRINT "Welcome to Parikshaa Studio"   then end the line
PRINT "Happy coding, " + name + "!"   then end the line
```

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `Meera` → line 1 `Welcome to Parikshaa Studio`, line 2 `Happy coding, Meera!`

Why this example? It is the first sample. It shows both lines and the exact spacing in each.

**Example 2:** `A` → line 1 `Welcome to Parikshaa Studio`, line 2 `Happy coding, A!`

Why this example? It is the shortest name allowed. Line 1 is still full length. Only line 2 gets short.

**Example 3:** `Studio` → line 1 `Welcome to Parikshaa Studio`, line 2 `Happy coding, Studio!`

Why this example? The name is the same as a word in line 1. The program must not care. Line 1 is fixed text, and line 2 just uses whatever is in `name`.

**Example 4:** `Bhagyalakshmiranjani` → line 1 `Welcome to Parikshaa Studio`, line 2 `Happy coding, Bhagyalakshmiranjani!`

Why this example? It is the longest name allowed (20 letters). In C, the char array must hold 20 letters and the end marker.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- Line 1 is the same for every test. It does not use `name` at all.
- Line 2 has the same shape as the Namaste board: fixed start, name, `!`.
- The output always has exactly 2 lines, so there are no decisions and no loops.

### Brute force

The most literal way is to build the whole screen as one text. Add every character of line 1, then a new-line character, then every character of line 2, then one more new-line character. Print the text once.

```text
screen ← empty
FOR each character c in "Welcome to Parikshaa Studio": add c to screen
add NEWLINE to screen
FOR each character c in "Happy coding, ": add c to screen
FOR each letter c in name: add c to screen
add "!" to screen
add NEWLINE to screen
PRINT screen
```

This is correct. But you have to remember both new-line characters yourself. Forget one and the output breaks. It does teach a useful fact: **the output is just characters, and the line end is one of them.**

### Optimal

Most languages have a print that ends the line for you: `print` in Python, `System.out.println` in Java, `console.log` in JavaScript. In C++ and C you add `"\n"` yourself. So use one print for each line.

```text
PRINT "Welcome to Parikshaa Studio"   (ends the line)
line ← "Happy coding, " + name + "!"
PRINT line                            (ends the line)
```

**A wrong turn.** In Java, a beginner writes `System.out.print` for line 1 and `System.out.println` for line 2. `print` does not end the line. The screen shows `Welcome to Parikshaa StudioHappy coding, Meera!` as one line. The judge says Wrong Answer. **Lesson: in Java, `println` ends the line and `print` does not.**

**Another wrong turn.** Some beginners type line 1 quickly as `welcome to parikshaa studio`. It reads the same to a person. But to the judge, `W` and `w` are different characters. Copy fixed text from the statement, letter by letter.

**One more.** Dropping the comma in line 2 gives `Happy coding Meera!`. It is one missing character, and it is still Wrong Answer.

## Writing The Solution

If the examples and the pseudocode are clear, the code is short. Check these before you submit:

- Did I print exactly 2 lines, in the right order?
- Does each line end with a new line? (In Java: `println` both times.)
- Did I copy `Welcome to Parikshaa Studio` with capital `W`, `P` and `S`?
- Is there a comma after `coding` and one space after the comma?
- Did I use the variable `name`, not the sample's name?
- Did I print nothing else, like `Enter your name`?

[[code-tabs]]

> **Note:** C++ has two ways to end a line: `"\n"` and `endl`. Both print a new line. `endl` also flushes the output each time, which is slower when you print many lines. In this course we use `"\n"`.

## Testing / Reflection

Let us dry-run the code on the sample `Meera`.

[[visual:welcome-dry-run]]

| Step | name | line | printed so far |
|---|---|---|---|
| read | `Meera` | – | – |
| first | `Meera` | – | `Welcome to Parikshaa Studio` |
| build | `Meera` | `Happy coding, Meera!` | `Welcome to Parikshaa Studio` |
| second | `Meera` | `Happy coding, Meera!` | both lines |

**What is the time complexity?** O(L), where L is the length of the name (at most 20). Line 1 has a fixed length, and line 2 grows with the name.

**What is the space complexity?** O(L) for the joined line 2. If you print the pieces one by one, you need no extra space.

**Interesting observations.**

- Line 1 is the same in every test, so any mistake in it fails every test.
- The judge ignores spaces at the end of a line, but it does not ignore a missing line end in the middle.
- One print per line keeps the code close to the output. You can see each line in the code.

**Common mistakes.**

- Using `print` instead of `println` in Java, so the 2 lines join.
- Small letters in the fixed line: `welcome to parikshaa studio`.
- Missing comma after `coding`, or a space before `!`.
- Printing the sample's name instead of `name`.

**Related problems.** Go back to `namaste-board` if line 2 felt hard. Then try `train-platform-board`, where one line has a word and a number.

**Interview follow-up.** What if the welcome needed 5 lines, and only the last line used the name? Nothing new is needed: one print per line, in order. Later, in the loops chapter, you will print many lines without writing each print by hand.

> **Note:** If your output looks right but the judge says Wrong Answer, compare it with the expected output line by line. Check the line count first, then the capitals, then the commas.

**Two lines means two line ends: print each line, and end each line.**
