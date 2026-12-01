## Problem

**Turn every letter of a word, small or capital, into its position in the alphabet (1 to 26), and print the positions in order with spaces. Use a function `positionOf` inside a function `letterPositions`.**

```text
Input     Output
DiwALi    4 9 23 1 12 9
```

`D` is the 4th letter, `i` the 9th, `w` the 23rd, `A` the 1st and `L` the 12th. The case does not change the position.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can the word have capitals?" is the question that splits one formula into two.

Let's break the statement into its **key parts**:

- We get **one word** of letters, and **any letter can be small or capital**.
- Each letter becomes **one number from 1 to 26**. This is important: we count from 1, not 0.
- `D` and `d` give the **same number**, 4.
- We print the numbers **in the order of the word**, separated by **single spaces**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int positionOf(char c) {
    // 1..26, the same for a capital and its small letter
}

vector<int> letterPositions(const string& s) {
    // positionOf every letter, in order
}
```

We don't know the bodies yet. But we know one letter gives one number, and the word gives a list.

### Questions about the word

- Can it be empty? **No**. At least 1 letter.
- How long can it be? **Up to 10^5 letters**, so the output can have 10^5 numbers.
- Can it have digits or spaces? **No**. Every character is a letter.
- Can capitals and small letters mix inside the word? **Yes**, in any pattern.

> **Note:** "Every character is a letter" lets us write `if small ... else capital`. If digits were allowed, the `else` would need its own check.

### Questions about the output

- Exactly one number per letter.
- One space between numbers, no space at the end.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
abc   ->  1 2 3
```

**Why this example?** It is the simplest case: small letters from the start of the alphabet. It shows the `+ 1` at once, because `'a' - 'a'` is 0 and we need 1.

```text
JK    ->  10 11
```

**Why this example?** Only capitals. A formula built for small letters gives negative numbers here.

```text
DiwALi ->  4 9 23 1 12 9
```

**Why this example?** Capitals and small letters take turns, and the letter `i` appears twice in different places. We will use it for our hand run.

Some observations:

- `'a'..'z'` are codes 97 to 122, and `'A'..'Z'` are 65 to 90. Both groups are **in order with no gaps**.
- So inside each group, "distance from the first letter" plus 1 is the position.
- The answer for one letter **does not depend** on the other letters.

### Brute force

The most direct idea: write both alphabets out, find the letter, and use its place.

```python
SMALL = "abcdefghijklmnopqrstuvwxyz"
CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def position_of(c):
    if c in SMALL:
        return SMALL.index(c) + 1
    return CAPS.index(c) + 1
```

This is correct. But each letter can scan up to 26 places, and the lists are only a slow copy of what the codes already know.

### Optimal

Let's subtract the first letter of the right group:

```python
def position_of(c):
    if "a" <= c <= "z":
        return ord(c) - ord("a") + 1
    return ord(c) - ord("A") + 1
```

In C++ and Java it is `c - 'a' + 1` or `c - 'A' + 1` straight on the `char`.

Let's run it by hand on `DiwALi`, starting from index 0:

- `D`: not small, so 68 - 65 + 1 = 4.
- `i`: small, 105 - 97 + 1 = 9.
- `w`: small, 119 - 97 + 1 = 23.
- `A`: capital, 65 - 65 + 1 = 1.
- `L`: capital, 76 - 65 + 1 = 12.
- `i`: 9 again.

We print `4 9 23 1 12 9`.

> **Note:** Test your formula on the four ends: `a` and `A` must give 1, `z` and `Z` must give 26. Those four letters catch almost every mistake here.

A wrong turn worth seeing: a common idea is "make every letter small first, then use `c - 'a' + 1`", written as `c + 32` because capitals are 32 below small letters. But `c + 32` on a letter that is **already small** moves it out of the alphabet: `'i' + 32` is 137, and the position comes out as 41. **Lesson: a case change is safe only after you check the group. "Make it small" means "if it is a capital, add 32".**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does each group subtract **its own** first letter? Yes: `'a'` for small, `'A'` for capitals.
- Is the `+ 1` there in both branches? Yes.
- Does `letterPositions` keep the order of the word? Yes, it appends one by one.
- Does the print put a space **between** numbers only? Yes: a space before every number except the first.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each letter, its position, and the list growing.

[[visual:letter-positions-dry-run]]

### What is the time complexity?

Each letter needs one or two comparisons and one subtraction, so `O(1)` per letter and the time complexity is `O(n)` for a word of `n` letters.

### What is the space complexity?

`O(n)` for the list of positions. We could print as we go and use `O(1)` extra, but returning a list keeps the function easy to test.

### Interesting observations

- A capital and its small letter are the **same position in two groups**. That is why `c - 'a'` and `c - 'A'` give the same number for `d` and `D`.
- Positions 1 to 26 are just indices 0 to 25 plus 1. Most code works with 0 to 25 and adds 1 only when it prints.
- The reverse is easy: position `p` is the letter `'a' + p - 1`.

### Common mistakes

- Using `c - 'a' + 1` on capitals, which gives -31 to -6.
- Forgetting the `+ 1`, so `a` prints 0.
- Changing case with `c + 32` or `c - 32` without checking the group.
- Printing a space after the last number.

### Edge cases our tests check

A single `a`, a single `Z`, a capital repeated, `z` repeated, the same letter in both cases, a name with only its first letter capital, every letter in both cases, only `a`, `z`, `A` and `Z`, and words of 100,000 letters.

### Interview follow-ups

- "Add up the positions of a name to get its number." Sum `positionOf(c)`; the sum is at most 26 · n.
- "Turn a list of positions back into a word." For each `p`, print `(char)('a' + p - 1)`.

**Reflection links a new idea to an old one: a letter's position is its array index in a 26-box alphabet, counted from 1 instead of 0.**
