## Problem

**Print the roll numbers `1` to `n` on one line, separated by a comma and a space, with no separator after the last number.**

```
Input:
5

Output:
1, 2, 3, 4, 5
```

There are 5 numbers and 4 separators. The line ends with `5`, not with `5, `.

## Understand The Problem

Let's not jump to code. This looks like the easiest problem in the chapter, and that is exactly why it is useful. The answer is clear. The hidden question is: how much work does the computer do while it builds the line?

> **Note:** In an interview, a "print the list" question is often a test of two things: an exact output format, and whether you know what string building costs in your language.

Break the statement into parts:

- **Numbers `1` to `n`, in order.** No sorting, no gaps.
- **Separated by `, `.** That is 2 characters: a comma, then a space.
- **No separator after the last number.** The judge compares the line exactly, so `1, 2, 3, ` is wrong.

The shape of the solution, before we know it:

```
line(n) -> "1, 2, ..., n"
```

### Questions about the input

- How large can `n` be? **Up to 10^5.**
- Can `n` be 1? **Yes.** Then the line is just `1`.

### Questions about the output

- How long is the line? Every number has at most 6 digits, plus 2 separator characters. For `n = 10^5` the line has 688893 characters. That is large, but it fits easily in memory.
- How many separators? Exactly `n − 1`, one between each pair of neighbours.

Now we know the input, the output and the two dangers: the format (no trailing separator) and the cost of building a long line.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** `n = 1` → `1`.

**Why this example?** It has zero separators. Any program that always adds a comma fails here first.

**Example 2:** `n = 5` → `1, 2, 3, 4, 5`.

**Why this example?** It shows the rule: 5 numbers, 4 separators. The separator lives *between* numbers, not after each one.

**Example 3:** `n = 12` → `1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12`.

**Why this example?** The pieces now have different lengths (1 and 2 digits), so you cannot build the line by a fixed pattern of characters. Each number must be turned into text.

There are two clean ways to place the separators:

- Put `, ` **before** every number except the first.
- Or collect all pieces in a list and **join** them with `, `. A join puts the separator only between pieces.

Both give `n − 1` separators. A tempting third way is to write `, ` after every number and trust that nobody notices the last one. **But this gives the wrong answer!** For `n = 5` it prints `1, 2, 3, 4, 5, `. The judge compares exactly, so the extra comma and space make the whole line wrong.

### Brute force

The most direct idea is to grow a string:

```
s = ""
for i in 1..n:
    if i > 1: s = s + ", "
    s = s + text(i)
print s
```

The output is right. The time is not. In Java, a `String` can never change. So `s = s + x` does not add to `s`; it makes a brand-new string and copies every old character into it, then adds `x`.

Let's count the copying. When the line is `L` characters long, one more `+` copies about `L` characters. The line grows from 0 to 688893 characters over 2 · 10^5 additions, so the average copy is about half the final length. In total that is about 7 · 10^10 characters copied. Copying memory is fast, but not that fast: when we tried it, `n = 10^5` took about 12 seconds against a limit of 2. The verdict is Time Limit Exceeded.

> **Note:** If a line of total length `L` is built by `k` additions to an unchangeable string, the cost is about `k · L / 2`. Here both grow with `n`, so the cost is O(n²), even though the code has only one loop.

This is the lesson of the problem: **one loop does not always mean O(n).** You must also count the work hidden inside each line of the loop.

### Optimal

Use a buffer that can grow in place:

- **Java:** `StringBuilder`. `append` writes into spare room at the end. When the room runs out, it doubles its size and copies once. Doubling means each character is copied only a few times on average, so the whole build is O(L).
- **C++:** one `std::string` with `+=`. It also grows in place with spare room. But `s = s + x` makes a new string each time, which is as slow as the Java trap. Calling `reserve` first removes even the regrowth.
- **Python:** put the pieces in a list and call `", ".join(parts)` once. Python strings cannot change either. CPython sometimes makes `s += x` fast, but that is a detail of one interpreter, not a promise.
- **JavaScript:** an array and `join(", ")`.

Then print the line **once**. A million tiny prints are slow too, because each print call has its own cost.

## Writing The Solution

Sanity checks before the code:

- Does `n = 1` print just `1`, with no comma?
- Is the separator exactly 2 characters, `,` then a space?
- Is the line built in a growing buffer (`StringBuilder`, `std::string` with `+=`, a list), not by `s = s + x`?
- Is the line printed once, followed by one newline?

[[code-tabs]]

> **Note:** In the C++ and Java code, `if (i > 1)` adds the separator before every number except the first. In the Python code, `join` does the same job.

## Testing / Reflection

Let's run the Python code on `n = 5` and watch the pieces collect.

[[visual:roll-call-dry-run]]

**Time complexity:** O(L), where `L` is the length of the line. Since every number has at most 6 digits, `L` is at most 8 · n, so this is O(n).

**Space complexity:** O(L) for the line itself, about 0.7 MB for `n = 10^5`.

Interesting observations:

- **Hidden work is still work.** `s = s + x` looks like 1 step but is really `len(s)` steps.
- **Doubling the buffer is the trick.** Growing by a fixed amount would again be O(n²); growing by doubling keeps the total O(n).
- **Exact output is part of the answer.** One extra comma turns a correct algorithm into a wrong submission.

Common mistakes:

- A trailing `, ` after the last number.
- Using `String s += ...` in a Java loop (Time Limit Exceeded).
- Printing each number with its own print call, which is slow in Java and in C++ without fast I/O.

Related problems in this chapter: `running-best-score` (another long output line built once) and `loop-shape-counter` (counting the work a loop does).

Interview follow-ups:

- What if the separator were different for the last pair, like `1, 2, 3 and 4`? Join the first `n − 1` pieces with `, `, then add ` and ` and the last one.
- What if you must print the numbers in reverse? Same buffer, loop from `n` down to 1.

**Revision card:** separator before every piece except the first; build in a growing buffer; print once.

**One loop can still be O(n²): count the work inside each line, not just the lines.**
