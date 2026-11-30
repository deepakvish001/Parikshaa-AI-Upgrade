## Problem

**Given `n` and then `n` integers spread over the lines in any layout (several numbers on a line, extra spaces, blank lines), print their sum, and then the largest number with the position of its first appearance.**

```
Input:
7
  4 -2

15
   -7  15 3
 
8

Output:
36
15 3
```

The 7 numbers, in order, are 4, -2, 15, -7, 15, 3 and 8. Their sum is 36. The largest is 15. It appears as number 3 and again as number 5; the first appearance counts, so the answer is `15 3`. The blank line and the line with only 1 space hold no numbers.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Line 1 holds only `n`.** After it come exactly `n` integers.
- **The layout of the numbers is free.** A line can hold 0, 1 or many numbers. There can be 1 or more spaces between numbers, spaces at the start or the end of a line, and lines that are empty or hold only spaces. None of this changes the list of numbers.
- **The numbers can be negative.** So the largest number can be negative too.
- **Positions count from 1, in reading order.** Read the numbers left to right, top to bottom, and number them 1, 2, 3, ...; the line they sit on does not matter.
- **A tie goes to the first appearance.** If the largest value appears more than once, print the smallest position.

The shape of the solution, before we know it:

```
read n -> read n numbers, wherever they are -> add them up and track the largest -> print 2 lines
```

> **Note:** This chapter is about the input template. Most judges promise only "the numbers are separated by whitespace", and whitespace means spaces and line breaks alike. A reader that thinks in lines breaks on such input; a reader that thinks in tokens does not even notice the layout. This problem makes the layout as messy as the rules allow.

### Questions about the input

- How many numbers? **Up to 2 · 10^5.**
- How big is 1 number? **From -10^9 to 10^9.** 1 number fits in an `int`.
- How big is the sum? Up to 2 · 10^5 · 10^9 = 2 · 10^14 in size. That does not fit in an `int`. Even 3 numbers of 10^9 make 3 · 10^9, past 2147483647. The sum needs `long long` in C++ and `long` in Java.
- Can a line hold only spaces? **Yes.** And a line can start with spaces.

### Questions about the output

- How many lines? **2.** Line 1 is the sum. Line 2 is the largest number, 1 space, and its first position.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the sample above → `36` and `15 3`.

**Why this example?** It has every kind of messy layout: a line that starts with spaces, a line with 2 numbers, an empty line, a line with 3 numbers and double spaces, a line with only a space. It also has a tie for the maximum, 15 at positions 3 and 5, so the first position must win.

**Example 2:** `n = 3`, then `-5` on line 2 and `-1 -9` on line 3 → `-15` and `-1 2`.

**Why this example?** Every number is negative, so the largest is -1, not 0. A program that starts its maximum at 0 prints `0 0` here. Line 3 has 2 numbers, so a reader that takes 1 number per line crashes on it.

**Example 3:** `n = 4`, then 4 numbers of 1000000000 on 2 lines → `4000000000` and `1000000000 1`.

**Why this example?** Each number fits in an `int`, but the sum, 4000000000, does not. All 4 numbers tie, so the position must stay 1.

What did our hands do? We read the numbers one by one and ignored where the line breaks were. We kept a running sum. We kept the largest number seen so far and where we saw it, and we replaced it only when a strictly bigger number came.

Observations:

- The task is the same as if all `n` numbers were on 1 line. Only the reading is different.
- 3 numbers are enough to keep: the sum, the largest so far and its position.
- The largest must start at the first number (or a value below -10^9), not at 0.
- "Strictly bigger" keeps the first position in a tie.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
find every integer in the whole text, in order
a = the n integers after the first one
sum = add all of a
best = the largest of a (walk a once)
pos = walk a from the start until a value equals best
print sum, then best and pos
```

This is clearly correct and already fast, O(n). It is our checker: it finds the numbers with a regular expression over the whole text, which is a completely different way of reading from the references, so a reading bug in 1 cannot hide in the other.

### Optimal

The plan is 1 pass with a token reader.

```
n = next token
sum = 0
for i = 1 to n:
    x = next token
    sum = sum + x
    if i == 1 or x > best: best = x; pos = i
print sum
print best, a space, pos
```

Why is this correct? A token reader returns the numbers in reading order, whatever the spaces and line breaks between them. So `x` runs through the numbers 1 to `n` in order. Every number is added once, so `sum` is the total. For the maximum: after number 1, `best` is number 1. After that it changes only when a strictly bigger number comes, so `best` is always the largest so far, and `pos` is where that value first appeared: a later equal value fails `x > best`. The whole work is O(n), and the time goes into reading.

The real question is what "next token" means in each language.

Here is the tempting wrong turn. A Java programmer reads the statement, sees "n numbers", and writes the loop they have written many times:

```
int n = Integer.parseInt(br.readLine().trim());
for (int i = 1; i <= n; i++) {
    long x = Integer.parseInt(br.readLine().trim());
    ...
}
```

On a test with 1 number per line it works. **But this gives the wrong answer!** On sample 1 it does not even give an answer. The first `readLine()` after `n` returns `"  4 -2"`, `trim()` makes it `"4 -2"`, and `Integer.parseInt("4 -2")` throws:

```
Exception in thread "main" java.lang.NumberFormatException: For input string: "4 -2"
```

The program crashes, and the judge reports a runtime error. A blank line crashes it in the same way, because `Integer.parseInt("")` throws too: `For input string: ""`. And if the numbers are packed on fewer lines than `n`, `readLine()` returns `null` at the end of the input, and `null.trim()` throws a `NullPointerException`.

> **Note:** `readLine()` gives you a line, not a number. It is the right tool when the problem talks about lines, like names with spaces. When the problem talks about numbers "separated by whitespace", a line is just packaging. Split it into tokens, and read new lines only when the current one runs out of tokens.

That is exactly what the Java reference does, with a 3-line helper:

```
static String next() throws IOException {
    while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
    return st.nextToken();
}
```

`StringTokenizer` splits a line at spaces and gives the pieces one by one. Extra spaces never make empty pieces. A blank line or a line of spaces has no tokens, so the `while` simply reads the next line. A line with 6 numbers serves 6 calls of `next()`. This helper is part of the Java template for the rest of the course. Another common choice is `StreamTokenizer`, which reads numbers straight from the stream into a `double` field `nval`; it is fast and also ignores the layout, but a `double` holds integers exactly only up to 2^53, so do not use it for values like 10^18.

The second trap is in Python, and it is the same idea in a shorter form:

```
n = int(input())
a = list(map(int, input().split()))
```

`input()` reads 1 line. So `a` holds only the numbers on line 2. On sample 1, line 2 is `  4 -2`, so `a = [4, -2]`, and the program prints `2` and `4 1`. It does not crash, which makes it worse: it prints a wrong answer that looks reasonable. If line 2 is blank, `a` is empty and `max(a)` raises `ValueError`. The fix is to read everything at once: `data = sys.stdin.buffer.read().split()`. `split()` with no argument splits at any run of spaces and line breaks and never returns empty strings, so `data[0]` is `n` and `data[1..n]` are the numbers. It is also much faster than calling `input()` many times.

The third trap is the type. Each number fits in an `int`, so `int total` feels fine. On Example 3 the true sum is 4000000000. In 32 bits it wraps by 2^32 = 4294967296, and the program prints 4000000000 - 4294967296 = -294967296. In C++ that overflow is undefined behaviour; in Java it always wraps. Use `long long` or `long` for the sum.

The fourth trap is the start of the maximum. Many people write `best = 0` out of habit. On Example 2 no number is bigger than 0, so `best` never changes and the program prints `0 0`. Start from the first number, as the references do with `i == 1 || x > best`.

**C++.** `cin >> x` already skips every space and line break before a number. So the plain loop `for (i = 1..n) cin >> x;` reads the messy layout correctly, with no extra code. The template lines `ios::sync_with_stdio(false)` and `cin.tie(nullptr)` make it fast. Do not use `getline` here: you would have to split each line yourself, and you would meet the same blank-line problems as the Java loop.

Can a line reader be made correct? Yes: read each line with `getline`, put it into a `stringstream`, and read numbers from the stream with `>>` until it is empty; keep going to the next line until you have `n` numbers. That is correct, because the inner `>>` is a token reader again. But it is 6 lines of code that do what 1 `cin >> x` already does, and every extra line is a place for a bug. Use lines only when the line itself carries meaning.

**Java.** `BufferedReader` with the `next()` helper above, `Long.parseLong(next())` for each number, the sum in a `long`, and a `PrintWriter` flushed at the end.

**Python.** 1 call: `sys.stdin.buffer.read().split()`, then `int()` on each token. Integers never overflow.

**JavaScript.** `readFileSync(0, "utf8").split(/\s+/)` splits at any run of whitespace. A leading space or a final line break leaves an empty string at the start or the end, so `.filter(Boolean)` removes them. The sum is at most 2 · 10^14 in size, below 2^53, so a plain `number` is exact.

**C.** `scanf("%lld", &x)` skips whitespace before a number, just like `cin >>`. Print with `%lld`.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is every number read as a token, never as a whole line?
- Does the reader survive a blank line, a line of spaces and a line that starts with spaces?
- Is the sum `long long` (C++) or `long` (Java)?
- Does the maximum start from the first number, not from 0?
- Is the test `x > best`, so a tie keeps the first position?
- Are the positions 1-based?

[[code-tabs]]

The C++ code is the plain template: `cin >> n`, then `n` times `cin >> x`, with the sum in `long long`. The Java code reads every token through `next()`, which pulls in new lines as needed and skips blank ones. The Python version reads the whole input in 1 call and splits it into tokens.

## Testing / Reflection

Let's run the code on sample 1 and watch the tokens arrive, whatever line they are on.

[[visual:tokens-dry-run]]

Number 1 is 4: the sum is 4 and the largest is 4 at position 1. Number 2 is -2: the sum is 2. The empty line gives no token, and the reader just moves on. Number 3 is 15, strictly bigger than 4, so the largest becomes 15 at position 3; the sum is 17. Number 4 is -7: sum 10. Number 5 is 15 again, a tie, so the position stays 3; sum 25. Number 6 is 3: sum 28. The line with only a space gives no token. Number 7 is 8: sum 36. The program prints `36` and `15 3`.

### How to see the trap on your own machine

The bug in the line reader only shows on a messy input, so make one. Save sample 1 as `in1.txt` and run every solution on it before you submit: `java Main < in1.txt`. If you only test with your own neat input, 1 number per line, the line reader passes. A quick way to make a messy copy of any input is to put all the numbers on 1 line, and another copy with 1 number per line, and check that your program prints the same answer on both.

**Time complexity:** O(n) work, plus reading the input once. Each number is read once, added once and compared once.

**Space complexity:** O(1) in C++ and Java, which read 1 number at a time. Python and JavaScript hold all the tokens, O(n).

Interesting observations:

- **Whitespace is whitespace.** For a token reader, a space, 3 spaces and a line break are the same separator.
- **A line reader is a tool for lines.** Use it when the line itself has meaning, as in names with spaces. For numbers, split lines into tokens.
- **A crash and a quiet wrong answer can come from the same idea.** Java's line-per-number loop crashes; Python's 1-line `input().split()` quietly prints a wrong sum. Both assume a layout the statement never promised.
- **The maximum needs a real start.** Starting at 0 is a hidden assumption that the numbers are positive.

How we tested it:

- The brute force, which finds the numbers with a regular expression, checked every small test.
- Almost every test has lines with several numbers and blank lines, which crash the line-per-number reader.
- In every test with more than 1 number, line 2 never holds all of them, so reading only line 2 always misses some.
- Tests with numbers close to 10^9 push the sum past 2147483647 within 3 numbers.
- Tests with only negative numbers catch a maximum that starts at 0.
- Tests with only 4 different values make the maximum appear many times, which checks the first position.
- 1 test has exactly 1 number per line, the layout the wrong readers expect, to show that the references handle it too.
- The largest test has 2 · 10^5 small numbers, about 500 KB of input.

Common mistakes:

- 1 `readLine()` per number in Java.
- `input().split()` once in Python, reading only 1 line.
- Splitting a line on `" "` (1 space) instead of any whitespace: `"4  -2".split(" ")` gives `["4", "", "-2"]`, and the empty string breaks `int()` or `parseInt`.
- An `int` sum.
- `best = 0` as the start of the maximum.
- Positions counted from 0.

Related problems in this chapter: `names-after-count` (where reading whole lines is right) and `many-cases-template` (the same token reader, used again and again for many test cases).

Interview follow-ups:

- **What if `n` is not given, and the numbers simply run to the end of the input?** Keep reading tokens until there are none: `while (cin >> x)` in C++; in Java, let `next()` return `null` when `readLine()` returns `null`; in Python, all of `data` is the list. The count is then the number of tokens you read.
- **What if the numbers can be up to 10^18?** The sum can then pass even `long long`. Use `__int128` in C++ for the sum, or `BigInteger` in Java; Python needs nothing. Each number itself still fits in `long long` and `long`, so `Long.parseLong` keeps working, but `StreamTokenizer` no longer does, because its `double` loses digits past 2^53.
- **What if the input can also use tabs?** `cin >>`, `scanf`, Python's `split()` and JavaScript's `\s+` all treat a tab as whitespace. `StringTokenizer` with no second argument splits on spaces, tabs and line breaks too. Only a hand-written `split(" ")` breaks.
- **What if line 1 can hold `n` and the first few numbers together?** A token reader does not care: `n` is simply token 0. Only a program that reads line 1 with `readLine()` and `parseInt` would break, which is 1 more reason to read every number of a problem the same way.

**Revision card:** "n numbers separated by whitespace" means any layout. Read tokens, never lines: C++ `cin >> x` after the template lines; Java `BufferedReader` + `StringTokenizer` with a `next()` helper that reads a new line when the tokens run out; Python `sys.stdin.buffer.read().split()`. Keep the sum in `long long` / `long`, start the maximum from the first number, and move it only on a strictly bigger value.

**Read numbers as tokens, not as lines: then spaces, blank lines and line breaks stop mattering.**
