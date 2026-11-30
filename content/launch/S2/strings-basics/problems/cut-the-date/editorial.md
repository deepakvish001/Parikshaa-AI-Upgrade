## Problem

**Each date comes as `DD-MM-YYYY`. Print it as `YYYY/MM/DD`. Write the function `reformatDate(s)`.**

```text
Input          Output
3              2026/11/29
29-11-2026     2000/01/05
05-01-2000     1999/12/31
31-12-1999
```

We cut each date into its day, month and year, and join them again in the other order, with `/` between them.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For text in a fixed format, ask: is the format always exactly the same? If yes, every piece sits at a known index.

Let's break the statement into its **key parts**:

- We get `t` **dates**, one per line.
- Each date has the **fixed form** `DD-MM-YYYY`: always 10 characters.
- We print the **same digits** in a new order: year, month, day.
- **Leading zeros stay**: `05` is printed as `05`, not `5`. We never turn the pieces into numbers.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string reformatDate(const string& s) {
    // cut day, month and year out of s
    // return year + "/" + month + "/" + day
}
```

We don't know the body yet. But we know what goes in (a 10-character string), what comes out (another 10-character string), and that the answer is three substrings glued together.

### Questions about the dates

- Is the length always 10? **Yes.**
- Are the `-` always at indexes 2 and 5? **Yes**, because the day and the month always have 2 digits.
- Is every date real? **Yes**, from `01-01-1900` to `31-12-2099`. We do not need to check it.
- Can the day and the month be equal? **Yes**, like `07-07-2007`.

### Questions about the output

- One line per date, exactly 10 characters, with `/` instead of `-`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
29-11-2026  ->  2026/11/29
```

**Why this example?** A normal date where the day, month and year are all different, so we can see which piece went where.

```text
05-01-2000  ->  2000/01/05
```

**Why this example?** Zeros at the front of the day and the month. It checks that we copy text, not numbers.

```text
01-02-2003  ->  2003/02/01
```

**Why this example?** The day and the month are small and close. If the code swaps them, the answer `2003/01/02` still looks like a real date, so only a careful check catches it.

Let's write the indexes under the first date, starting from index 0:

```text
index:  0 1 2 3 4 5 6 7 8 9
char:   2 9 - 1 1 - 2 0 2 6
```

- day: indexes `0` to `1`, 2 characters;
- month: indexes `3` to `4`, 2 characters;
- year: indexes `6` to `9`, 4 characters.

Some observations:

- The places never change, because the format is fixed. We never need to search for the `-`.
- Every piece is a run of characters next to each other: a **substring**.
- The answer has the same 8 digits, just in a new order.

### Brute force

Without trusting the fixed places, we could walk the date and start a new piece at each `-`:

```python
pieces = [""]
for ch in s:
    if ch == "-":
        pieces.append("")
    else:
        pieces[-1] += ch
day, month, year = pieces
```

This is correct, and it would even work if the day had 1 digit. But here it rediscovers places the format already tells us.

### Optimal

Cut the three pieces directly. The only hard part is the **second number** of the substring call, and it means different things in different languages:

- **C++ `s.substr(start, length)`**: day `substr(0, 2)`, month `substr(3, 2)`, year `substr(6, 4)`.
- **Java `s.substring(start, end)`**, end **not included**: day `substring(0, 2)`, month `substring(3, 5)`, year `substring(6, 10)`.
- **Python `s[start:end]`**, end not included, like Java: `s[0:2]`, `s[3:5]`, `s[6:10]`.

```python
def reformat_date(s):
    day = s[0:2]
    month = s[3:5]
    year = s[6:10]
    return year + "/" + month + "/" + day
```

A wrong turn worth seeing: someone who learned C++ first writes `s.substring(3, 2)` in Java for "2 characters from index 3". Java reads it as "from index 3 up to index 2", an end before the start, and stops with `StringIndexOutOfBoundsException`. The opposite slip happens too: in C++, `s.substr(3, 5)` takes **5** characters, `11-20`, and the answer becomes `2026/11-20/29`. **Lesson: before every substring call, say the second number aloud as "length" (C++) or "end, not included" (Java, Python).**

> **Note:** Two quick checks help. For Java, the length of `substring(i, j)` is `j - i`, so `substring(3, 5)` has 2 characters. For C++, `substr(i, len)` ends at index `i + len - 1`, so `substr(3, 2)` ends at index 4.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every piece the right length: 2, 2 and 4? Yes.
- Is the order year, month, day? Yes.
- Is the separator `/`, not `-`? Yes.
- Did we keep the pieces as text, so zeros stay? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each date, its three pieces, and the joined answer.

[[visual:cut-date-dry-run]]

### What is the time complexity?

Each date makes three substrings of at most 4 characters and joins them, so it is `O(1)` per date, and the time complexity is `O(t)` overall.

### What is the space complexity?

`O(1)` extra per date, plus the output text.

### Interesting observations

- `YYYY/MM/DD` sorts correctly as plain text, because the biggest unit comes first and every piece has a fixed width. That is why the office wants it.
- Turning `05` into the number `5` would lose the zero. Keep text as text when you only move it.
- A fixed format turns "parsing" into simple index arithmetic.

### Common mistakes

- Java `substring(3, 2)` (a C++ length used as an end).
- C++ `substr(3, 5)` (a Java end used as a length).
- Thinking the end of a Python slice is included and writing `s[3:4]`.
- Swapping day and month.

### Edge cases our tests check

The earliest and latest allowed dates, 29 February 2000, dates where the day equals the month, dates where they differ so a swap shows, zeros inside every piece, and 20,000 dates in one input.

### Interview follow-ups

- "What if the day or month may have 1 digit, like `5-1-2000`?" Then the places move; find the two `-` first, or split on `-`.
- "Print the month name instead of its number." Keep a list of 12 names and use the month number minus 1 as the index.

**Reflection links a new idea to an old one: a substring is a range of indexes, and the only new thing to remember is what the second number means in each language.**
