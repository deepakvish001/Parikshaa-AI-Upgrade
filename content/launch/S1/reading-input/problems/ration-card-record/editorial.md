## Problem

**A ration shop keeps a record for each card. Line 1 has the family size f and the card number c (up to 10^12). Line 2 is the head of the family's full name, with spaces. Line 3 is the village, one word. Read them yourself and print 3 lines: `Card <c>`, `Head: <name>, <village>` and `Members: <f>`.**

```text
Input:  5 300412789561
        Ramesh Chandra Yadav
        Belaganj
Output: Card 300412789561
        Head: Ramesh Chandra Yadav, Belaganj
        Members: 5
```

This stretch problem puts three reading skills in one input: a value that needs a big type, a line right after numbers, and an output order that is not the input order.

## Understand The Problem

The starter is empty. Turn the **Input** section into the table, one row per value, in the order of the input.

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| f | small whole number, 1 to 20 | `cin >> f;` | `in.nextInt()` |
| c | whole number up to 10^12 | `long long c; cin >> c;` | `in.nextLong()` |
| name | a line with spaces, up to 40 characters | `getline(cin >> ws, name);` | `in.nextLine()` |
| village | one word, up to 20 letters | `cin >> village;` | `in.next()` |

The three checks:

1. **Same order.** f, then c, then name, then village. The output wants c first and f last, but that is a job for the prints, not the reads.
2. **Right type.** c can be 10^12. The largest `int` is 2147483647, about 2·10^9. So c needs `long long` / `long`. f is at most 20, so `int` is fine.
3. **Word or line?** The name has spaces, so it is a line. The village is one word, so a word read is right.

**Output.** 3 lines, in the record's order: card, head, members.

> **Note:** Keep two orders apart in your head. The **reads** follow the input. The **prints** follow the output. Most mixed-up answers come from letting one order leak into the other.

## Coming Up With The Solution

Let us run inputs by hand. Each one is chosen to catch one kind of mistake.

**Example 1:** `5 300412789561` / `Ramesh Chandra Yadav` / `Belaganj` → `Card 300412789561`, `Head: Ramesh Chandra Yadav, Belaganj`, `Members: 5`

Why this example? It is the first sample, and all three skills show up. The card number is far above 2147483647. The name has 3 words and comes right after numbers. And 5 is read first but printed last.

**Example 2:** `2 48213` / `Sushila Devi` / `Khairi` → `Card 48213`, `Head: Sushila Devi, Khairi`, `Members: 2`

Why this example? It is the second sample. The card number is small, so an `int` program passes the type part here. But a plain `getline` still fails: after `cin >> f >> c`, the finger stands just before the newline of line 1. A plain `getline` reads the empty rest of that line, and then `cin >> village` takes `Sushila`.

**Example 3:** `20 1` / `Abdul Rashid Ansari` / `Chakia` → `Card 1`, `Head: Abdul Rashid Ansari, Chakia`, `Members: 20`

Why this example? f is large and c is tiny. If a program reads line 1 as `c, f` instead of `f, c`, it prints `Card 20` and `Members: 1`. The swap is easy to see here.

**Example 4:** `7 7` / `Sita Ram` / `Rampur` → `Card 7`, `Head: Sita Ram, Rampur`, `Members: 7`

Why this example? f equals c. A swapped read passes this test by luck. It reminds us that one passing test does not prove the order is right; only tests where the values differ can show it.

**Observations.**

- After `cin >> f >> c`, the newline of line 1 is still waiting. The name read must skip it.
- After the name is read as a line, the finger is at the start of line 3. A word read takes the village with no extra step.
- Reordering costs nothing: once all values are in boxes, we can print them in any order.

### Brute force

The most literal way never makes a number at all. It cuts the input into lines by hand, splits line 1 at its space, and keeps every value as text.

```text
lines ← the input cut at every newline
f_text ← the part of lines[1] before the space
c_text ← the part of lines[1] after the space
PRINT "Card ", c_text
PRINT "Head: ", lines[2], ", ", lines[3]
PRINT "Members: ", f_text
```

This is correct, and because nothing is a number, nothing can overflow. But it only works because we never calculate. The day the shop wants "members × 5 kg of rice", the values must be real numbers, and then the type question comes back. So we learn the proper reads.

### Optimal

Read every value with its own read and type, then print in the record's order:

```text
f ← READ NUMBER (int)                (line 1)
c ← READ NUMBER (long long / long)   (line 1)
name ← SKIP the newline, READ LINE   (line 2)
village ← READ WORD                  (line 3)
PRINT "Card ", c
PRINT "Head: ", name, ", ", village
PRINT "Members: ", f
```

**A wrong turn.** A learner writes `int f, c;` because "both are on the same line, so they are the same kind". For `300412789561` the read fails in C++. The stream then stops reading, so the name and village go wrong too. In Java, `long c = in.nextInt();` looks safe because the box is a `long`, but the read itself is `nextInt`, and `Integer.parseInt` throws. **Lesson: the type of the read must match the size of the value, not only the type of the box.**

**Another wrong turn.** A learner fixes the type but writes a plain `getline(cin, name)`. The name comes out empty, and `cin >> village` takes the first word of the name. The program prints `Head: , Ramesh`, which looks like a typing error, not a reading error. **Lesson: every `getline` after a `cin >>` needs `cin >> ws`.**

> **Note:** In C, read line 1 with `fgets` and take both numbers out of it with `sscanf(buf, "%d %lld", &f, &c)`. Then `fgets` reads the name with no leftover newline in the way. Print c with `%lld`, never `%d`.

## Writing The Solution

Check these before you submit:

- Is c a `long long` in C++ and C, and read with `in.nextLong()` in Java?
- Are f and c read in the order `f`, then `c`?
- In C++, is the name read with `getline(cin >> ws, name)`?
- In C, did I remove the newline that `fgets` keeps on the name?
- Are the 3 lines printed in the order card, head, members, with `, ` between name and village?

[[code-tabs]]

> **Note:** In JavaScript, `Number` holds whole numbers exactly up to about 9·10^15, so a card number up to 10^12 is safe without `BigInt`. In Python, `int` has no limit at all.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:ration-card-dry-run]]

| Step | f | c | name | village | printed |
|---|---|---|---|---|---|
| read f, c | 5 | 300412789561 | – | – | – |
| skip, read name | 5 | 300412789561 | `Ramesh Chandra Yadav` | – | – |
| read village | 5 | 300412789561 | `Ramesh Chandra Yadav` | `Belaganj` | – |
| print 3 lines | 5 | 300412789561 | `Ramesh Chandra Yadav` | `Belaganj` | Card, Head, Members |

Now replay row 1 with `int c`. The read fails, the box does not hold 300412789561, and the stream refuses every read after it. Rows 2 and 3 then get nothing. One wrong type in row 1 empties the whole record.

**What is the time complexity?** O(L), where L is the length of the name (at most 40). Every other read and print is a fixed amount of work.

**What is the space complexity?** O(L) for the name and the village.

**Interesting observations.**

- Three different mistakes, three different tests: a big c, any name after numbers, and f different from c.
- A failed read in C++ does not stop the program. It quietly spoils every read after it.
- Reading and printing are two separate steps, with their own orders.

**Common mistakes.**

- `int` for the card number, or `nextInt()` into a `long`.
- A plain `getline` after `cin >> f >> c`.
- Reading `c, f` because c is printed first.
- Forgetting the comma and space between the name and the village.

**Related problems.** Go back to `marks-from-four-lines` for the line-then-numbers order. Then try `form-fields-reorder`, where reading in the input's order and printing in a new order is the whole task.

**Interview follow-up.** Suppose a real ration card number had 12 digits but could start with zeros, like `000412789561`. Would `long long` still work? No: reading it as a number drops the leading zeros. Then the card number must be read as a word, as text. The constraints decide whether a value is a number or a label.

> **Note:** For every new problem, write the table first: value, type, read. Then write the prints in the output's order. Two lists, two orders, no mix-ups.

**Read in the input's order with the right type and the right read for each value; print in the output's order.**
