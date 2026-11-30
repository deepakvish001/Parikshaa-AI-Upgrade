## Problem

**A log has `m` command lines with blank lines among them. `add` writes numbers into a name's list, `note` gives a name a text that may hold spaces, and `sum`, `max` and `show` ask about a name. Answer every question in order.**

```
Input:
9
note ravi Flat B-12, ring bell twice
add ravi 3 120 80 -50

add priya 2 200 150
sum ravi
max ravi
show ravi
   
add ravi 1 300
max ravi
show priya

Output:
150
120
Flat B-12, ring bell twice
300
NO NOTE
```

Ravi gets a note and the numbers 120, 80 and -50. His total is 150 and his largest number is 120. His note is the whole rest of its line, spaces and comma included. The empty line after the 2nd command and the line with 3 spaces after the 6th are blank: they are skipped, and they are not among the 9 commands. After Ravi gets 300 more, his largest number is 300. Priya has numbers but no note.

The state we must keep is small and easy. The hard part of this problem is the reading. Most input we have seen so far was a stream of tokens: numbers and words split by any whitespace, where a newline means nothing. Here the newline means everything. It ends a command, it ends a note, and a line with nothing on it is not a command at all. So we need a reader that works with whole lines, and that can still read tokens inside a line when it wants to.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **The log is read in order.** A `sum` counts only the numbers written before it.
- **Every name has 2 separate things:** a list of numbers and a note. `add` touches only the list, `note` touches only the note.
- **A note's text is the rest of its line.** It starts right after the space that follows the name, and it ends at the end of the line. Spaces inside it, even 2 or 3 in a row, are part of it.
- **A blank line is not a command.** It is empty, or it holds only spaces. It can stand anywhere after line 1, even after the last command, and `m` does not count it.
- **Only questions print.** `add` and `note` print nothing.

The 5 commands, written out:

| Command | Meaning | Prints |
|---|---|---|
| `add NAME k a1 ... ak` | append `k` numbers to the list of `NAME` | nothing |
| `note NAME TEXT` | set the note of `NAME` to `TEXT` | nothing |
| `sum NAME` | the total of the list | a number, 0 for an empty list |
| `max NAME` | the largest number of the list | a number, or `EMPTY` |
| `show NAME` | the latest note | the text, or `NO NOTE` |

The shape of the solution, before we know it:

```
read line 1 -> m; then read lines: skip blank ones, cut each command by its spaces, update the name's state or answer from it -> print all answers at once
```

> **Note:** In a token problem, "1 2" on 1 line and "1" and "2" on 2 lines are the same input. In this problem they are not. Before you write a reader, decide what the newline means in your input. Here it ends a command.

### Questions about the input

- How many commands? **From 1 to 10^5.** Each command must be handled in about O(1) or O(length of its line).
- How long is the input? **At most 10^6 characters.** Reading it all is cheap if we read it in big blocks, not 1 character at a time.
- How many numbers? **At most 2 · 10^5 in all `add` lines together.** A single `add` line can hold all of them.
- How big is a number? **From -10^9 to 10^9.** Each one fits in an `int`.
- How big can a total get? 2 · 10^5 numbers of 10^9 make **2 · 10^14**. That does not fit in an `int`. Totals must be `long long` in C++ and `long` in Java.
- What can a note hold? **1 to 100 characters:** letters, digits, spaces and a few marks. It can look like anything, even like a command: `note a add b 2 5 6` is a note for `a`, and it adds nothing to `b`.

### Questions about the output

- How many lines? **1 line per `sum`, `max` and `show`.** There is at least 1 of them.
- What if a name has no numbers? `sum` prints 0, and `max` prints `EMPTY`. This also holds for a name that was never used, and for a name whose only `add` line had `k = 0`.
- What if a name has no note? `show` prints `NO NOTE`.
- Is the output unique? **Yes.** The note must come out exactly as it went in, every space kept.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers 150, 120, `Flat B-12, ring bell twice`, 300 and `NO NOTE`.

**Why this example?** It has every kind of command, a note with 5 words, and 2 kinds of blank lines: an empty one and one with 3 spaces. A reader that reads exactly 9 lines after the first one would take both blank lines as commands and never reach `max ravi` and `show priya`. It also has a negative number, -50, that does not change the largest number.

**Example 2:**

```
8
note meena sum  of 3 tiffins:  pay by UPI
show meena
add kiran 0

max kiran
sum kiran
add dev 2 -40 -15
max dev
show arjun
```

The answers are `sum  of 3 tiffins:  pay by UPI`, `EMPTY`, 0, -15 and `NO NOTE`.

**Why this example?** The note of Meena has 2 places where 2 spaces stand in a row, and they must come out the same. It also starts with the word `sum`, so a reader that loses track of where the note ends could take it for a command. Kiran has an `add` line with `k = 0`: a list exists, but it is empty, so the largest number does not exist. Dev has only negative numbers, so his largest number is -15. A program that starts its maximum at 0 would print 0.

**Example 3:**

```
3
add amma 3 1000000000 1000000000 1000000000
sum amma
max amma
```

The answers are 3000000000 and 1000000000.

**Why this example?** Each number fits in an `int`, which ends at 2147483647. The total 3000000000 does not. An `int` total wraps to -1294967296.

**Example 4:**

```
3
note a add b 2 5 6
sum b
show a
```

The answers are 0 and `add b 2 5 6`.

**Why this example?** The note text looks exactly like a command. Only the line structure tells us that `add b 2 5 6` is text. A token reader that reads 1 word of the note would read `b`, `2`, `5`, `6` as the next commands, and nothing good comes after that.

What do we notice?

- **A line is the unit of work.** Every command is 1 line, and the line end is the only thing that says where a note stops.
- **Inside a line we can still use tokens.** After we have the line `add ravi 3 120 80 -50`, splitting it at spaces is safe, because an `add` line has no free text.
- **A query needs only 3 facts about a name:** how many numbers it has, their total and the largest one. We never need the numbers themselves again.

But first let's build a slow solution that we fully trust.

### Brute force

Read the lines the right way, and keep everything:

```
book = map from name to the list of all its numbers
notes = map from name to its text
for each line after line 1, until m commands are done:
    if the line is blank: skip it
    cut the command word and the name
    add:  append the k numbers to book[name]
    note: notes[name] = the rest of the line after the name
    sum:  walk book[name] and add up every number
    max:  walk book[name] and keep the largest, or EMPTY if it is empty
    show: print notes[name], or NO NOTE
```

Why is it correct? The list `book[name]` holds exactly the numbers written for that name so far, in order, so walking it gives the true total and the true largest number. Notes are stored as the rest of their line, so they come out exactly as they went in.

How fast is it? A `sum` or `max` costs the length of the list. Put 1.5 · 10^5 numbers into 1 list and then ask 10^5 questions about it: that is about 1.5 · 10^10 additions and comparisons. Our C++ version of this ran about 8 seconds on such a test, against a limit of 1 second. We keep it, written in Python, as a checker for the small tests.

### Optimal

The answer has 2 parts that do not depend on each other: the reader and the state.

**Part 1, the reader.** We read line 1 and turn it into `m`. Then we read 1 line at a time, with a counter `done` of the commands seen so far, and stop when `done = m`. For each line:

1. If the line is empty or holds only spaces, skip it. Do not count it.
2. Otherwise, `done` goes up by 1. Find the 1st space. The command word is everything before it.
3. For `sum`, `max` and `show`, the name is everything after the 1st space.
4. For `note`, find the 2nd space. The name is between the 1st and the 2nd space. **The text is everything after the 2nd space**, untouched.
5. For `add`, the rest of the line is `NAME k a1 ... ak`. There is no free text here, so we can read it as tokens: the name, then `k`, then `k` numbers.

Step 4 is why the statement says "exactly 1 space" between the parts of a command. Because of that rule, the 2nd space of a note line is always the one right after the name. The text cannot start with a space, so nothing is lost.

**Part 2, the state.** For each name we keep 3 numbers, and a note:

- `count`, how many numbers the name has;
- `total`, their sum, as a 64-bit number;
- `best`, the largest of them, which means something only when `count > 0`.

An `add` updates them for each new number `a`: if `count = 0` or `a > best`, then `best = a`; then `count` goes up by 1 and `total` goes up by `a`. A `sum` prints `total` (0 for an unknown name). A `max` prints `EMPTY` when `count = 0`, and `best` otherwise. A `show` prints the stored text, or `NO NOTE`.

Let's run Example 1:

- Line 1 is 9, so `m = 9`.
- `note ravi Flat B-12, ring bell twice`: command 1. The 1st space is after `note`, the 2nd after `ravi`. The text is `Flat B-12, ring bell twice`.
- `add ravi 3 120 80 -50`: command 2. Ravi gets count 3, total 150, best 120.
- An empty line: skipped, `done` stays 2.
- `add priya 2 200 150`: command 3. Priya gets count 2, total 350, best 200.
- `sum ravi`: command 4, prints 150.
- `max ravi`: command 5, prints 120.
- `show ravi`: command 6, prints the note.
- A line of 3 spaces: skipped, `done` stays 6.
- `add ravi 1 300`: command 7. Ravi now has count 4, total 450, best 300.
- `max ravi`: command 8, prints 300.
- `show priya`: command 9, prints `NO NOTE`. Now `done = 9`, and we stop.

The 5 printed lines match the expected output.

Now Example 2. The note line is `note meena sum  of 3 tiffins:  pay by UPI`. The 1st space is after `note` and the 2nd after `meena`. Everything after the 2nd space is the text, with both double spaces inside. `add kiran 0` makes Kiran's count 0 and total 0, so `max kiran` prints `EMPTY` and `sum kiran` prints 0. Dev gets -40 first: count is 0, so `best = -40`. Then -15: -15 > -40, so `best = -15`. `show arjun` finds no note.

**Why is it correct?** There are 2 promises. The reader's promise: each command the program handles is exactly 1 non-blank line of the input, in order, and a note's text is exactly the rest of its line. That holds because we cut only at the 1st and 2nd space and never touch the text, and because a blank line never raises `done`. The state's promise: after every command, for every name, `count`, `total` and `best` are the count, sum and maximum of the numbers written for it so far. That holds at the start, when every count is 0, and each new number keeps it true: the count grows by 1, the sum grows by `a`, and the new maximum is the larger of the old one and `a`. A note is just the last text stored. So every answer is the true answer.

**How fast is it?** Each line is read once and cut once, so the reading costs O(input size), at most 10^6 characters. Each number costs O(1) in an `add`, and each question costs 1 hash map lookup. With 10^5 commands that is a few milliseconds in C++ and well under a second in Python.

### The reader in each language

**C++: `getline` for lines.** `getline(cin, line)` reads up to the next newline and drops the newline. Fast I/O still works: `ios::sync_with_stdio(false)` and `cin.tie(nullptr)` make `getline` fast too. We read line 1 with `getline` as well and turn it into a number with `stoi`. A blank line is one where `line.find_first_not_of(' ')` returns `string::npos`. For an `add` line, the reference walks the numbers with `strtoll`, which reads a number and moves a pointer past it. An `istringstream` would also work, a little slower. Answers go into 1 `string` with `'\n'`, never `endl`, and are printed once.

**C++: the mixing trap.** If you read `m` with `cin >> m` and then call `getline`, the first `getline` returns the empty rest of line 1, because `cin >> m` stopped just before the newline. In most problems that bug costs you a whole line. In this problem it is hidden: an empty line looks blank, so we skip it. Do not rely on that luck. Read line 1 with `getline`, or call `cin.ignore()` after `cin >> m`.

**Java: `BufferedReader.readLine()`.** It returns the line without the newline, or `null` at the end of the input. `line.trim().isEmpty()` tests for a blank line. `indexOf(' ')` and `indexOf(' ', from)` find the spaces, and `substring` cuts the parts. For an `add` line we build a `StringTokenizer` on the rest of that 1 line. Never use `Scanner` here: it is slow, and mixing `nextInt()` with `nextLine()` has the same leftover-newline trap as C++.

**Java: `PrintWriter` and `flush()`.** We print with a `PrintWriter` wrapped around a `BufferedWriter`. It keeps the text in memory and writes it in big blocks, which is fast. But if the program ends without `pw.flush()`, the last block never leaves memory, and the judge sees an empty or cut output. The reference calls `flush()` once, after the loop.

**Python: split the whole input on `"\n"`.** `sys.stdin.buffer.read().decode().split("\n")` gives every line. `line.strip(" ") == ""` tests for a blank line. The key call is `line.split(" ", 1)`: it cuts at the 1st space only, so the rest is kept whole. `rest.split(" ", 1)` then cuts the name from the note text. A plain `split()` with no arguments would cut at every run of whitespace and lose the spaces of the note.

**JavaScript: the same plan.** `readFileSync(0, "utf8").split("\n")` gives the lines, `indexOf` and `slice` cut them. A total stays below 2^53, so a `Number` is exact here.

**C: 1 buffer.** The C reference reads the whole input with `fread`, then walks it with an index, looking for `'\n'` and `' '`. A note is stored as a pointer into the buffer and a length, so its text is never copied or changed. C has no map, so a name of at most 10 letters becomes a number in base 27, and a small hash table finds its slot.

> **Note:** A file saved on Windows ends its lines with `\r\n`. Then `getline` and `readLine` keep a `\r` at the end of every line, and a note would print with an invisible `\r`. Our tests have none, but if your local test file came from a Windows editor, strip a final `\r` from each line.

### The tempting wrong turns

**Wrong turn 1: read everything as tokens.** `cin >> cmd >> name` works for `add`, `sum`, `max` and `show`, and it even skips blank lines for free, because `>>` skips all whitespace. So it is natural to read the note the same way: `cin >> text`.

**But this gives the wrong answer!** `>>` stops at the first space. In Example 1, the note of Ravi becomes `Flat`. Then the reader takes `B-12,` as the next command, `ring` as the one after, and so on, and every later answer is lost. A token reader cannot tell where a note ends, because the newline means nothing to it.

**Wrong turn 2: read lines, then `split()` and join.** This version reads lines, cuts each one with Python's `split()` or Java's `split(" +")`, and builds the note back with `" ".join(words[2:])`. On Example 1 it is right. On Example 2 it prints `sum of 3 tiffins: pay by UPI` with single spaces: `split()` forgot how many spaces stood between the words. Cut at the 1st and 2nd space only, and keep the rest as it is.

**Wrong turn 3: take every line as a command.** This version reads exactly `m` lines after line 1. In Java, `new StringTokenizer(line).nextToken()` on a blank line throws `NoSuchElementException`, and the judge says runtime error. In Python, `line.split()[0]` throws `IndexError`. In C++, `line.substr(0, line.find(' '))` on an empty line gives an empty command, matches nothing, and the last commands are never read. Skip blank lines, and count only the others.

**Wrong turn 4: walk the list for each question.** This is the brute force. It is correct, and it gets TLE on a long list with many questions.

**Wrong turn 5: an `int` total.** Every number fits in an `int`, so `int total` looks fine. In Example 3 the total wraps to -1294967296.

**Wrong turn 6: start the maximum at 0.** In Example 2, Dev has -40 and -15, and a maximum that starts at 0 prints 0. Start it with the first number, which is what the `count = 0` test does.

**Wrong turn 7: forget `flush()` in Java.** The program computes every answer, but the last block of output is still in the buffer when `main` ends, and Java does not write it for you. The judge sees nothing, or an output cut off before its end.

### How the tools help

Reading bugs are easy to see once you print what the reader saw. Debug output goes to **stderr**, never to stdout, because the judge reads only stdout:

```cpp
cerr << "line [" << line << "] cmd [" << cmd << "]\n";
```

The square brackets show spaces at the ends of a string, and an empty string shows as `[]`. With wrong turn 1, the debug lines show `cmd [B-12,]` right after the note, and the bug is plain. In Java, `System.err.println("[" + line + "]")` does the same, and in Python `print(repr(line), file=sys.stderr)` even shows a hidden `\r`. When the program is right, the debug lines can stay: the judge ignores stderr. But printing to stderr costs time, so remove them before a submission with 10^5 lines.

> **Note:** For your own tests, make the blank lines visible. `cat -A in.txt` shows a `$` at the end of every line, so a line of 3 spaces looks like `   $`, and a Windows `\r` shows as `^M`.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Is line 1 read so that its newline does not turn into a fake first command?
- Is a line of only spaces treated as blank, not just an empty line?
- Do blank lines leave the command counter alone?
- Is a note's text cut at the 2nd space and then left untouched?
- Is the total 64-bit, and does `max` print `EMPTY` for a count of 0?
- Are the answers collected and printed once, with `flush()` in Java?

[[code-tabs]]

The C++ and Java code match line by line: read line 1, then a loop that reads 1 line at a time until `m` commands are done, skips blank lines, finds the 1st space, and handles the 5 commands. Both keep `count`, `total` and `best` per name in a hash map (a `struct` in C++, a `long[3]` in Java), and notes in a 2nd hash map. C++ collects the answers in a `string`, and Java in a `PrintWriter` that is flushed at the end. Python and JavaScript split the whole input into lines first, and C walks 1 buffer.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the counter, the state of each name and the printed lines.

[[visual:log-lines-dry-run]]

The note keeps its whole line. The 1st `add` gives Ravi a total of 150, and the 2nd gives Priya 350. The empty line is skipped and `done` stays at 2. The 3 questions print 150, 120 and the note. The line of 3 spaces is skipped too. After the last `add`, Ravi's largest number is 300, and Priya has no note.

**Time complexity:** O(input size). Every line is read and cut once, every number is handled in O(1), and every question is 1 hash map lookup. The brute force is O(m · s), where `s` is the number of numbers.

**Space complexity:** O(input size) at most: the notes, and 3 numbers per name. The numbers themselves are not kept.

Interesting observations:

- **Decide what a newline means first.** Here it ends a command and ends a note, so the reader must work with lines.
- **Lines outside, tokens inside.** Read a whole line, and only then split it, and only as far as is safe. The `add` part has no free text, so tokens are fine there.
- **Keep the answer, not the history.** A question needs only count, total and largest, so we never keep the numbers.
- **A blank line is a real case.** It is empty, or it holds spaces, and it can come first, last or many times in a row.

How we tested it:

- The brute force, which keeps every number and walks the lists, checked every small test.
- Notes with 2 or 3 spaces in a row, and a note of 100 characters, catch a reader that splits and joins.
- Notes that look like commands, such as `add b 2 5 6` or `NO NOTE`, catch a reader that loses its place.
- Blank lines that are empty and that hold 1 to 3 spaces, at the start, in the middle and at the end, catch a reader that takes them as commands.
- Lists of only negative numbers, and `add` lines with `k = 0`, check `max`.
- Totals of 3 · 10^9 and more catch an `int` total.
- A test with 1.5 · 10^5 numbers in 1 list and 10^5 questions makes the walk-the-list program run out of time.

Common mistakes:

- Reading the note with `cin >>`, which takes 1 word.
- Rebuilding the note with single spaces.
- Counting blank lines as commands, or testing only for an empty line and not for a line of spaces.
- Mixing `cin >> m` with `getline` without thinking about the leftover newline.
- Starting the maximum at 0.
- Keeping the total in an `int`.
- Forgetting `flush()` on a Java `PrintWriter`.

Related problems in this chapter: `mixed-reader-order` (the leftover newline when tokens and lines meet) and `big-table-output` (a large table, where separators and 64-bit cells decide the verdict).

Interview follow-ups:

- **What if a note could start with a space?** Then the text is everything after exactly 1 space following the name, and the rule "cut at the 2nd space" still works, as long as we do not trim the text.
- **What if a command could ask for the minimum too?** Keep a 4th value, `low`, updated like `best`.
- **What if `drop NAME` must remove the last number of a list?** Then the 3 values are not enough, because the old maximum can come back. Keep the numbers in a stack, and next to each one the maximum of the stack up to it. Then `drop` pops both, and `max` reads the top.
- **What if the input were a real log file of 10^8 bytes?** Read it in blocks and handle 1 line at a time, without keeping the whole file in memory. The state per name stays the same.

**Revision card:** read whole lines, skip a line that is empty or only spaces, and count only the others; cut the command at the 1st space and a note's name at the 2nd, and keep the rest of the line as the text, every space kept; split an `add` line into tokens; per name keep count, 64-bit total and largest, so `sum` and `max` are O(1), and `max` is `EMPTY` for a count of 0; print all answers once, and flush in Java; O(input size).

**Let the newline lead the reader: read lines first, cut each one only where it is safe, and the free text, the blank lines and the numbers all come out right.**
