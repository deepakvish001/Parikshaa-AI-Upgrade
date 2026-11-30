## Problem

**Each key pressed is one character. Print its code, and then its position in the alphabet (1 to 26) if it is a letter, or `-` if it is not. Use a function `codeOf` and a function `alphabetPosition`.**

```text
Input     Output
6         65 1
A         122 26
z         55 -
7         109 13
m         91 -
[         81 17
Q
```

`A` has code 65 and is the first letter. `7` is a digit, so it gets `-`. `[` has code 91, one more than `Z`, so it is not a letter either.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question ("do capital letters count?") changes the whole function.

Let's break the statement into its **key parts**:

- We get `t` **keys**, one character per line.
- For each key we print **two things on one line**: the code, then the position or `-`.
- The **position counts from 1**, not from 0. This is important: `a` is 1, `z` is 26.
- A **capital letter is also a letter**. `Q` and `q` both have position 17.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int codeOf(char c) {
    // return the code of c
}

int alphabetPosition(char c) {
    // return 1..26 for a letter, 0 for anything else
}
```

We don't know the bodies yet. But we know what goes in (one character) and what comes out (one number each).

### Questions about the characters

- Can a key be a space? **No**. The codes go from 33 to 126.
- Can a key be a digit? **Yes**. A digit like `7` is a character with code 55, not the number 7.
- Can it be a capital letter? **Yes**.
- Can it be punctuation like `[` or `@`? **Yes**, and these sit right next to the letters.

> **Note:** The questions look small, but each answer is a test case. "Capitals too?" means we need two groups in our check.

### Questions about the output

- One line per key, in the input order.
- The code is always printed. The position is a number only for letters.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
m   ->  109 13
```

**Why this example?** It is the simplest case: a small letter in the middle of the alphabet. Its code is 109 and `a` is 97, so it is 12 places after `a`, which makes it letter 13.

```text
Q   ->  81 17
```

**Why this example?** It is a capital letter. If our check only looks at `'a'..'z'`, this one gets a wrong `-`.

```text
[   ->  91 -
```

**Why this example?** `[` comes right after `Z` in the table. A check like "code between 65 and 122" would call it a letter by mistake, because the gap between the two letter groups holds six other characters.

We will use the first sample for our hand run: it has a capital, a small letter, a digit and a neighbour of the letters.

Some observations:

- The code needs **no work**: the character already is that number.
- The two letter groups are **in order with no gaps**: `'A'..'Z'` is 65 to 90, `'a'..'z'` is 97 to 122.
- So inside a group, the distance from the first letter tells the position.

### Brute force

The most direct idea: write the alphabet out and search it.

```python
ALPHABET = "abcdefghijklmnopqrstuvwxyz"

def alphabet_position(c):
    return ALPHABET.find(c.lower()) + 1
```

`find` returns -1 when the letter is not there, so `-1 + 1 = 0` means "not a letter". This is correct. But it can walk all 26 letters for every key, and it hides the real idea: the codes are already in order.

### Optimal

Let's use the order of the codes. For a small letter, `c - 'a'` is 0 for `a`, 1 for `b`, and 25 for `z`. The problem counts from 1, so we add 1. For a capital letter, we do the same with `'A'`.

```python
def alphabet_position(c):
    if "a" <= c <= "z":
        return ord(c) - ord("a") + 1
    if "A" <= c <= "Z":
        return ord(c) - ord("A") + 1
    return 0
```

In C++ and Java, `c - 'a'` works directly on `char`, and `(int) c` gives the code. In Python we write `ord(c)`.

Let's run it by hand on the first sample, starting from index 0:

- `A`: code 65. It is between `'A'` and `'Z'`, so the position is 65 - 65 + 1 = 1. Print `65 1`.
- `z`: code 122. Small letter: 122 - 97 + 1 = 26. Print `122 26`.
- `7`: code 55. It is in neither group, so 0, and we print `55 -`.
- `m`: code 109. 109 - 97 + 1 = 13. Print `109 13`.
- `[`: code 91. 91 is above 90 (`Z`) and below 97 (`a`), so it is in neither group. Print `91 -`.
- `Q`: code 81. 81 - 65 + 1 = 17. Print `81 17`.

> **Note:** Always check the group before you subtract. `'[' - 'A' + 1` is 27, a position that does not exist.

A wrong turn worth seeing: many first tries return `c - 'a'` and stop. Then `a` prints 0 and `z` prints 25. Every letter is one too small. **Lesson: `c - 'a'` counts from 0. When a problem counts from 1, add 1, and test with `a` and `z`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `alphabetPosition` return a value on **every** path? Yes: two `return`s inside the checks and one at the end.
- Do both groups use their own first letter (`'a'` for small, `'A'` for capitals)? Yes.
- In Java, do we print `(int) c` and not the char itself? Yes: `codeOf` returns an `int`.
- Do we print `-` when the position is 0? Yes, the harness does it.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each key, its code, its position and the printed line.

[[visual:char-code-dry-run]]

### What is the time complexity?

Each key does at most four comparisons and one subtraction, so it is `O(1)` per key and the time complexity is `O(t)` overall.

### What is the space complexity?

`O(1)` extra for the logic. We keep the output text, which is `O(t)` characters.

### Interesting observations

- A character **is** a number. `codeOf` does nothing except show it.
- The position of a letter is its **distance from the first letter of its group**, plus 1.
- Writing `'a'` instead of 97 makes the code say what it means, and you never need to remember the table.

### Common mistakes

- Forgetting the `+ 1`, so positions start at 0.
- Checking only `'a'..'z'`, so capitals print `-`.
- In Java, appending a `char` to a `StringBuilder`: it adds the character, not the code. Use `(int) c`.
- Checking "code between 65 and 122", which lets `[`, `` ` `` and four other characters in.

### Edge cases our tests check

The ends of both letter groups (`A`, `Z`, `a`, `z`), the four characters right next to them (`@`, `[`, `` ` ``, `{`), every digit, the smallest and biggest codes (33 and 126), only capital letters, and 50,000 random keys.

### Interview follow-ups

- "Turn a position back into a letter." `'a' + pos - 1`, cast to `char`.
- "Is `c` a vowel?" Find the position first, then check it against 1, 5, 9, 15 and 21.

**Reflection links a new idea to an old one: a letter's position is the same "distance from the start" idea as an index in an array, only counted from 1.**
