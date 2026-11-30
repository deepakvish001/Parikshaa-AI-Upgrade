## Problem

**Given a number `n` and then `n` full names, 1 per line, group the names by surname (the last word): print the surnames in alphabetical order, each with its count, followed by its names in input order.**

```
Input:
6
Asha Rao
Vikram Singh Rathore
Meera Rao
Kabir
Neha Rathore
Arjun Rao Patil

Output:
Kabir 1
Kabir
Patil 1
Arjun Rao Patil
Rao 2
Asha Rao
Meera Rao
Rathore 2
Vikram Singh Rathore
Neha Rathore
```

The surnames are Rao, Rathore, Rao, Kabir, Rathore and Patil. In alphabetical order the families are Kabir, Patil, Rao and Rathore. Kabir has 1 word, so his surname is his whole name. Arjun Rao Patil belongs to Patil, not to Rao: only the last word counts.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The first line holds only `n`.** It is a number, and right after its digits comes a line break.
- **Each of the next `n` lines is 1 whole name.** A name has 1 to 4 words with 1 space between them. The spaces are part of the name and must be printed back exactly.
- **The surname is the last word.** For a 1-word name, the surname is the name itself. A middle word never counts, even if it looks like a surname.
- **Families are printed in alphabetical order of the surname.** Every word starts with a capital letter and goes on in small letters, so plain string comparison gives dictionary order. A shorter surname that is the start of a longer one comes first: `Shah` before `Shahane`.
- **Inside a family, the names keep their input order.** We do not sort the first names.

The shape of the solution, before we know it:

```
read n -> read n whole lines -> cut off the last word of each -> group -> print groups in order
```

> **Note:** This chapter is about the input and output template. Here the template meets its oldest trap: reading a number with the token reader, and then reading whole lines with the line reader. The grouping is easy; reading the names correctly is the real problem.

### Questions about the input

- How many names? **Up to 2 · 10^4.** Any sorting method is fast enough.
- How long is a name? **At most 40 characters**, 1 to 4 words, each word 1 to 12 letters.
- Can 2 people have the same full name? **Yes.** 2 children in 1 school can both be called Asha Rao. Both lines are printed.
- Are there extra spaces? **No.** No space at the start or the end of a line, and exactly 1 space between words.

### Questions about the output

- What is a header line? The surname, 1 space, and the number of names in that family, like `Rao 2`.
- What comes after a header? Exactly that many lines, the full names, in input order.
- How many lines in total? `n` name lines plus 1 header per family.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 6 names of the sample → `Kabir 1`, `Kabir`, `Patil 1`, `Arjun Rao Patil`, `Rao 2`, `Asha Rao`, `Meera Rao`, `Rathore 2`, `Vikram Singh Rathore`, `Neha Rathore`.

**Why this example?** It has names of 1, 2 and 3 words. It has a middle word, Rao in Arjun Rao Patil, that is also a real surname, so the program must take the last word and not the first space it sees. And the first name in the input, Asha Rao, is the one a broken reader loses or empties.

**Example 2:** `n = 1` and the name `Ishaan Mehta` → `Mehta 1`, `Ishaan Mehta`.

**Why this example?** It is the smallest input with a space in the name. With only 1 name, a reader that is 1 line off has nothing else to hide behind: the output is completely wrong, not just slightly.

**Example 3:** `Ravi Shah`, `Ravi Shahane`, `Anil Shah`, `Ravi Kumar Shah` → `Shah 3`, `Ravi Shah`, `Anil Shah`, `Ravi Kumar Shah`, `Shahane 1`, `Ravi Shahane`.

**Why this example?** 3 of the 4 people are called Ravi, so grouping by the first word gives a completely different answer. `Shah` is the start of `Shahane`, so it checks the order of 2 surnames where 1 is a prefix of the other. And the Shah family must keep the input order Ravi, Anil, Ravi Kumar, not an alphabetical order.

What did our hands do? For each line we looked at the end of the name and took the word after the last space. We wrote the name under that surname, below the names already there. At the end we read the surnames in dictionary order.

Observations:

- The surname is everything after the last space, or the whole line if there is no space.
- A map from surname to a list of names does all the grouping. Appending to the list keeps the input order.
- A sorted map (C++ `map`, Java `TreeMap`) or a sort of the keys gives the families in alphabetical order.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
for each name: surname = the text after the last space
families = the distinct surnames
repeat until families is empty:
    take the smallest surname s out of families
    print s and the number of names with surname s
    walk all names from the top; print each one whose surname is s
```

This is clearly correct. It walks all `n` names once per family. With 2 · 10^4 names that could all be different families, that is 4 · 10^8 steps in the worst case, which is too slow for Python. We keep it as a checker for the small tests.

### Optimal

Use a map from surname to the list of names.

```
read n
for i = 1 to n:
    name = read 1 whole line
    surname = the part after the last space (the whole name if no space)
    groups[surname].append(name)
for each surname in sorted order:
    print surname, a space, the size of its list
    print every name of its list
```

Why is this correct? Every name is appended to exactly 1 list, the list of its own surname, so every family holds exactly its names. Names are appended in the order they are read, so each list is in input order. The map, or the sort of its keys, gives the surnames in string order, which is dictionary order here because every word has the same shape. Each of the `n` names costs 1 map operation, O(log n) for a sorted map, so the whole thing is O(n log n) plus the length of the input.

The plan is simple. The trap is the first 2 lines of the reading code.

Here is the tempting wrong turn. In C++, someone writes:

```
int n;
cin >> n;
for (int i = 0; i < n; i++) getline(cin, name);
```

It looks perfect: a number with `>>`, then `n` lines with `getline`. **But this gives the wrong answer!** On sample 2 the program prints ` 1` and an empty line, instead of `Mehta 1` and `Ishaan Mehta`.

Why? Look at the input as the program sees it, 1 character at a time: `1`, a line break, `I`, `s`, `h`, ... The `>>` operator skips spaces before a number, reads the digits, and stops at the first character that is not a digit. That character is the line break, and `>>` leaves it in the input. Now `getline` reads "up to the next line break". The next line break is right there, so `getline` returns the empty string, the leftover of line 1. The loop counts that as name 1. On sample 2 the loop runs only once, so the real name `Ishaan Mehta` is never read at all.

On sample 1 the effect is the same. Name 1 becomes `""`, its surname is `""`, which is the smallest string of all, so the output starts with the header ` 1` and an empty line. Then the loop reads only 5 real names, so the last one, Arjun Rao Patil, is lost, and the whole Patil family disappears.

> **Note:** The bug is not in `getline` and not in `>>`. Each one does exactly what it promises. The bug is in mixing them: `>>` thinks in tokens and leaves the line break behind; `getline` thinks in lines and is happy to return an empty one. Whenever you switch from tokens to lines, you must throw away the rest of the current line.

The fix in C++ is 1 line after `cin >> n`:

```
cin.ignore(numeric_limits<streamsize>::max(), '\n');
```

It skips everything up to and including the next line break. Another fix is to read line 1 with `getline` too and convert it with `stoi`. A third, `getline(cin >> ws, name)`, skips all whitespace first, including the line break; it works here only because no name starts with a space, so `ignore` is the safer habit.

Java has the same trap with `Scanner`. `sc.nextInt()` reads the digits and stops before the line break, and the first `sc.nextLine()` returns the empty rest of line 1. Our wrong Java solution does exactly that and prints the same ` 1` and empty line on sample 2. The fix with `Scanner` is an extra `sc.nextLine()` right after `nextInt()`. The better fix is not to use `Scanner` at all: read every line with `BufferedReader.readLine()`, and read `n` with `Integer.parseInt(br.readLine().trim())`. `readLine()` always takes the whole line, line break included, so the next `readLine()` starts exactly on the first name. The `trim()` protects you from a stray space or a Windows `\r` after the number.

The second trap is reading a name as 1 token. `cin >> name` reads up to the next space. So `Asha Rao` is read as 2 "names", `Asha` and `Rao`. The loop still stops after `n` reads, so it stops in the middle of the list, and the families are words, not people. On sample 1 that program prints 6 families of 1: Asha, Meera, Rao, Rathore, Singh and Vikram.

The third trap is a thinking mistake, not a reading mistake: "a name is 1 word". A Python solution that reads the lines correctly but keeps `line.split()[0]` groups by the first name. On sample 1 it prints 6 families again: Arjun, Asha, Kabir, Meera, Neha and Vikram. Every family is wrong, and every printed name has lost its surname.

> **Note:** When the input has text with spaces, check 3 things before you write any logic: how the number line ends, whether your reader stops at spaces, and what happens to a 1-word value. These 3 questions find almost every bug of this kind.

**C++.** The template: `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, then `cin >> n`, then the `ignore` line, then `getline` in the loop. The surname is `name.substr(sp + 1)` where `sp = name.rfind(' ')`, or the whole name when `rfind` returns `string::npos`. A `map<string, vector<string>>` keeps the surnames sorted. Print with `'\n'`.

**Java.** `BufferedReader` for everything, 1 `readLine()` per line. `name.lastIndexOf(' ')` returns -1 for a 1-word name, and `substring(-1 + 1)` is the whole name, so 1 line handles both cases. A `TreeMap<String, ArrayList<String>>` with `computeIfAbsent` builds the families in sorted order. Print with `PrintWriter` and end with `out.flush()`.

**Python.** `sys.stdin.read().split("\n")` gives all lines at once. Line 0 is `n`, lines 1 to `n` are the names, so there is no leftover line break to worry about. `name.split(" ")[-1]` is the last word. A `dict` of lists groups them, and `sorted(groups)` gives the surnames in order.

**JavaScript.** The same as Python: read everything, split on `"\n"`, `lastIndexOf(" ")` and `slice`, a `Map`, and `sort()` on the keys. For these plain letters the default sort is dictionary order.

**C.** Read every line with `fgets`, remove the line break, and point at the character after `strrchr(name, ' ')`. Sort the indexes with `qsort` by surname, and by index for equal surnames, so each family stays in input order.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- After reading `n`, is the rest of line 1 thrown away (C++ `ignore`), or is line 1 read as a whole line (Java `readLine`, Python split on lines)?
- Is every name read as a whole line, never with `>>` or `next()`?
- Is the surname the last word, and does a 1-word name work?
- Do names inside a family keep their input order?
- Does the header line have exactly 1 space between the surname and the count?

[[code-tabs]]

The C++ code reads `n`, throws away the rest of line 1, and reads each name with `getline`. A `map` groups the names and keeps the surnames in order. The Java code reads every line with `readLine()`, groups with a `TreeMap`, and flushes its `PrintWriter` at the end. The Python version splits the whole input into lines first, so line 1 and the names are separate from the start.

## Testing / Reflection

Let's run the code on sample 1 and watch the families fill up.

[[visual:family-dry-run]]

Asha Rao starts the Rao list. Vikram Singh Rathore starts the Rathore list; his middle word Singh is ignored. Meera Rao joins Rao after Asha. Kabir has no space, so his surname is Kabir. Neha Rathore joins Rathore. Arjun Rao Patil starts Patil. Then the surnames come out in order: Kabir with 1 name, Patil with 1, Rao with 2 and Rathore with 2. Each header is followed by its list, in the order the names were read.

### How to see the bug on your own machine

The leftover line break is invisible on screen, so make it visible. In C++, print each name between brackets to `cerr` while you test: `cerr << "[" << name << "]\n";`. With the wrong reader the first line on the screen is `[]`. That empty pair of brackets is the whole bug report. Printing to `cerr` keeps the judge's output clean, so you can even leave it in while you test.

**Time complexity:** O(n log n) for the map operations, plus the length of the input and output for reading and printing.

**Space complexity:** O(total length of the names), because every name is stored once.

Interesting observations:

- **`>>` stops before the line break; `getline` stops after it.** That 1 character is the whole difference between a right and a wrong program.
- **Reading everything as lines avoids the trap.** Java `readLine()` for line 1 and Python's split on `"\n"` never leave a half-read line.
- **An empty string sorts first.** That is why the broken reader's output starts with a strange header ` 1`.
- **1-word names are the edge case of the surname rule.** `rfind` returning `npos` in C++, and `lastIndexOf` returning -1 in Java, must both lead to the whole name.

How we tested it:

- The brute force, which walks all names once per family, checked every small test.
- On every test a reader that empties name 1 prints the header ` 1` first and loses the last name, so both wrong readers fail everywhere, even on the test with 1 name.
- Tests with many 1-word names check the case with no space.
- Tests with surnames like Sha, Shah and Shahane check the order when 1 surname is the start of another.
- Tests with 3-word names whose middle word is also a surname catch a program that cuts at the first space.
- Tests where everyone shares 1 surname, or where nobody does, check the 2 extremes of grouping.
- The largest tests have 2 · 10^4 names of up to 40 characters.

Common mistakes:

- `getline` right after `cin >> n`, without `cin.ignore`.
- `Scanner.nextInt()` followed by `nextLine()`.
- Reading a full name with `cin >> name` or `Scanner.next()`.
- Taking the first word, or the word after the first space, as the surname.
- Sorting the names inside a family.
- Forgetting the count on the header line.

Related problems in this chapter: `command-lines-reader` (more lines with spaces after a count) and `flush-before-exit` (the output side of the template).

Interview follow-ups:

- **What if the input file was saved on Windows, with `\r\n` line ends?** Then every name read by `getline` ends with a hidden `\r`, and `Rao\r` is a different surname from `Rao`. Strip a trailing `\r` after each `getline`. Java's `readLine()` already removes `\r\n`, and Python's `splitlines()` does too.
- **What if the count line could have spaces or a comment after `n`?** `cin.ignore(..., '\n')` still works, because it throws away the whole rest of the line, whatever is in it. That is why it is safer than ignoring just 1 character with `cin.ignore()`.
- **What if names inside a family must be sorted too?** Sort each list before printing. With a stable sort the input order then only decides between identical names, which print the same anyway.
- **What if there is no `n`, and the names simply go on to the end of the input?** Loop on the reader itself: `while (getline(cin, name))` in C++, `while ((name = br.readLine()) != null)` in Java. Skip an empty last line if the file ends with an extra line break, or it becomes an empty name, the same bug as before in a new place.

**Revision card:** a number line followed by text lines: in C++ `cin >> n`, then `cin.ignore(numeric_limits<streamsize>::max(), '\n')`, then `getline`; in Java `Integer.parseInt(br.readLine().trim())`, then `readLine()` for every name, never `Scanner.nextInt()` + `nextLine()`; in Python split the whole input on lines. The surname is the part after the last space. A sorted map of lists does the grouping in O(n log n).

**After you read a number, throw away the rest of its line before you read the next line.**
