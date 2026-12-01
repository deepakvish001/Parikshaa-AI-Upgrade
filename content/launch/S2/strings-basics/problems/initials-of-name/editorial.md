## Problem

**Each line is a full name, with possibly extra spaces. Print the first letter of every word as a capital, joined by dots. Write the function `initialsOf(name)`.**

```text
Input                 Output
2                     R.K.S
ravi kumar sharma     A.K
Anita  Kulkarni
```

`ravi kumar sharma` has three words, so three initials: `R`, `K`, `S`. `Anita  Kulkarni` has two spaces in the middle, but it is still two words, so the answer is `A.K` with one dot.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When the input is a line of text, ask exactly what separates the parts: one space, many spaces, spaces at the ends? Most bugs in text problems live there.

Let's break the statement into its **key parts**:

- We get `t` **names**, each on **its own whole line**. A name has spaces inside, so we must read the full line, not one word.
- A name has **2 to 10 words**. Between two words there is **one or more** spaces, and the line may **start** with spaces.
- For each word we take its **first letter** and make it a **capital**.
- The initials are joined with **one dot** between two of them, and no dot at the ends.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string initialsOf(const string& name) {
    // walk the line, find where each word starts,
    // and build "R.K.S" from those letters
}
```

We don't know the body yet. But we know what goes in (one line), what comes out (a short string of capitals and dots), and that the hard part is finding where each word starts.

### Questions about the line

- Can a line be empty? **No**. It always has at least 2 words.
- Can there be two or more spaces between words? **Yes.**
- Can the line start with spaces? **Yes.** Can it end with one? **No.**
- Which characters can a word have? **Only letters**, small or capital.
- How long is a line? **At most 200 characters.**

> **Note:** "Read the whole line" is a skill of its own. In C++, after `cin >> t` the rest of that first line is still waiting, so call `getline` once to finish it before you read the names. In Java, `BufferedReader.readLine()` gives one full line.

### Questions about the output

- One line of initials per name, in order.
- Always capitals, even if the word started with a small letter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
ravi kumar sharma   ->  R.K.S
```

**Why this example?** The simplest case: single spaces, small letters. It shows the capital rule and the dots.

```text
Anita  Kulkarni     ->  A.K
```

**Why this example?** Two spaces between the words. A solution that thinks "every space starts a new word" breaks here.

```text
  kavya rao         ->  K.R
```

**Why this example?** The line starts with spaces. The first character of the line is not a letter, so "the first initial is `name[0]`" is wrong.

We will hand run `Anita  Kulkarni`. It has the double space, which is the heart of the problem.

Some observations:

- A word starts at a **letter** whose left neighbour is a **space**, or at a letter at **index 0**.
- With that rule, extra spaces do not matter: a space after a space starts nothing.
- The number of dots is always the number of initials minus one.

### Brute force

The first idea: cut the line into words, then take the first letter of each. The cut must skip **any run** of spaces. Python's `split()` with no argument does exactly that.

```python
def initials_of(name):
    words = name.split()
    return ".".join(w[0].upper() for w in words)
```

This is correct. But it builds every word as a new string only to read one letter of it. And in other languages the "split on any spaces" call is easy to get wrong: Java's `split(" ")` makes **empty words** for double spaces.

### Optimal

Let's not cut anything. Walk the line once and ask, at each index `i`: **does a word start here?** It does when `name[i]` is not a space and either `i == 0` or `name[i − 1]` is a space.

```python
def initials_of(name):
    r = ""
    for i in range(len(name)):
        if name[i] != " " and (i == 0 or name[i - 1] == " "):
            ch = to_upper(name[i])
            if r != "":
                r += "."
            r += ch
    return r
```

`to_upper` is the trick from the characters chapter: a small letter `c` becomes `c − 'a' + 'A'`.

Let's run it by hand on `Anita  Kulkarni`, starting from index 0:

- `i = 0`: `'A'`, and `i == 0`. A word starts. `r` is empty, so no dot. `r = "A"`.
- `i = 1` to `4`: letters, but the left neighbour is a letter. Nothing.
- `i = 5`: a space. Nothing.
- `i = 6`: a space again. Not a letter. Nothing. (This is where a careless solution adds a dot.)
- `i = 7`: `'K'`, and `name[6]` is a space. A word starts. `r` is not empty, so add a dot, then `K`. `r = "A.K"`.
- `i = 8` to the end: letters after letters. Nothing. Return `A.K`.

> **Note:** The condition `i == 0 || name[i − 1] == ' '` is safe because of the order. When `i` is `0`, the first part is true and `name[−1]` is never read.

A wrong turn worth seeing: "the first initial is `name[0]`, and after every space the next character is an initial". On `Anita  Kulkarni` the first space at index 5 gives a dot and `name[6]`, which is a space; the next space gives another dot and `K`. The answer becomes `A. .K`. **Lesson: decide by what a position is (a letter after a space), not by what you just passed.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the **whole line**, including the spaces at the start?
- In C++, did we finish the first line with one `getline` after `cin >> t`?
- Is the dot added **before** every initial except the first, so there is none at the ends?
- Do we turn only small letters into capitals, and leave capitals as they are?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each index where a word starts, the capital letter, and the answer growing.

[[visual:initials-dry-run]]

### What is the time complexity?

We look at each character of the line once and do `O(1)` work for it, so one name costs `O(line length)`. The time complexity over all names is `O(total input size)`.

### What is the space complexity?

`O(number of words)` for the answer. Nothing else grows.

### Interesting observations

- "Where does a word start?" is a question about **two neighbours**, `name[i − 1]` and `name[i]`. Many text problems (count the words, capitalise each word) use the same test.
- By looking at positions, not at splits, extra spaces stop being a special case.
- Building the answer with "dot before, except the first" is the same trick as printing a list with spaces between, but not at the end.

### Common mistakes

- Java `split(" ")` with double spaces gives empty words, and `"".charAt(0)` throws.
- Adding a dot for every space, which prints extra dots.
- Taking `name[0]` as the first initial when the line starts with spaces.
- Forgetting to make the letter a capital.
- In C++, reading names with `cin >> name`, which reads one word, not the whole line.

### Edge cases our tests check

Spaces before the first word, long runs of spaces, lines of almost only spaces, words of one letter, names in all capitals and all small letters, repeated initials, 10 words of 18 letters, and 2,000 names in one test.

### Interview follow-ups

- "Count the words in the line." Count the positions where a word starts, with the same test.
- "Capitalise the first letter of every word and keep the rest." Same test; change the letter in place in C++, or build a new string in Java.

**Reflection links a new idea to an old one: a word start is just "this box is a letter and the box before it is a space", the same look-at-the-neighbour check we used on arrays.**
