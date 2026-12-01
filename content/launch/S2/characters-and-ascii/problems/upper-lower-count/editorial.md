## Problem

**We get one line of text. We must count its capital letters, small letters, digits and other characters (spaces count as other), and print the four counts. We write `groupOf(c)` and `countGroups(s)`.**

```text
Input              Output
Gate No. 7B        3 4 1 3
```

Capitals `G`, `N`, `B`; small letters `a`, `t`, `e`, `o`; one digit `7`; and three others: two spaces and a dot.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Is a space an 'other' character?" sounds obvious, but it decides how you read the input.

Let's break the statement into its **key parts**:

- We get **one line**, and it **has spaces**. So we must **read the whole line**.
- Every character falls into **exactly one of four groups**: capital, small, digit, other.
- "Other" is **everything that is left**: spaces, dots, brackets, `_`, `@` and so on.
- We print **four numbers** in a fixed order. They always add up to the length of the line.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int groupOf(char c) {
    // 0 capital, 1 small, 2 digit, 3 other
}

vector<int> countGroups(const string& s) {
    vector<int> cnt(4, 0);
    // one box per group
    return cnt;
}
```

We don't know the checks yet. But we know what goes in (one character, or the line), what comes out (a group number, or four counts), and that `cnt` is a **count array** with 4 boxes, one per group.

### Questions about the line

- Can it be empty? **No**. At least 1 character.
- How long can it be? **Up to 10^5 characters.**
- Can it have several spaces in a row? **Yes**. Each one counts.
- Does it start or end with a space? **No**. So reading tools that trim the ends cannot hurt us.

### Questions about the characters

- Which characters can appear? **Printable ASCII**, codes 32 (space) to 126 (`~`).
- Is `_` a letter? **No**. It is other.
- Is a digit a letter? **No**. Digits have their own group.

> **Note:** "The four counts add up to the length" is a free check. If your numbers do not add up, some character fell through every test, or was counted twice.

### Questions about the output

- Four numbers, one line, single spaces. Each is at most 10^5, so an `int` is enough.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Hello World  ->  2 8 0 1
```

**Why this example?** It is the easiest one with a space. A solution that reads only one word prints `1 4 0 0`.

```text
[Room_204] Hi^  ->  2 4 3 5
```

**Why this example?** It has the signs `[`, `]`, `_` and `^`. Their codes sit between `Z` (90) and `a` (97). A careless letter check counts them as letters.

```text
Gate No. 7B  ->  3 4 1 3
```

**Why this example?** Every group appears, there are two spaces, and it is short. We will use it for our hand run.

Some observations:

- Each group is **one block of codes with no gaps**: `'A'` to `'Z'`, `'a'` to `'z'`, `'0'` to `'9'`. One block needs exactly two comparisons.
- "Other" needs no test of its own. If a character is in none of the three blocks, it is other.
- The groups are numbered 0 to 3, so the group number can be the **box index** of a count array.

### Brute force

The most direct idea: write out every capital, every small letter and every digit as text, and look each character up.

```python
upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
lower = "abcdefghijklmnopqrstuvwxyz"
digits = "0123456789"
u = sum(1 for c in s if c in upper)
l = sum(1 for c in s if c in lower)
d = sum(1 for c in s if c in digits)
```

The others are `len(s) - u - l - d`. This is correct. But each lookup walks a list of up to 26 characters, and the lists are long to type. Since each block has no gaps, two comparisons do the same job.

### Optimal

1. `groupOf(c)`: if `c >= 'A' && c <= 'Z'`, return `0`. Else if `c >= 'a' && c <= 'z'`, return `1`. Else if `c >= '0' && c <= '9'`, return `2`. Otherwise return `3`.
2. `countGroups(s)`: start `cnt = {0, 0, 0, 0}`, and for each character do `cnt[groupOf(c)]++`.

This is the "the value is the index" idea from count arrays: the group number goes straight into the box.

Let's run it by hand on `Gate No. 7B`, starting from index 0:

- `G`: group `0`, `cnt = [1, 0, 0, 0]`.
- `a`, `t`, `e`: group `1` three times, `cnt = [1, 3, 0, 0]`.
- space: no block matches, group `3`, `cnt = [1, 3, 0, 1]`.
- `N`: group `0`, `cnt = [2, 3, 0, 1]`.
- `o`: group `1`, `cnt = [2, 4, 0, 1]`.
- `.` and the space: group `3` twice, `cnt = [2, 4, 0, 3]`.
- `7`: group `2`, `cnt = [2, 4, 1, 3]`.
- `B`: group `0`, `cnt = [3, 4, 1, 3]`.

The answer is `3 4 1 3`, and `3 + 4 + 1 + 3 = 11`, the length of the line.

A wrong turn worth seeing: it is tempting to test "is it a letter?" with one range, `c >= 'A' && c <= 'z'`, and then split by `c >= 'a'`. On `[Room_204] Hi^` that counts `[`, `_`, `]` and `^` as capitals and prints `6 4 3 1`. **Lesson: the capital block and the small block are separate, with six signs in the gap, so test each block on its own.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does each block use both ends, like `c >= 'a' && c <= 'z'`? Yes.
- Does the space reach group `3`? Yes, it matches no block.
- Do we read the whole line with `getline` or `readLine`? Yes.
- Do the four counts add up to the length? Yes, every character goes to exactly one box.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each character, its group, and the box that grows.

[[visual:four-groups-dry-run]]

### What is the time complexity?

`groupOf` does at most six comparisons, and we call it once per character, so the time complexity is `O(n)` for a line of `n` characters.

### What is the space complexity?

`O(1)` extra: a count array of 4 boxes, whatever the length of the line.

### Interesting observations

- A count array does not need letters as boxes. Any small group number works as an index.
- Checking blocks in a chain of `if ... else if` means each character lands in exactly one group.
- The sum of the counts is a built-in self-test.

### Common mistakes

- One range `'A'..'z'` for letters, which lets in `[ \ ] ^ _` and `` ` ``.
- Reading with `cin >> s` or `next()`, which stops at the first space.
- Skipping spaces when counting "other".
- Writing the codes 65, 90, 97 and 122 by hand and getting one wrong. `'A'` and `'z'` say what they mean.

### Edge cases our tests check

The first and last character of every block, the six signs between `Z` and `a`, lines with several spaces in a row, lines with only digits or only capitals, a single character, and lines of 10^5 characters.

### Interview follow-ups

- "Is this a strong password?" Check that every one of the four counts is at least 1, and that the length is at least 8.
- "Count every character separately." Use 128 boxes and the code itself as the index: `cnt[(int)c]++`.

**Reflection links a new idea to an old one: grouping characters is a count array whose index is a group number, the same tool you used for marks and ages.**
