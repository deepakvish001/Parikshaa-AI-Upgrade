## Problem

**The Annapurna ration shop in Sinnar calls families by token number. The number is already read into `t`. The speaker must say `Token <t>, please come to counter 1.` on one line.**

```text
Input:  7
Output: Token 7, please come to counter 1.
```

The number goes between the fixed start `Token ` and the fixed end `, please come to counter 1.`.

## Understand The Problem

In the first 2 problems the variable was a word. Here it is a number. That changes very little in the output, but it brings two new traps: extra spaces around the number, and zeros in front of it.

> **Note:** A number in the output is just its digits. The number 7 is printed as one character, `7`. It is not `07` or `007`, even if a shop display looks like that.

**Input.** One line with one integer: the token number. The starter has already read it into an integer variable called `t`.

- What is the smallest token? **1.** Tokens start at 1, not 0.
- What is the largest? **999.** So `t` has 1, 2 or 3 digits.
- Can it have a sign or zeros in front, like `+7` or `007`? **No.** The input is plain digits.

**Output.** One line. Look at it piece by piece:

1. `Token`, with a capital `T`, then **one** space.
2. The number `t`, with no zeros in front.
3. A comma `,` right after the number, with no space before it.
4. One space, then `please come to counter 1`.
5. A full stop `.` at the very end.

**Process.** None. We print fixed text, the number, and more fixed text. The counter is always 1, so the only thing that changes is `t`.

Here is the shape of the solution:

```text
READ t               (already done by the starter)
PRINT "Token " + t + ", please come to counter 1."
```

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `7` → `Token 7, please come to counter 1.`

Why this example? It is the first sample. It shows the comma right after the number and the full stop at the end.

**Example 2:** `1` → `Token 1, please come to counter 1.`

Why this example? It is the smallest token. Now the line has the digit 1 twice: once from `t` and once from the fixed counter. Only the first one comes from the input.

**Example 3:** `100` → `Token 100, please come to counter 1.`

Why this example? It ends in zeros. The zeros at the end of a number are real digits and must stay. Only zeros in front are wrong.

**Example 4:** `999` → `Token 999, please come to counter 1.`

Why this example? It is the largest token. It fits easily in an `int`, so no special type is needed.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- The output is the input number with the same fixed text on both sides.
- The length of the output is the number of digits of `t` plus 33.
- The counter number 1 is part of the fixed text. It never comes from the input.

### Brute force

The most literal way does not even treat the token as a number. Keep it as the text you read, like `"7"`. Then build the line one character at a time: the 6 characters of `Token `, each digit of the text, then each character of the fixed end. Print the result.

```text
out ← empty
FOR each character c in "Token ": add c to out
FOR each digit c in token_text: add c to out
FOR each character c in ", please come to counter 1.": add c to out
PRINT out
```

This is correct, and it shows that printing a number means printing its digits. But it is long, and every loop is a place for a mistake.

### Optimal

Every language can print a number next to text. In Python join `"Token "`, `str(t)` and the fixed end with `+`. In Java the `+` turns `t` into text for you. In C use `printf` with `%d`. In C++ send the pieces to `cout` with `<<`, or join them with `to_string(t)`.

```text
line ← "Token " + t + ", please come to counter 1."
PRINT line
```

**A wrong turn.** In Python, a beginner writes `print("Token", t, ", please come to counter 1.")`. It looks neat. But `print` puts one space between the items it gets. The output is `Token 7 , please come to counter 1.`, with a space before the comma. The judge says Wrong Answer. **Lesson: when the comma must touch the number, join the pieces yourself, or use an f-string.**

**Another wrong turn.** A ration shop display often shows `007`. So a C beginner writes `printf("Token %03d, ...", t)`. The `%03d` pads the number with zeros to 3 digits. Token 7 becomes `Token 007,`. It passes for tokens 100 to 999 and fails for every smaller token.

**One more.** Copying the sample, `Token 7, please come to counter 1.`, passes the first sample and fails every other test.

## Writing The Solution

If the examples and the pseudocode are clear, the code is short. Check these before you submit:

- Did I use the variable `t`, not the sample's 7?
- Is there exactly one space between `Token` and the number?
- Is the comma right after the number, with no space before it?
- Did I print the number plainly, with no `%03d` or other padding?
- Is the full stop at the end, and is the counter 1?

[[code-tabs]]

> **Note:** In Python, `print(a, b)` adds a space between `a` and `b`. That is handy for many outputs, but not when a comma or full stop must touch a value. Then use `+` or an f-string like `f"Token {t}, ..."`.

## Testing / Reflection

Let us dry-run the code on the sample `7`.

[[visual:token-dry-run]]

| Step | t | line | printed |
|---|---|---|---|
| read | `7` | – | – |
| build | `7` | `Token 7, please come to counter 1.` | – |
| print | `7` | `Token 7, please come to counter 1.` | `Token 7, please come to counter 1.` |

**What is the time complexity?** O(1). The number has at most 3 digits and the fixed text never changes, so the work is the same small amount for every token.

**What is the space complexity?** O(1). The joined line has at most 36 characters.

**Interesting observations.**

- Text and numbers mix freely in output. The judge only sees characters.
- Zeros at the end of a number are real. Zeros in front are never printed unless the statement asks for them.
- Spaces around a value are the most common output bug for beginners in Python.

**Common mistakes.**

- A space before the comma, from `print` with commas.
- Zeros in front of the token: `007`.
- Missing the full stop at the end.
- Printing the sample's token instead of `t`.

**Related problems.** Try `roll-call-present` next: a bigger number and a colon instead of a comma. Go back to `namaste-board` to compare a word in the middle of a line with a number in the middle.

**Interview follow-up.** What if the shop had 3 counters, and the token said which one? Then the input would have a second number, and you would print it in place of the fixed 1. You will see two values on one line in `train-platform-board`.

> **Note:** When you see Wrong Answer on a line with a number, look at the characters right next to the number first. Most bugs live there.

**A number in the output is just its digits: no spaces around it unless the format has them, and no zeros in front.**
