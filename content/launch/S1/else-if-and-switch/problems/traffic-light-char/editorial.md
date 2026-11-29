## Problem

**One English letter `c`. Using `switch` on the `char`, print `STOP` for `R`, `WAIT` for `Y` and `GO` for `G`. Any other letter, small letters included, prints `INVALID`.**

```text
Input:  Y
Output: WAIT
```

This is a `switch` on a character instead of a number. The shape is the same as with numbers: one value, a few exact options, a `break` after each one, and a `default` for the rest. The new idea is that a `char` is case-sensitive. To the computer, `'g'` and `'G'` are 2 different characters, as different as `'g'` and `'Q'`.

## Understand The Problem

**Input.** One letter `c`. The starter has already read it into a `char` (a string of length 1 in Python and JavaScript).

- Which letters are signals? **Only 3**: capital `R`, capital `Y` and capital `G`.
- What about `r`, `y` or `g`? They are **not** signals. The statement says so plainly, so they print `INVALID`.
- Can `c` be a digit or a symbol? **No.** It is always a letter from `A` to `Z` or from `a` to `z`.

**Output.** One word in capital letters: `STOP`, `WAIT`, `GO` or `INVALID`. Exactly 1 line.

**Process.** Jump to the case for `c`, print its word, and stop.

> **Note:** In C, C++ and Java, a single character is written in single quotes, like `'R'`. Double quotes, like `"R"`, make a string. A `case` label on a `char` needs single quotes. In JavaScript the letter is a string, so its cases use `"R"`.

## Coming Up With The Solution

Let us watch the board send a few letters.

**Example 1:** `Y` → `WAIT`

Why this example? It is the first sample, and `Y` sits in the middle of the 3 cases. The switch jumps to `case 'Y':` and gives `WAIT`. If that case has no `break`, the program walks on into `case 'G':` and prints `GO` too.

**Example 2:** `g` → `INVALID`

Why this example? It is the second sample. A small `g` looks like green, but it is not the `char` `'G'`. No case matches, so `default` prints `INVALID`. Code that adds `case 'g':` to be "kind" gets this wrong.

**Example 3:** `R` → `STOP`

Why this example? It is the first case. It checks the simplest path: jump, set the word, `break`.

**Example 4:** `X` → `INVALID`

Why this example? It is a capital letter that is not a signal. It tests `default`. With no `default`, nothing is printed and the output is empty.

**Observations.**

- There are exactly 3 signal letters. All the other 49 letters are `INVALID`.
- Each case gives one word and then stops with `break`.
- Small letters need no special code at all. Because a `char` is case-sensitive, `'g'` simply does not match `'G'` and falls to `default` by itself.
- `switch` is a good fit, because we compare one value with exact options. There is no range here, like "from `A` to `F`".

### Brute force

Keep a small table from each signal letter to its word, and look the letter up:

```text
table ← { R: STOP, Y: WAIT, G: GO }
READ c
IF c is a key of table: PRINT table[c]
ELSE: PRINT "INVALID"
```

This uses a dictionary, which comes later in the course. It is a good checker, because it works in a different way from the switch, and it treats small letters the same way: they are just not keys.

### Optimal

```text
READ c
SWITCH c:
    CASE 'R': ans ← "STOP";  BREAK
    CASE 'Y': ans ← "WAIT";  BREAK
    CASE 'G': ans ← "GO";    BREAK
    DEFAULT:  ans ← "INVALID"
PRINT ans
```

In Python there is no classic `switch`, so the Python code uses `if c == "R"`, `elif c == "Y"`, `elif c == "G"` and a final `else`.

**A wrong turn: no `break` after `Y`.** Look at this piece:

```text
CASE 'Y': PRINT "WAIT"
CASE 'G': PRINT "GO";    BREAK
```

For `Y`, the switch jumps to `CASE 'Y'`, prints `WAIT`, and then runs straight into the next line, which prints `GO`. A `case` label is only a place to jump to. Once the program is inside, it keeps going until a `break` or the end. A signal that says "wait, go" at the same time is a dangerous signal.

**Another wrong turn: being kind to small letters.** Writing `case 'g': case 'G':` makes `g` print `GO`. It feels helpful, but the statement says small letters are `INVALID`. On a real board, a small letter may mean a fault in the wire, and the safe answer is to say so.

**A third wrong turn: a short ternary.** `c == 'R' ? "STOP" : c == 'Y' ? "WAIT" : "GO"` looks neat. But it has only 3 places, and the last one, `GO`, catches every other letter. There is no room left for `INVALID`. A ternary has no `default`; you must add the fourth choice yourself, and then the line is too long to read.

> **Note:** Always ask "what about every other input?" before you finish a switch. The answer belongs in `default`. Here it is `INVALID`; if you forget it, wrong letters print nothing.

## Writing The Solution

Check these before you submit:

- Do the cases use capital letters in single quotes: `'R'`, `'Y'`, `'G'`?
- Does every case end with `break`?
- Is there a `default:` that gives `INVALID`?
- Did you leave out cases for small letters?
- Do you print exactly 1 word in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `Y`.

[[visual:signal-dry-run]]

| Step | c | ans | what happens |
|---|---|---|---|
| read | Y | – | the letter is read |
| jump | Y | – | the switch looks for `case 'Y':` |
| pick | Y | WAIT | `break` ends the switch |
| print | Y | WAIT | `WAIT` is printed |

Now run `g` in your head. The switch looks for `'g'`, finds no such case, and goes to `default`. `ans` becomes `INVALID`.

**What is the time complexity?** O(1): one jump and one print. The table lookup in the brute force is also O(1).

**What is the space complexity?** O(1): 1 `char` and 1 short string.

**Interesting observations.**

- Inside the computer, a `char` is a small number. `'G'` is 71 and `'g'` is 103 in ASCII. That is why a switch on a `char` works just like a switch on an `int`, and why `'g'` and `'G'` never match.
- If the club later wants small letters to work too, the clean fix is to stack the labels on purpose: `case 'g': case 'G':`. Fall-through used on purpose is fine; here the statement forbids it.
- Java can also switch on a `String`, like `"GREEN"`. C++ cannot; there you would compare strings with an else-if ladder.

**Common mistakes.**

- Forgetting `break` after a case, so 2 words are printed.
- Adding cases for small letters that the statement calls `INVALID`.
- Leaving out `default`, so other letters print nothing.
- Writing `case "R":` with double quotes in C or C++, which does not compile for a `char`.
- Using a nested ternary with no place for `INVALID`.

> **Note:** For a switch on letters, test every case, the same letters in small form, and 1 letter that is not a case at all. Here that is `R`, `Y`, `G`, `r`, `y`, `g` and something like `X`.

**Related problems.** `day-name-switch` is the same switch idea on an `int`, with 7 cases and a `default`. `sign-of-number-ladder` also picks 1 word out of a few, but it compares with `>` and `<`, so it needs a ladder instead of a switch.

**Interview follow-up.** What if the board sends a whole word, like `RED`, `YELLOW` or `GREEN`? In Java, `switch` on a `String` works directly. In C++ you would use an else-if ladder with `==` on `std::string`. Either way, keep a `default` for words you do not know.

**In a switch on a `char`, write each case in single quotes, end it with `break`, remember that small and capital letters are different, and let `default` handle everything else.**
