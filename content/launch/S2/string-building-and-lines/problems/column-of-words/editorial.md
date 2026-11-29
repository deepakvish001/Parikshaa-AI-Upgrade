## Problem

**We get `n` full lines of words with uneven spaces. Let `m` be the most words in one line. We must print `m` lines: line `j` has the `j`-th word of every line that has one, in line order, joined by single spaces. Write the function `columns(lines)`, which returns the whole output as one string.**

```text
Input                    Output
3                        ram sita gita
ram  shyam               shyam meena
 sita                    reena
gita meena   reena
```

The longest bench has 3 names, so we print 3 lines. The first names of the three benches are `ram`, `sita` and `gita`. Only benches 1 and 3 have a second name: `shyam` and `meena`. Only bench 3 has a third: `reena`. The double and triple spaces of the input are gone in the output.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When rows can have different lengths, ask how short a row can be and how long. A plan that is fine for a neat table can be far too slow for a ragged one.

Let's break the statement into its **key parts**:

- We get `n` **whole lines**. Each line is one bench and has **at least one word**.
- Words are separated by **one or more spaces**, and a line may **start or end with spaces**.
- Lines have **different numbers of words**. `m` is the **largest** of them.
- Output line `j` takes the `j`-th word of **every line that has one**. Lines that are too short are **skipped**, not filled with anything.
- Inside an output line the words keep the **line order**, joined by **exactly one space**.
- The input can be up to **400000 characters**, with up to `10^5` lines.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string columns(const vector<string>& lines) {
    vector<string> cols;
    // for each line, for each word at position j:
    //     put it at the end of column j
    // join the columns with '\n'
}
```

We don't know every detail yet. But we know what goes in (a list of lines), what comes out (one string of `m` lines), and that we need one growing string per column.

### Questions about the lines

- Can a line have no words? **No.** Every bench has at least one name.
- Can two lines have different numbers of words? **Yes.** That is the whole point.
- Can there be many spaces between words, or at the ends? **Yes.**
- Which characters? **Lowercase letters and spaces** only.
- How long can one line be? **Very long**: one line can hold most of the 400000 characters, about 200000 one-letter words.

### Questions about the output

- How many output lines? **`m`**, the most words in any line.
- Is the first output line ever missing a word? **No**: every line has a first word, so output line 1 has `n` words.
- Can an output line have only one word? **Yes**, when only one bench is that long.
- Are the words sorted? **No.** Always in line order.

> **Note:** The output has exactly as many words as the input. Every word goes to exactly one column. That gives a quick check, and it also hints at the fastest plan: if each word is handled once, the work is the size of the input.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
ram  shyam / sita / gita meena   reena
->  ram sita gita / shyam meena / reena
```

**Why this example?** Lines of 2, 1 and 3 words, and uneven spaces. Columns 2 and 3 skip the short lines.

```text
a b c / d e f / g h i   ->   a d g / b e h / c f i
```

**Why this example?** A full table: every line has `m` words. Here the output is the table turned on its side. A plan that assumes every line has `m` words works here and nowhere else.

```text
q / w e r t y / u   ->   q w u / e / r / t / y
```

**Why this example?** Only the middle line is long. Four of the five output lines have one word, and they come from a line in the middle, not the first.

```text
   ravi     kiran    /  meera   ->   ravi meera / kiran
```

**Why this example?** Spaces at the start, in the middle and at the end. If empty "words" sneak in, `ravi` stops being word 1.

We will hand run the first example. It has all three kinds of column: full, partly full, and from one line only.

Some observations:

- The column of a word depends only on its **position inside its own line**. The word at position `j` always goes to column `j`.
- The lines are read in order, and each word is put at the **end** of its column. So every column keeps the line order without any extra work.
- A column `j` is born when the first line with a `j`-th word arrives. Since positions in a line go `0, 1, 2, ...`, the next new column is always number `len(cols)`.
- Splitting must skip **any run** of spaces. `stringstream` in C++, `StringTokenizer` in Java and `split()` with no argument in Python all do that. Java `split(" ")` does not.

### Brute force

The most direct idea follows the statement word for word. Split every line into a list of words. Find `m`. Then for each `j` from `0` to `m - 1`, walk all `n` lines and take word `j` from each line that has one.

```python
words = [line.split() for line in lines]
m = max(len(w) for w in words)
for j in range(m):
    col = [w[j] for w in words if j < len(w)]
    print(" ".join(col))
```

Let's run it on the first example. `words = [[ram, shyam], [sita], [gita, meena, reena]]`, `m = 3`. For `j = 0` all three lines have a word: `ram sita gita`. For `j = 1` lines 1 and 3: `shyam meena`. For `j = 2` only line 3: `reena`. Correct.

Now count the work. For every column, it looks at every line: `m · n` checks. When all lines are about the same length that is fine. But look at a ragged input that the limits allow: one bench with 150000 one-letter names, and 50000 benches with one name each. Then `m = 150000` and `n = 50001`, and the brute force does about **7.5 billion** checks. Nearly all of them ask a short line for a word it does not have. That is far too slow.

What makes it slow? It visits a line once for **every column**, even after the line has run out of words. A line with one word costs `m` checks instead of one.

### Optimal

Let's turn the loops around. Instead of "for each column, look at every line", do "for each line, send each of its words to its column".

1. Keep `cols`, a list of columns. It starts empty.
2. For each line, split it into words. For the word at position `j`:
   - if `j == len(cols)`, no line had a `j`-th word before: start a **new column** with this word;
   - otherwise add a space and the word at the **end** of column `j`.
3. At the end, print every column on its own line.

```python
def columns(lines):
    cols = []
    for line in lines:
        words = line.split()
        for j in range(len(words)):
            if j == len(cols):
                cols.append([words[j]])
            else:
                cols[j].append(words[j])
    out = []
    for col in cols:
        out.append(" ".join(col))
    return "\n".join(out) + "\n"
```

A short line now costs only its own words. Every word is touched a fixed number of times: once when the line is split, once when it is added to its column, once when it is printed. So the work is the size of the input.

Why is "`j == len(cols)`" enough to know a column is new? Because inside one line, `j` goes up by one each time. When a line reaches position `j`, it has already passed positions `0` to `j - 1`, so columns `0` to `j - 1` exist. Column `j` either exists already, or it is exactly the next one, number `len(cols)`.

Let's run it by hand on the first sample, starting from line 0:

- Line 0, `ram  shyam`: the words are `ram`, `shyam` (the double space is skipped by the split).
  - `j = 0`: `cols` is empty, `0 == 0`, so column 1 starts: `[ram]`.
  - `j = 1`: `1 == 1`, so column 2 starts: `[shyam]`.
- Line 1, ` sita`: one word, `sita`.
  - `j = 0`: column 1 exists. It becomes `ram sita`.
- Line 2, `gita meena   reena`: three words.
  - `j = 0`: column 1 becomes `ram sita gita`.
  - `j = 1`: column 2 becomes `shyam meena`.
  - `j = 2`: `2 == 2`, so column 3 starts: `[reena]`.
- At the end: `ram sita gita`, `shyam meena`, `reena`.

Six words went in, and six words came out, in three lines. The check passes.

#### How each language grows a column

Each column is a string that grows at the end, so the building rules of this chapter apply.

- **C++**: `vector<string> cols`; `cols[j] += ' '; cols[j] += w;` grows the string at the end with no full copy. Writing `cols[j] = cols[j] + " " + w` would copy the whole column every time, and a column can have 50000 words.
- **Java**: `List<StringBuilder> cols`; `cols.get(j).append(' ').append(w)`. A list of `String` with `+=` would copy the whole column each time.
- **Python**: a list of **word lists**, joined once at the end. `cols[j] += " " + w` on a list of strings is not the fast in-place case, because the string lives inside a list, so it can copy the column again and again.

At the end all columns go into one output string, printed once.

#### Three wrong turns

Let's collect the slips, because each one is a real habit.

- **Assuming every line has `m` words.** It is tempting to write `for j in range(m): for each line: take words[k][j]`. On the full table `a b c / d e f / g h i` it works. On the first sample, line 1 has no word 2, and `words[1][1]` is past the end: in C++ that is undefined behaviour or an exception with `.at()`, in Python an `IndexError`, in Java an `ArrayIndexOutOfBoundsException`. **Lesson: when rows are ragged, every "take item j" needs "if this row has an item j".**
- **Splitting with `split(" ")`.** Java `line.split(" ")` cuts at **every** single space. On `ram  shyam` it gives `ram`, an empty word, and `shyam`. The empty word takes column 2, `shyam` drops to column 3, and the output gets double spaces. A space at the start makes an empty first word, so every name of that line moves one column right. **Lesson: for uneven spaces, use a tokenizer that skips runs of spaces.**
- **Scanning every line for every column.** This is the brute force, and it gives the right answer. On a ragged input it runs out of time. **Lesson: if most of your checks answer "nothing here", turn the loops around so you only visit what exists.**

#### Recap

1. Read whole lines and split each one with a tokenizer that skips any run of spaces.
2. Word at position `j` goes to the end of column `j`; when `j == len(cols)` it starts a new column.
3. Grow columns with `+=` in C++, `StringBuilder` in Java, word lists in Python. Print all columns once.

As pseudocode:

```text
cols = empty list
for each line:
    j = 0
    for each word w of the line (any spaces between):
        if j == len(cols): add a new column [w]
        else: append " " + w to cols[j]
        j += 1
print each column on its own line, once
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- In C++, is there one `getline` right after `cin >> n`, so the first bench is not an empty line? Yes.
- Is every line split with `stringstream` or `StringTokenizer`, never `split(" ")`? Yes.
- Does `j` start at 0 for **each** line? Yes.
- Is a new column started exactly when `j == cols.size()`? Yes.
- Is every other word added with **one** space before it, at the **end** of its column? Yes.
- Is each column grown without copying it (`+=`, `StringBuilder`, a list)? Yes.
- Is the whole output built in one string and printed once? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each word, the column it joins, and when a new column starts.

[[visual:column-of-words-dry-run]]

### What is the time complexity?

Splitting a line costs its length. Each word is added to its column once, and adding at the end of a growing string or list is a quick step on average. Printing walks every column once. So the time complexity is `O(total characters)`, at most 400000 here, however ragged the lines are. The brute force was `O(m · n)` on top of that, which reaches billions on one long line and many short ones.

### What is the space complexity?

`O(total characters)`: the columns together hold every word once, and the output string holds them again.

### Interesting observations

- Turning two loops around ("for each column, each line" into "for each line, each word") changed the cost from `m · n` to the size of the input. The answer did not change at all.
- A word's column is just its position in its line, which is why one pass is enough.
- Appending at the end keeps the order for free: lines are read in order, so each column is in line order.
- On a full table this is the familiar "turn a grid on its side" from 2D arrays. Ragged rows are what make it a new problem.

### Common mistakes

- Taking word `j` from every line, as if every line had `m` words.
- Splitting with `split(" ")`, which keeps empty words and extra spaces.
- Reading the lines with `cin >> w`, which mixes up which word belongs to which line.
- Forgetting the `getline` after `cin >> n` in C++.
- Scanning all lines for every column, which is too slow on ragged input.
- Growing a column with `s = s + " " + w`, which copies the whole column each time.
- Printing an extra space at the start or end of an output line.

### Edge cases our tests check

One bench, one name, benches of one name each, only the middle bench long, spaces at the start, middle and end, full square tables, a staircase of lengths, the longest bench last, `10^5` benches of one name, one bench of about `10^5` names, and one bench of 150000 one-letter names next to 50000 short benches, which is where scanning every line for every column runs out of time.

### Interview follow-ups

- "Pad the short benches with `-` so every output line has `n` entries." Now the `m · n` output is the answer itself, so `O(m · n)` is fine.
- "Print the columns from the corridor side instead." Count the positions from the end of each line: `len(words) - 1 - j`.
- "Do it again, then again." Turning the output on its side once more gives back the original lines only when the table was full.

### Related problems

`line-by-line-lengths` reads whole lines with empty lines and spaces; `sum-numbers-in-line` splits a line into words; `zigzag-merge` also deals with sequences of different lengths.

**Reflection links a new idea to an old one: reading a ragged table by columns is the 2D-grid "turn it on its side", and the new part is to let each word find its own column, so short rows cost nothing extra.**
