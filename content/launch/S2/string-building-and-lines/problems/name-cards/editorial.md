## Problem

**Each input line is `first last city` with single spaces, and the letters can be in any case. Print each line as `LAST, First (city)`: the last name in capitals, the first name with only its first letter capital, and the city exactly as typed. Write the function `makeCard(line)`.**

```text
Input                 Output
3                     VERMA, Aman (delhi)
aMaN verMA delhi      NAIR, Priya (Kochi)
PRIYA nair Kochi      SHARMA, Rahul (pune)
rahul SHARMA pune
```

`verMA` becomes `VERMA`, `aMaN` becomes `Aman`, and `delhi` stays `delhi`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When input comes as whole lines, ask exactly how the spaces are given. The answer decides how you split the line.

Let's break the statement into its **key parts**:

- We read `n`, then **`n` whole lines**.
- Each line has **three words**: first name, last name, city, in that order.
- The card **changes the order**: last name first, then first name, then city.
- Three different rules for three words: **all capitals**, **first capital and the rest small**, and **no change**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string makeCard(const string& line) {
    // split line into first, last, city
    // return "LAST, First (city)"
}
```

The function gets one line and returns one line. Reading the lines is the job of `main`.

### Questions about the input

- How are the words separated? **By exactly one space.** No spaces at the start or the end.
- Can a word have one letter? **Yes**. `k` is a valid first name.
- Can the letters be mixed case? **Yes**, in any word.
- Can the city have spaces? **No**. It is one word.

> **Note:** "Is the input given as whole lines?" matters most in C++. After `cin >> n`, the new line that ended the first line is still waiting. If you call `getline` right away, it reads that empty rest of the line and gives `""`. So eat it first with one extra `getline`.

### Questions about the output

- One card per input line, in the same order.
- The punctuation is fixed: a comma and a space after the last name, a space before `(`, and `)` at the end.

## Coming Up With The Solution

Let's look at a few examples first.

```text
rahul SHARMA pune    ->  SHARMA, Rahul (pune)
```

**Why this example?** It is the simplest case: each word is already all small or all capitals. We see the new order and the punctuation clearly.

```text
aMaN verMA delhi     ->  VERMA, Aman (delhi)
```

**Why this example?** Mixed case inside words. The first name must lose its capital `M`, so "make only the first letter capital" is not enough; the other letters must become small too.

```text
k b MYSURU           ->  B, K (MYSURU)
```

**Why this example?** One-letter names, and a city in capitals that must stay in capitals. Code that "fixes" the city fails here.

Some observations:

- The line always has three words, so **splitting by spaces** gives us exactly `first`, `last` and `city`.
- Each word needs its own small job. Two helpers are enough: **`upperWord`** (all capitals) and **`titleWord`** (first capital, rest small).
- The city is copied as it is. **Doing nothing is also a rule.**

### Brute force

We could walk the line character by character: find the first space, then the second space, cut the three parts by index, and change each letter's case with character codes (`ch - 32` for a small letter).

This works, but it is long and every index is a chance for an off-by-one mistake. The language already gives us tools for splitting and for changing case.

### Optimal

Split the line, change two words, and build the card:

```python
def make_card(line):
    first, last, city = line.split()
    card = last.upper() + ", " + first[0].upper() + first[1:].lower() + " (" + city + ")"
    return card
```

In C++ we split with a `stringstream`: `stringstream ss(line); ss >> first >> last >> city;`. In Java we use a `StringTokenizer`. Both read words the same way `cin` does.

Let's run it by hand on `aMaN verMA delhi`:

- Split: `first = "aMaN"`, `last = "verMA"`, `city = "delhi"`.
- `upperWord("verMA") = "VERMA"`.
- `titleWord("aMaN")`: index 0 `a` becomes `A`; `M`, `a`, `N` become `m`, `a`, `n`. Result `"Aman"`.
- Card: `"VERMA" + ", " + "Aman" + " (" + "delhi" + ")"` = `"VERMA, Aman (delhi)"`.

> **Note:** Joining a few pieces once with `+` is fine. The rule "never `s = s + ...`" is about loops that run many times on a growing string. Here each card is built once, and all the cards are collected with `+=` or a `StringBuilder`.

A wrong turn worth seeing: in C++, a learner writes `cin >> n;` and then the loop with `getline` straight away. The first `getline` returns an empty line, the first card prints as `, ()`, and the last student is never read. **Lesson: after `cin >> n`, always eat the rest of the line before the first `getline`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Did C++ eat the end of the first line? Yes, one `getline` before the loop.
- Does `titleWord` make the other letters small? Yes.
- Is the city untouched? Yes.
- Are the comma, spaces and brackets exactly right? Check against sample 1.

[[code-tabs]]

Notice how short this part is. The real work was in reading the lines safely and giving each word its rule.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the split, the card, and the printed line.

[[visual:name-cards-dry-run]]

### What is the time complexity?

Each character of each line is read once and written once, so the time complexity is `O(total input length)`.

### What is the space complexity?

`O(length of one line)` for the words and the card, plus the output we collect before printing.

### Interesting observations

- Splitting a line into words with a `stringstream` or `StringTokenizer` works the same as reading words with `cin`.
- Good helpers make the main function read like the statement: `upperWord(last)`, `titleWord(first)`, `city`.
- In Java, `BufferedReader.readLine()` has no leftover new line problem. That trap is only for C++ `cin >> n` followed by `getline`.

### Common mistakes

- Forgetting to eat the new line after `cin >> n`.
- Making only the first letter capital and leaving `PRIYA` as `PRIYA`.
- Changing the city's letters.
- Missing the space between the comma and the first name, or before `(`.

### Edge cases our tests check

One-letter names, words of 25 letters, every word in capitals, every word in small letters, mixed case inside words, and 10000 lines.

### Interview follow-ups

- "What if a person can have a middle name?" Read all words of the line; the last two are the last name and the city.
- "What if words can be separated by many spaces?" A `stringstream` or `StringTokenizer` already skips them; `split(" ")` would not.

**Reflection links a new idea to an old one: `getline` plus a `stringstream` is just `cin` used on one line at a time.**
