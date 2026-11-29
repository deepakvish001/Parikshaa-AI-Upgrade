## Problem

**A school marks sheet gets 4 lines per student: the full name (with spaces), then 3 marks, one per line. Read them yourself and print `<name>: total <m1 + m2 + m3>`.**

```text
Input:  Ritu Kumari
        78
        85
        91
Output: Ritu Kumari: total 254
```

For the first time in this chapter, we read values **and** calculate with them. So every read must give a real number, not just the right characters.

## Understand The Problem

The starter is empty. We start with the table, one row per value, in the order of the input.

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| name | a line with spaces, up to 40 characters | `getline(cin, name);` | `in.nextLine()` |
| m1 | whole number, 0 to 100 | `cin >> m1;` | `in.nextInt()` |
| m2 | whole number, 0 to 100 | `cin >> m2;` | `in.nextInt()` |
| m3 | whole number, 0 to 100 | `cin >> m3;` | `in.nextInt()` |

The three checks:

1. **Same order.** Name first, then the 3 marks.
2. **Right type.** The total is at most 3 × 100 = 300, so `int` is more than enough.
3. **Word or line?** The name can be `Mohd. Arif Khan`. It has spaces, so it is a **line**. The marks are numbers.

**Output.** The name, then `: total `, then the sum. For marks 40, 0 and 100 the sum is 140.

> **Note:** "Each mark is on its own line" tells you where the line breaks are. It does **not** mean you need a line read for each mark. A number read skips the newline in front of a number, so `cin >> m1 >> m2 >> m3` reads 3 numbers on 3 lines.

## Coming Up With The Solution

Let us try some inputs by hand.

**Example 1:** `Ritu Kumari` / `78` / `85` / `91` → `Ritu Kumari: total 254`

Why this example? It is the first sample. The name is first, so a plain line read takes all of line 1 and steps past its newline. The finger is now at the `7` of `78`, and the 3 number reads follow with no trap. 78 + 85 + 91 = 254.

**Example 2:** `Mohd. Arif Khan` / `40` / `0` / `100` → `Mohd. Arif Khan: total 140`

Why this example? It has a 0 and a 100, the two ends of a mark. It also shows the text trap. If you join the lines as text you get `400100`. Only real numbers give 140.

**Example 3:** `Kr. Amit Gupta` / `9` / `9` / `9` → `Kr. Amit Gupta: total 27`

Why this example? With 1-digit marks, joining the text gives `999`, which still looks like a number. A wrong program can print a believable answer. Only the sum, 27, is right.

**Example 4:** `Sneha` / `55` / `66` / `77` → `Sneha: total 198`

Why this example? A 1-word name. A word read (`cin >> name`) passes here, so the tests must also have names with spaces. Each wrong program is caught by a different kind of input.

**Observations.**

- This is the safe order: line first, numbers after. No newline is left behind before the line.
- Python's `readline()` and JavaScript's lines give **text**. `"78"` and `78` look the same when printed, but they behave differently with `+`.
- In C++, Java and C, a number read gives a number directly, so the text trap cannot happen there.

### Brute force

The most literal way counts the total one point at a time, the way you might tick marks on paper.

```text
name ← READ LINE
total ← 0
FOR each of the 3 marks m:
    REPEAT m times: total ← total + 1
PRINT name, ": total ", total
```

This gives the right answer, and at most 300 steps is fast. But it is a long way round to say what one `+` says. It also still needs each mark as a number, to know how many times to repeat. So it does not save us from reading the marks properly.

### Optimal

One line read, three number reads, one addition:

```text
name ← READ LINE                (line 1)
m1, m2, m3 ← READ NUMBER × 3    (lines 2 to 4)
total ← m1 + m2 + m3
PRINT name, ": total ", total
```

**A wrong turn.** In JavaScript, a learner splits the input into lines and writes `lines[1] + lines[2] + lines[3]`. Each line is text, and `+` on text joins it. For the first sample this prints `Ritu Kumari: total 788591`. **Lesson: a line read gives text. Turn it into a number with `Number(...)` in JavaScript or `int(...)` in Python before you calculate.**

**Another wrong turn.** In Python, a learner writes `m1, m2, m3 = map(int, input().split())`, as if the 3 marks were on one line. But line 2 has only 1 mark. Python cannot unpack 1 value into 3 names, so it throws an error and the program stops. The statement says one mark per line; the read must match it.

> **Note:** In C++, `cin >> name` would read only `Ritu`. The next read, `cin >> m1`, then meets `Kumari`. That fails, and m1, m2 and m3 all stay 0. The output `Ritu: total 0` looks calm but is wrong. In Java, `in.next()` makes the same mistake and the program crashes instead.

## Writing The Solution

Check these before you submit:

- Is the name read as a **line**, and read first?
- In C, did I remove the newline that `fgets` keeps?
- In Python and JavaScript, did I turn every mark into a number before adding?
- Did I read the marks one per line, not all from line 2?
- Is the output exactly `name: total sum`, with a space after the colon and a small `t`?

[[code-tabs]]

> **Note:** In C, after `fgets` reads the name, `scanf("%d %d %d", ...)` reads the 3 marks. The spaces in the format skip newlines too, so the 3 lines are read as easily as 1.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:marks-sheet-dry-run]]

| Step | name | m1 | m2 | m3 | total |
|---|---|---|---|---|---|
| read name | `Ritu Kumari` | – | – | – | – |
| read marks | `Ritu Kumari` | 78 | 85 | 91 | – |
| add | `Ritu Kumari` | 78 | 85 | 91 | 254 |
| print | `Ritu Kumari` | 78 | 85 | 91 | 254 |

Now replay it as the wrong JavaScript program would. In row 2 the marks are the text `"78"`, `"85"` and `"91"`. In row 3, `+` joins them into `"788591"`. The table looks almost the same; only the type of the boxes is different, and that is enough to fail.

**What is the time complexity?** O(L), where L is the length of the name (at most 40). The 3 marks and one addition are a fixed amount of work.

**What is the space complexity?** O(L) for the name.

**Interesting observations.**

- The order line, then numbers, has no newline trap. The trap here is the type of what you read, not where the finger is.
- Marks of 1 digit make the text trap look like a real number. Always check with a sample where you know the sum.
- A total of 0 must still be printed as `0`.

**Common mistakes.**

- Reading the name as a word.
- Adding text in Python or JavaScript.
- Reading all marks from one line.
- Printing `Total` with a capital T, or no space after the colon.

**Related problems.** Look back at `number-line-number`, where a number comes before the line and the trap appears. Then try `ration-card-record`, which mixes a big number, a line after numbers and a new print order.

**Interview follow-up.** What if the 3 marks were on one line, like `78 85 91`? Then the same `cin >> m1 >> m2 >> m3` still works in C++ and Java, because number reads skip spaces and newlines alike. Only the Python and JavaScript line-by-line code would need a `split()`.

> **Note:** Before you add anything, ask: "Is this box a number or text?" Printing hides the difference. The `+` sign does not.

**Read the name as a line, read the marks as real numbers, and only then add them.**
