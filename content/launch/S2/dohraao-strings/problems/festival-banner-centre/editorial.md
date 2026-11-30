## Problem

**A board is `w` columns wide. For each line of text, print it in the centre of the board, with `*` filling the empty columns. When the number of stars is odd, the extra star goes on the right.**

```text
Input          Output
11 3           DIWALI MELA
DIWALI MELA    **WELCOME**
WELCOME        *SALE 50%**
SALE 50%
```

`DIWALI MELA` already fills 11 columns, so it gets no stars. `WELCOME` has 7 characters and needs 4 stars: 2 and 2. `SALE 50%` has 8 characters and needs 3 stars: 1 on the left and 2 on the right.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Read the rules about spaces and about the odd star slowly: they decide the reading method and one division.

Let's break the statement into its **key parts**:

- We get a **width** `w` and `t` **lines** of text.
- Each line is read as a **whole line**. A space inside it is a real character, and it counts in the length.
- The number of stars is `pad = w − length`. It is **split between two sides**.
- When `pad` is **odd**, the **right** side gets the extra star.
- Every output line is exactly `w` characters long.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read w and t, then eat the rest of that first line
    // for each of the t lines:
    //     read the whole line with getline
    //     pad = w - length; left = pad / 2; right = pad - left
    //     print left stars, the line, right stars
    return 0;
}
```

### Questions about the input

- Can a line have spaces inside? **Yes**. So `cin >> s` or Java `next()` is the wrong tool: it stops at the first space.
- Can a line start or end with a space? **No**. That matters, because some judges trim lines.
- Can a line be longer than `w`? **No**. So `pad` is never negative.
- Can a line be exactly `w` long? **Yes**. Then `pad = 0` and there are no stars.

### Questions about the output

- One banner line per input line, in the same order.
- Each banner is exactly `w` characters, with no extra space at the end.

## Coming Up With The Solution

Let's look at a few examples first.

```text
w = 11    WELCOME     ->  **WELCOME**
```

**Why this example?** It is the plain case: `pad = 4` is even, so both sides get `2`.

```text
w = 11    SALE 50%    ->  *SALE 50%**
```

**Why this example?** `pad = 3` is odd. It tests the rule about the extra star, and the space inside the line counts as a character.

```text
w = 11    DIWALI MELA ->  DIWALI MELA
```

**Why this example?** The line fills the board. `pad = 0`, so the code must print zero stars on both sides without breaking.

Some observations:

- The two sides always add up to `pad`. So once we know the left side, the right side is `pad − left`.
- Integer division rounds down. `3 / 2` is `1`. So `left = pad / 2` is the **smaller** half, and `right = pad − left` is the **bigger** half. That is exactly "the extra star goes right".
- The work per line is one subtraction, one division, and building one line of `w` characters.

### Brute force

The most direct idea is to add the stars one at a time. Add one on the right, then one on the left, then one on the right again, until the line is `w` long. Because we start on the right, an odd star ends up on the right.

```python
side = "right"
while len(banner) < w:
    if side == "right":
        banner = banner + "*"
        side = "left"
    else:
        banner = "*" + banner
        side = "right"
```

This is correct, and with `w ≤ 200` it is fast enough. But it rebuilds the string for every star, and the rule about the odd star is hidden in the order of the `if`. If someone starts on the left by mistake, the answer changes quietly.

### Optimal

Count the stars once. Let's run it by hand on the first sample, starting from line 0:

- Line 0 is `DIWALI MELA`, length `11`. `pad = 11 − 11 = 0`, `left = 0`, `right = 0`. Print the line as it is.
- Line 1 is `WELCOME`, length `7`. `pad = 4`, `left = 4 / 2 = 2`, `right = 4 − 2 = 2`. Print `**WELCOME**`.
- Line 2 is `SALE 50%`, length `8`. `pad = 3`, `left = 3 / 2 = 1`, `right = 3 − 1 = 2`. Print `*SALE 50%**`.

All three match the expected output. A small function keeps the rule in one place:

```python
def centre_line(line, w):
    pad = w - len(line)
    left = pad // 2
    right = pad - left
    return "*" * left + line + "*" * right
```

> **Note:** After `cin >> w >> t`, the end of the first line is still waiting in the input. The first `getline` would read that empty rest. Eat it once before the loop. Java's `In` class here has `nextLine()` for whole lines, and it starts from the next line after the numbers.

A wrong turn worth seeing: a common first try is `left = (pad + 1) / 2`, "to be fair to the left". It passes `WELCOME`, because `4` is even. On `SALE 50%` it prints `**SALE 50%*`. **Lesson: when a statement gives a rule for the odd case, test an odd case by hand before you trust the formula.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read each text line with `getline` (C++) or `nextLine()` (Java), not word by word? Yes.
- Do we eat the rest of the first line before the loop? Yes.
- Is `left` the rounded-down half and `right = pad − left`? Yes.
- Do we collect the output in one string or `StringBuilder` and print once? Yes, with `'\n'` and no `endl`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, line by line: the length, the stars on each side and the banner.

[[visual:festival-banner-centre-dry-run]]

### What is the time complexity?

Each banner has `w` characters, so building it is `O(w)`. For `t` lines the time complexity is `O(t · w)`, which is also the size of the output. We cannot do better than printing the output once.

### What is the space complexity?

`O(w)` for one banner, and `O(t · w)` if we keep the whole output in one string before printing.

### Interesting observations

- "Round down for the left, the rest goes right" is one division and one subtraction. No `if` for odd or even.
- The space inside a line is a character like any other. Reading by words would lose it.
- A line as long as the board is not a special case: `pad = 0` makes both sides empty.

### Common mistakes

- Putting the extra star on the left with `(pad + 1) / 2`.
- Putting every star on one side, which pushes the text to an edge.
- Reading the lines with `cin >> s` or `next()`, so `SALE 50%` becomes two lines.
- Forgetting to eat the end of the first line, so the first banner is made from an empty line.

### Edge cases our tests check

A board of width `1`, a one-character line on a board of `200`, lines exactly `w` long, odd and even pads next to each other, two spaces in a row inside a line, punctuation at both ends, and `4000` lines of the widest board.

### Interview follow-ups

- "What if the extra star had to go on the left?" Swap the roles: `right = pad / 2`, `left = pad − right`.
- "What if a line could be longer than `w`?" Ask first: cut it, or wrap it onto the next line? Each choice is a different program.

**Reflection links a new idea to an old one: centring is just integer division from the very first chapter, applied to the length of a string.**
