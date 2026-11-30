## Problem

**Ganga Nashta Corner prints a small card for each dish. The name, the price and a type letter (`V` for veg, `N` for non-veg) are already read into a string, an `int` and a `char`. Print them on one line in the form `<item> | Rs <price> | <type>`.**

```text
Input:   Samosa 15 V
Output:  Samosa | Rs 15 | V
```

3 values, 3 different types, one line of output with fixed text between them.

## Understand The Problem

This problem puts 3 kinds of boxes side by side: a string for text, an `int` for a whole number and a `char` for one character. Each box was chosen for the kind of value it holds. Our job is to print their values with the right fixed text around them.

> **Note:** A `char` holds exactly one character, like `V`. A string holds a row of characters, like `Samosa`. In C++ and Java you write a char in single quotes, `'V'`, and a string in double quotes, `"V"`.

**Input.** One line with 3 values: the name, the price and the type letter. The starter has read them into `item`, `price` and `kind`.

- How long can the name be? **1 to 15 letters**, no spaces.
- What is the price range? **1 to 1000 rupees.** A whole number, so `int` is plenty: 1000 is far below 2147483647.
- What can the letter be? **Only capital `V` or capital `N`.**
- Must we keep the name's case, like `chai` or `MASALADOSA`? **Yes.**

**Output.** One line, built from 5 pieces. Look at the sample card `Samosa | Rs 15 | V` and split it:

1. The name: `Samosa`.
2. Fixed text: ` | Rs `. That is a space, a bar, a space, `Rs`, and a space.
3. The price: `15`.
4. Fixed text: ` | `. A space, a bar, a space.
5. The letter: `V`.

**Process.** None, really. We only join the 5 pieces in order.

```text
READ item, price, kind          (already done by the starter)
PRINT item + " | Rs " + price + " | " + kind
```

## Coming Up With The Solution

Let us check the plan on a few inputs by hand.

**Example 1:** `Samosa 15 V` → `Samosa | Rs 15 | V`

Why this example? It is the sample. It shows all 5 pieces and the exact spacing.

**Example 2:** `Biryani 180 N` → `Biryani | Rs 180 | N`

Why this example? The letter is `N` and the price has 3 digits. The fixed text does not change when the values change.

**Example 3:** `Rs 20 N` → `Rs | Rs 20 | N`

Why this example? The dish name is the word `Rs`. It looks odd, but the rule is the same: the name comes first, then the fixed text. A program that searches the output for `Rs` would get confused; a program that just prints the pieces does not.

**Example 4:** `chai 7 V` → `chai | Rs 7 | V`

Why this example? The name is in small letters, and the price has one digit. We print the name as typed, not `Chai`.

**Observations.**

- Only 3 pieces change from card to card: name, price, letter. The 2 pieces of fixed text are the same on every card.
- Every `|` has exactly one space on each side.
- The price is printed as a plain number. There is no `.00` and no comma, because it is an `int`.

### Brute force

A careful way is to make a list of the 3 parts first: the name, then `Rs ` joined with the price, then the letter. Then glue the parts one at a time with ` | ` between them.

```text
parts ← [item, "Rs " + price, kind]
line ← parts[0]
line ← line + " | " + parts[1]
line ← line + " | " + parts[2]
PRINT line
```

This is correct, and it shows something useful: the card is really 3 fields with the same separator ` | `. But it takes 5 lines to do what one line can do, and every extra step is one more place to slip.

### Optimal

Join all 5 pieces in one expression and print it.

```text
card ← item + " | Rs " + price + " | " + kind
PRINT card
```

In Python, `price` is a number, so turn it into text with `str(price)` before you join it. In C++, `to_string(price)` does the same, or you can send each piece to `cout` with `<<`. In Java, once the line has started with a string, `+` turns the `int` and the `char` into text for you. In C, one `printf` with `%s`, `%d` and `%c` does it all.

**A wrong turn.** A beginner writes `cout << item << "|Rs " << price << "|" << kind;`. On screen `Samosa|Rs 15|V` looks almost the same. But the judge compares every character, and the spaces around `|` are missing. The verdict is Wrong Answer. **Lesson: spaces in the fixed text are characters, exactly like letters.**

**Another wrong turn (C only).** The C starter reads the letter with `" %c"`, with a space before `%c`. If you write `"%d%c"` instead, `%c` takes the very next character, which is the space after the price. So `kind` holds a space, and the card ends with `| ` and no letter. The space before `%c` tells `scanf` to skip spaces first.

> **Note:** In Java, be careful when a line starts with a `char` and an `int`. `kind + price` is arithmetic: Java adds the letter's character code and the price, and prints a number. Start with a string, as in `item + " | Rs " + ...`, and every `+` after that joins text.

## Writing The Solution

Check these before you submit:

- Is there exactly one space on each side of both bars?
- Is there a space between `Rs` and the price, and is it `Rs` with a small `s`?
- Did I print the letter from `kind`, not a fixed `V`?
- In C, does the format string have `%s`, `%d` and `%c` in that order?

[[code-tabs]]

> **Note:** When a format has many small pieces, write the sample output on paper and draw a line under each space. Then compare your code piece by piece. It takes 20 seconds and saves a Wrong Answer.

## Testing / Reflection

Let us dry-run the code on the sample `Samosa 15 V`.

[[visual:menu-card-dry-run]]

| Step | item | price | kind | card |
|---|---|---|---|---|
| read | `Samosa` | 15 | `V` | – |
| card | `Samosa` | 15 | `V` | 5 pieces joined |
| print | `Samosa` | 15 | `V` | printed as 1 line |

The card is the only new value. The 3 input boxes are never changed.

**What is the time complexity?** O(L), where L is the length of the name (at most 15). The price has at most 4 digits and the letter is 1 character, so the line has at most about 30 characters. Building and printing it takes one step per character.

**What is the space complexity?** O(L) for the joined card. With `cout` or `printf` you can print the pieces without joining them.

**Interesting observations.**

- 3 types meet in one line, but the output is plain text. Printing turns every value into characters.
- The type of each box comes from its range: up to 1000 fits in `int`, one letter fits in `char`, a word needs a string.
- Fixed separators like ` | ` are common in real reports, so it is worth getting them exactly right now.

**Common mistakes.**

- No spaces around `|`.
- `Rs15` with no space, or `Rs.` with a dot.
- In C, `%c` with no space before it, which reads the space.
- Printing `V` from the sample instead of the variable `kind`.

**Related problems.** Look back at `char-grade-card`, where a `char` grade is printed in a fixed format too, and then try `train-coach-reverse`, where 4 numbers change places with swaps.

**Interview follow-up.** What if the card must show `Veg` or `Non-veg` instead of the letter? Then the program has to choose between 2 texts based on `kind`. That needs an `if`, which you will meet in the next module.

**A card is variables with fixed text between them: copy the fixed text, spaces and all, and print the variables in order.**
