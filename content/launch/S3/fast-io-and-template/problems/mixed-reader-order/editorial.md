## Problem

**Given a count `n`, a line of `n` points and a line with a house name, print the name exactly as given, and then the total of the points and the largest single score.**

```
Input:
4
10 0 25 7
Shivaji House

Output:
Shivaji House
42 25
```

The name is the whole of line 3, `Shivaji House`, with its space. The points add up to 10 + 0 + 25 + 7 = 42, and the best single score is 25.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The input has exactly 3 lines, and they are of 2 kinds.** Lines 1 and 2 hold numbers. Line 3 holds text.
- **Numbers can be read token by token.** It does not matter how the spaces between them look; we only need the values.
- **The text must be read as a whole line.** The name can have several words, digits, and 2 or more spaces in a row. All of it must come back character for character.
- **Every score is 0 or more, and there is at least 1 event.** So the best score is well defined, and starting it at 0 is safe here.
- **The output is exactly 2 lines.** The name, then 2 numbers.

The shape of the solution, before we know it:

```
read n -> read n numbers (add, keep the max) -> read line 3 whole -> print 2 lines
```

> **Note:** This chapter builds the template you paste at the top of every solution: fast input and output in C++ and Java. The maths here is 1 sum and 1 max. The whole difficulty is reading numbers and a text line from the same input without losing anything. A fast template that reads text the wrong way fails on the very first sample.

### Questions about the input

- How many numbers? **Up to 10^5**, all on line 2. That line can be about 800 KB long.
- How big is 1 score? **From 0 to 10^6.**
- How big can the total get? 10^5 scores of 10^6 make 10^11. That is far past the `int` limit of 2147483647, so the total needs `long long` in C++ and `long` in Java.
- What can the name hold? **1 to 100 characters**: letters, digits and spaces. It never starts or ends with a space, but it can have runs of spaces inside, like `Rani  Laxmibai   House`.

### Questions about the output

- How many lines? **2.**
- What is line 1? **The name, unchanged.** Not the first word, not the words joined with single spaces.
- What is line 2? **2 integers**: the total and the best, with 1 space between them.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `4`, then `10 0 25 7`, then `Shivaji House` → `Shivaji House` and `42 25`.

**Why this example?** It is the plainest case: a name of 2 words with 1 space. A program that reads the name as a token prints only `Shivaji`. A program that reads the name with `getline` straight after the numbers prints an empty line. Both mistakes show up here at once.

**Example 2:** `3`, then `1000000 1000000 1000000`, then `Rani  Laxmibai   House` → `Rani  Laxmibai   House` and `3000000 1000000`.

**Why this example?** The name has 2 spaces after `Rani` and 3 after `Laxmibai`. A program that splits the name into words and joins them again with 1 space prints `Rani Laxmibai House`, which looks fine to a human and is still wrong. The judge compares every character inside a line.

**Example 3:** `1`, then `0`, then `Team 7` → `Team 7` and `0 0`.

**Why this example?** There is only 1 event and it has 0 points, so the total and the best are both 0. The name has a digit. A program that reads "the next number" too many times could take that `7` as a score. It is text, and it belongs to the name.

What did we do by hand? We read the first line and saw how many numbers to expect. We read those numbers one by one, kept a running total and remembered the biggest. Then we copied the last line as it was, without looking at its words at all. 2 different ways of reading: by tokens for numbers, by whole lines for text.

Observations:

- Numbers want a **token reader**: skip spaces and newlines, read 1 number.
- Text wants a **line reader**: take every character up to the end of the line.
- The hard part is the moment we switch from the first kind to the second.

### Brute force

Let's first write something we are sure is correct. In Python it is almost the statement itself.

```
n = int(readline())
points = the numbers on readline()
name = readline() without its final newline
print(name)
print(sum(points), max(points))
```

This is clearly correct. Each `readline` takes exactly 1 line, so line 3 arrives whole, with every space. It is O(n), and we keep it as the checker for the small tests. The interesting part is doing the same thing in C++ and Java with a fast template, where the readers do not behave like `readline`.

> **Note:** A token reader such as `cin >> x` or `StringTokenizer` treats every run of spaces and newlines as 1 separator. That is perfect for numbers and fatal for text. It cannot tell `Rani  Laxmibai` from `Rani Laxmibai`, and it does not know where a line ends.

### Optimal

Here is the plan for C++.

```
ios::sync_with_stdio(false); cin.tie(nullptr);
cin >> n
repeat n times: cin >> p, total += p, best = max(best, p)
cin.ignore(numeric_limits<streamsize>::max(), '\n')
getline(cin, name)
print name, then total and best
```

Why is the `ignore` line there? Look at what `cin >> p` does. It skips any spaces and newlines, reads the digits of 1 number, and stops at the first character that is not a digit. After the last score of line 2, that character is the `'\n'` at the end of the line. `cin` does not eat it. It is still waiting at the front of the input.

Here is the tempting wrong turn. Someone reads the numbers with `cin >>`, then writes `getline(cin, name);` for the text, because `getline` is the function for lines. They test it in their head, and it feels right. **But this gives the wrong answer!** `getline` reads up to the next `'\n'`, and the next `'\n'` is the one left over from line 2. So it reads 0 characters and returns an empty string. On sample 1 the program prints an empty line, then `42 25`. The name is never read at all.

The fix is to throw away the rest of line 2 first. `cin.ignore(numeric_limits<streamsize>::max(), '\n')` skips every character up to and including the next `'\n'`. Now the front of the input is the first letter of the name, and `getline` takes the whole line 3. A shorter fix you will see is `getline(cin >> ws, name)`. `ws` skips all whitespace, which also removes the leftover `'\n'`. It is fine here because a name never starts with a space. If a text line could start with spaces, `ws` would eat them too, so `ignore` is the exact tool.

The second trap is the one the chapter warns about loudest. The first 2 lines of every fast C++ template are `ios::sync_with_stdio(false);` and `cin.tie(nullptr);`. By default, `cin` and C's `scanf` share 1 input, character by character, so you can mix them freely, but `cin` is slow. `sync_with_stdio(false)` cuts that link. From then on `cin` has its own buffer and fills it in large blocks, and `scanf` keeps its own separate buffer.

Now imagine a template that turns off the sync, reads `n` with `cin`, and then reads the scores with `scanf("%lld", &p)` because someone pasted an old loop. We ran exactly that on our judge. On sample 1, `cin >> n` filled its buffer with the whole input, which had arrived in the pipe all at once. Every `scanf` found nothing left and failed. The program printed:

```
10 0 25 7
0 0
```

The scores stayed 0, and `getline` read line 2 as the name. On a test with 10^5 scores the result changed: `cin` took only the first block of a few KB, so `scanf` started reading somewhere in the middle of line 2. The total came out as 49343725623 instead of 49939567451. Wrong in a different way, but always wrong.

> **Note:** The same split happens on the output side. After `sync_with_stdio(false)`, `printf` and `cout` have 2 separate buffers. We ran a program that printed the name with `printf` and the numbers with `cout`. On sample 1 the output was `42 25` first and `Shivaji House` second, because `cout`'s buffer was written before `printf`'s at exit. Rule: after you turn off the sync, use only `cin` and `cout`.

What about the second template line, `cin.tie(nullptr)`? By default `cin` is tied to `cout`: before every read, `cin` flushes whatever `cout` holds. That is polite in a chat with a human, who must see the question before typing the answer, but it costs 1 flush per read. Untying them removes those flushes. It does not change what is read or the order of your own output, so it is safe here. The only place it needs care is an interactive problem, where the judge waits for your line before it sends the next one; there you flush by hand after every line you send, with `cout.flush()` or `endl`, because nobody else will.

**Java.** Here the fast template is a `BufferedReader`, and the plan is:

```
BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
n = Integer.parseInt(br.readLine().trim())
StringTokenizer st = new StringTokenizer(br.readLine())
repeat n times: p = Long.parseLong(st.nextToken()), total += p, best = max(best, p)
name = br.readLine()
```

`readLine()` always returns 1 whole line without its `'\n'`, so there is no leftover to skip. The `StringTokenizer` splits only line 2. The trap in Java is the popular template method `next()`, which gives the next token and reads a new line whenever the current one runs out. It is great for numbers. If you call `next()` for the name, you get `Shivaji`, because a token ends at the first space. Our wrong Java solution does exactly that.

The other famous Java trap is `Scanner`. `sc.nextInt()` followed by `sc.nextLine()` returns an empty string, for the same reason as `cin >>` and `getline`: `nextInt()` leaves the end of the line unread. `Scanner` is also slow for 10^5 numbers, which is why our templates never use it.

**Python.** `sys.stdin.readline()` reads 1 line and keeps its `'\n'`. Remove only that, with `rstrip("\n")`, not with a plain `strip()`, which would also cut spaces at the ends of a line. Never `split()` the name: `" ".join(name.split())` turns `Rani  Laxmibai` into `Rani Laxmibai`. The reference reads all input at once and splits it into lines with `split("\n")`.

**JavaScript.** Read all of standard input once and split it on `"\n"`. Line 3 is then `lines[2]`, whole. The total is at most 10^11, far below 2^53, so plain numbers are exact.

**C.** C has only 1 input library, so there is nothing to mix. After the numbers, `scanf(" %100[^\n]", name)` reads the name: the leading space skips the end of line 2, and `%[^\n]` takes every character up to the end of line 3.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- After `sync_with_stdio(false)`, is there no `scanf`, `printf`, `getchar` or `puts` anywhere?
- Is the rest of line 2 skipped before `getline`?
- Is the name read as a whole line, never as a token?
- Are `total` and `best` 64-bit?
- Is the output built once, with `'\n'`, and printed once?

[[code-tabs]]

The C++ code reads `n` and the scores with `cin`, keeps the total and the best, skips the end of line 2 with `cin.ignore`, and reads the name with `getline`. The Java code uses 1 `BufferedReader` for all 3 lines and a `StringTokenizer` only for line 2. The Python version cuts the whole input into lines and keeps line 3 untouched.

## Testing / Reflection

Let's run the code on sample 1 and watch the numbers go in and the name come out whole.

[[visual:slip-dry-run]]

Event 1 gives 10 points, so the total is 10 and the best is 10. Event 2 gives 0, so nothing changes. Event 3 gives 25: the total is 35 and the best becomes 25. Event 4 gives 7: the total is 42, and the best stays 25. Then line 3 is read whole as `Shivaji House`, 13 characters including the space. The answer is `Shivaji House`, then `42 25`.

### Checking it at home

Spaces are invisible on a screen, so test them with a tool that shows them. Save sample 2 as `in2.txt` and run:

```
g++ -std=c++17 -O2 main.cpp -o main
./main < in2.txt | cat -A
```

`cat -A` prints a `$` at the end of every line and shows other hidden characters too. The right program prints `Rani  Laxmibai   House$` and `3000000 1000000$`. You can count the 2 and 3 spaces with your eyes. The empty-`getline` bug shows a line that is only `$`. A Windows file shows `^M$`, which is the hidden `'\r'`. If a name came out with single spaces, you see that at once as well.

Do the same for sample 3 with `in3.txt`. The name `Team 7` ends in a digit, so it is a good check that the digit stays in the name and does not sneak into the numbers. Run both samples like this before every submit; it takes 10 seconds.

**Time complexity:** O(n + L), where L is the length of the name. Every score is read once and the name is copied once.

**Space complexity:** O(1) besides the input buffer. We never store the scores, only the total and the best.

Interesting observations:

- **A token reader and a line reader are 2 different tools.** Use the first for numbers, the second for text, and know which one you are holding.
- **The leftover newline is the classic switch-over bug.** It appears in C++ (`cin >>` then `getline`) and in Java (`nextInt()` then `nextLine()`).
- **`sync_with_stdio(false)` is a promise.** You promise to use only C++ streams. Break it, and the 2 buffers read or write in an order you did not plan.
- **Spaces inside a line are compared.** Our judge forgives spaces at the end of a line, but not spaces inside it, so `Rani  Laxmibai` must keep both.

How we tested it:

- The brute force, which reads with `readline`, checked every small test.
- Names with runs of 2 to 4 spaces catch every reader that splits the name into words.
- Names with digits, like `Team 7` and `10 20`, catch code that treats them as more numbers.
- Tests with 10^5 scores of 10^6 push the total to 10^11 and make line 2 about 800 KB, so `cin` and `scanf` really fight over the buffer.
- Every test has a name, so the empty-`getline` bug fails all of them.

Common mistakes:

- `getline` right after `cin >>`, without `cin.ignore`.
- `scanf` or `printf` after `ios::sync_with_stdio(false)`.
- Reading the name with `cin >> name`, `next()` or `split()`.
- `strip()` on the name line in Python when only the newline should go.
- `int` for the total.
- `Scanner` with `nextInt()` and then `nextLine()` in Java, which returns an empty name for the same reason as the C++ `getline`.

Related problems in this chapter: `names-after-count` (more text lines after a count) and `command-lines-reader` (lines whose first word says how to read the rest).

Interview follow-ups:

- **What if the file was saved on Windows, with `"\r\n"` at the end of each line?** In C++ `getline` then keeps a `'\r'` at the end of the name, and the printed name has an invisible extra character. The C++ reference removes a final `'\r'` just in case; Java's `readLine()` already removes it.
- **What if there are `q` slips in 1 file, each with its own count, points and name?** Wrap the same 3 steps in a loop. The `ignore` before every `getline` matters even more, because a forgotten newline now breaks every slip after the first.
- **What if the number of events is not given and line 2 simply ends?** Read line 2 whole with `getline` or `readLine()`, then split it with a `stringstream` or a `StringTokenizer`, and count the tokens.

**Revision card:** numbers with a token reader, text with a line reader. In C++, after `sync_with_stdio(false)`, only `cin` and `cout`; call `cin.ignore(numeric_limits<streamsize>::max(), '\n')` before `getline`. In Java, 1 `BufferedReader`: `readLine()` for lines, `StringTokenizer` for a line of numbers. Total in 64 bits.

**Read numbers as tokens and text as whole lines, skip the newline in between, and never mix `scanf` with `cin` after you turn off the sync.**
