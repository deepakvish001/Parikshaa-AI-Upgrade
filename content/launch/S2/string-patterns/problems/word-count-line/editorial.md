## Problem

**One line of words, with one or more spaces between words and maybe spaces at both ends. Print the number of words. Write `countWords(line)`.**

```text
Input:  "  Tuition  classes   for maths and  science "
Output: 6
```

The quotes only show where the line starts and ends. The six words are `Tuition`, `classes`, `for`, `maths`, `and`, `science`. The extra spaces are gaps, and a gap is never a word.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, when the input is a line of text, ask exactly what sits between the words: one space, several spaces, spaces at the ends? Most bugs in text problems live in those spaces.

Let's break the statement into its **key parts**:

- We get **one whole line**. It has spaces inside, so we must read the full line, not one word.
- Between two words there are **one or more** spaces.
- The line can **start** with spaces and can **end** with spaces.
- We print **one number**: how many words there are.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countWords(const string& line) {
    // find the words, however many spaces sit between them,
    // and return how many there are
}
```

We don't know the body yet. But we know what goes in (one line), what comes out (one count), and that the hard part is the spaces.

### Questions about the line

- Can the line be only spaces? **No**. It has at least 1 word.
- Can there be two or more spaces between words? **Yes.**
- Can the line start or end with spaces? **Yes**, both.
- Which characters can a word have? **Only letters**, small or capital.
- How long is the line? **Up to 10^5 characters.**

> **Note:** Reading a whole line is its own skill. In C++ use `getline(cin, line)`; `cin >> line` would stop at the first space. In Java use `BufferedReader.readLine()`.

### Questions about the output

- One integer, at least 1.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
"Ok bye"         ->  2
```

**Why this example?** The simplest case: two words and one space. Here "spaces + 1" gives the right answer, which is exactly why that idea looks safe at first.

```text
"a  b  c  d"     ->  4
```

**Why this example?** Two spaces between every pair of words. There are 6 spaces, so "spaces + 1" says 7. The real answer is 4.

```text
"Bike for sale   "  ->  3
```

**Why this example?** Spaces at the end. They start no new word. A solution that counts spaces says 6.

We will hand run `"  x y  "`, a tiny line with spaces at both ends and words in the middle.

Some observations:

- **Spaces are not the thing to count.** Three spaces in a row are still one gap.
- What we can count safely is **where a word starts**: a letter at index 0, or a letter right after a space.
- Even better, our languages already have a **word reader** that skips any number of spaces.

### Brute force

Walk the line by hand and count every index where a word starts: the character is a letter, and either it is at index 0 or the character before it is a space.

```python
def count_words(line):
    count = 0
    for i in range(len(line)):
        if line[i] != " " and (i == 0 or line[i - 1] == " "):
            count += 1
    return count
```

Let's run it on `"  x y  "`, starting from index 0:

- `i = 0` and `i = 1`: spaces. Nothing.
- `i = 2`: `x`, and `line[1]` is a space. A word starts. `count = 1`.
- `i = 3`: a space. Nothing.
- `i = 4`: `y`, and `line[3]` is a space. `count = 2`.
- `i = 5` and `i = 6`: spaces. Nothing. The answer is 2.

This is correct and fast. But the check `i == 0` is easy to forget, and then a line that starts with a letter loses its first word.

### Optimal

Let the language find the words. Each tool below treats **any run of spaces as one gap** and ignores spaces at the ends:

- **C++:** `stringstream ss(line); while (ss >> w) count++;`
- **Java:** `StringTokenizer st = new StringTokenizer(line);` then count `st.nextToken()` while `st.hasMoreTokens()`.
- **Python:** `line.split()` with no argument.

```python
def count_words(line):
    count = 0
    for w in line.split():
        count += 1
    return count
```

On `"  x y  "` the reader gives `x`, then `y`, then stops. Two words, and we never looked at a single space ourselves.

> **Note:** In Java, `line.split(" ")` is **not** the same tool. It cuts at every single space. For `"a  b"` it gives `"a"`, `""` and `"b"`: the empty piece between the two spaces counts as a word, and the answer becomes 3. A space at the start makes an empty piece too. `StringTokenizer` has neither problem.

A wrong turn worth seeing: the first idea of many people is "count the spaces and add 1". It passes `"Ok bye"`, then fails `"a  b  c  d"` (says 7) and `"Bike for sale   "` (says 6). **Lesson: words are separated by gaps, not by spaces. Count the things you want (words), not the things around them.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the **whole** line, spaces included? Yes, with `getline` / `readLine`.
- Does the word reader skip spaces at the start and the end? Yes.
- Do we start `count` at 0? Yes; the loop adds one per word.
- No `split(" ")` in Java? Right, `StringTokenizer` instead.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each word the reader hands us, and the count after it.

[[visual:word-count-dry-run]]

### What is the time complexity?

The reader looks at each character once, so the time complexity is `O(length of the line)`.

### What is the space complexity?

`O(1)` extra for the count, plus one word at a time inside the reader (Python's `split()` builds the whole list, which is `O(length)`).

### Interesting observations

- The word reader turned a problem about spaces into a problem about words. We count what we want.
- "Spaces + 1" is a correct formula only for clean lines. Always ask whether the input is clean.
- The hand scan "letter after a space" is worth knowing too: it is the same idea as counting runs, which comes back in compression.

### Common mistakes

- Counting spaces and adding 1.
- Using `split(" ")` in Java and counting empty pieces.
- Reading with `cin >> line` in C++, which gives only the first word.
- In a hand scan, forgetting that index 0 can start a word.

### Edge cases our tests check

One word after many spaces, one word with spaces only at the end, two spaces between every pair of words, a line of 50,000 one-letter words, one word of 10^5 letters, and a single letter surrounded by about 50,000 spaces on each side.

### Interview follow-ups

- "What if words can also be separated by tabs?" `cin >> w` and `split()` already skip tabs; `StringTokenizer(line)` too.
- "Count the words that start with a capital letter." Same reader, plus a check on `w[0]`.

**Reflection links a new idea to an old one: counting words is the old counter loop, run over the words a reader gives us instead of over characters.**
