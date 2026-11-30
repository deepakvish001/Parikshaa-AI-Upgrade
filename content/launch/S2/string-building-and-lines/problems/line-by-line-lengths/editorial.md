## Problem

**We get `n` full lines. Some are empty, some have spaces. Print the length of every line, then the longest line itself (the first one on a tie). Write the function `buildReport(lines)`.**

```text
Input                    Output
4                        8
Tea at 5                 0
                         20
Dal  rice  and  curd     21
Mess closed on Sunday    Mess closed on Sunday
```

`Tea at 5` has 8 characters, because its 2 spaces count. The second line is empty, so 0. `Dal  rice  and  curd` has 20: the double spaces count too. The longest line is the last one, with 21 characters, and it is printed at the end.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. With text input, the first question is always: does the input come in words or in whole lines? This problem is all about whole lines.

Let's break the statement into its **key parts**:

- We get `n` and then `n` **whole lines**. A line can be **empty**, and it can have **spaces anywhere**.
- The **length** of a line counts **every character**, spaces included.
- After the lengths we print the **longest line itself**, exactly as it was given, leading spaces and all.
- On a **tie**, the **first** longest line wins.
- The function returns the **whole output as one string**, and the program prints it **once**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string buildReport(const vector<string>& lines) {
    // for each line: add its length and '\n'
    // remember the first longest line
    // at the end: add that line and '\n'
}
```

We don't know every detail yet. But we know what goes in (a list of lines), what comes out (one big string), and that we need one variable for "the longest line so far".

### Questions about the lines

- Can a line be empty? **Yes.** Its length is 0, and we must still print that 0.
- Can a line start with spaces? **Yes.** They count.
- Can there be two spaces in a row? **Yes.** Both count.
- Can a line end with a space? **No.**
- How many lines? **Up to 10^5**, and up to 700000 characters in all.

### Questions about the output

- How many output lines? **`n + 1`**: `n` lengths and one more line.
- What if every line is empty? Then the longest line is an empty line, and the last output line is **empty**.

> **Note:** Reading whole lines is the heart of this problem. In C++, `cin >> n` leaves the end of the first line waiting. Call `getline` once to finish it, then `getline` for each line. In Java, `BufferedReader.readLine()` already gives one whole line.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Tea at 5 / (empty) / Dal  rice  and  curd / Mess closed on Sunday
->  8, 0, 20, 21, then "Mess closed on Sunday"
```

**Why this example?** It has an empty line and double spaces. A solution that reads words instead of lines gets every number here wrong.

```text
abc / xyz / mno   ->  3, 3, 3, then "abc"
```

**Why this example?** Every line has the same length. Only the tie rule decides the answer: the first line.

```text
     x / abcde   ->  6, 5, then "     x"
```

**Why this example?** The line with only one letter is the longest, because of its 5 leading spaces. The printed line must keep them.

We will hand run the first example. It has every kind of line in it.

Some observations:

- The length is just the size of the string. There is nothing to count by hand.
- To find the first longest line, keep `best` and replace it only when a line is **strictly** longer.
- An empty string is a safe start for `best`: every line is at least as long as it.

### Brute force

The first idea: walk the lines once to find the biggest length. Then walk again and take the first line with that length.

```python
top = max(len(s) for s in lines)
first = next(s for s in lines if len(s) == top)
```

This is correct. But it walks the lines twice, and it needs every line kept in memory until the end. We can do it in one walk.

### Optimal

Walk the lines once. For each line, add its length and a new line to the answer. Then compare it with `best`.

```python
def build_report(lines):
    out = []
    best = ""
    for line in lines:
        size = len(line)
        out.append(str(size))
        if size > len(best):
            best = line
    out.append(best)
    return "\n".join(out) + "\n"
```

The answer is built in one place and printed once. In C++ we add to one `string` with `+=`. In Java we `append` to one `StringBuilder`. In Python we collect pieces in a list and `join` them. With 10^5 lines, printing each length on its own, with `endl` or `System.out.println`, can be much slower than one print at the end.

Let's run it by hand on the first sample, starting from line 0:

- Line 0, `Tea at 5`: size 8. `8 > 0`, so `best = "Tea at 5"`.
- Line 1, empty: size 0. `0 > 8`? No.
- Line 2, `Dal  rice  and  curd`: size 20. `20 > 8`, so `best` is this line.
- Line 3, `Mess closed on Sunday`: size 21. `21 > 20`, so `best` is this line.
- After the loop: add `best`. The output is `8 0 20 21` and then `Mess closed on Sunday`.

A wrong turn worth seeing: reading each line with `cin >> line`. That reads one **word**. On the first sample it reads `Tea`, then `at`, then `5`, then `Dal`, and prints `3 2 1 3`. The empty line is never seen at all. **Lesson: when spaces or empty lines matter, read lines, not words.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- In C++, is there one `getline` right after `cin >> n`?
- Does `best` start as the empty string?
- Is the comparison strict `>`, so the first longest line stays on a tie?
- Is the answer built in one string and printed once?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each length, and each time `best` changes.

[[visual:line-lengths-dry-run]]

### What is the time complexity?

We look at each line once, and getting its length and adding the number to the answer is quick. Copying a line into `best` costs its length, at most once per line. So the time complexity is `O(total characters)`.

### What is the space complexity?

`O(total characters)`: the lines are kept, and the answer has one short number per line plus one line.

### Interesting observations

- The whole difficulty is in the reading. The logic is the "max with first on a tie" pattern from arrays.
- An empty line is a real line. It has a length, and it can even be the answer.
- Building the output in one string and printing once is the habit this chapter teaches.

### Common mistakes

- Reading with `cin >> line`, which reads words and skips empty lines.
- Forgetting the `getline` after `cin >> n`, so the first "line" read is the empty rest of the first line.
- Counting words instead of characters.
- Using `>=`, which keeps the last longest line.
- Trimming the spaces from the printed longest line.

### Edge cases our tests check

One empty line, every line empty, an empty line first, ties of all lines, leading spaces, long runs of spaces, lines of 1000 characters, and 10^5 short lines.

### Interview follow-ups

- "Print the shortest non-empty line." The same walk, with `<` and a check that the line is not empty.
- "Print all the longest lines." Keep the best length in one walk, then walk again.

**Reflection links a new idea to an old one: a line is just a string, and the longest line is the max pattern, once the reading keeps every space.**
