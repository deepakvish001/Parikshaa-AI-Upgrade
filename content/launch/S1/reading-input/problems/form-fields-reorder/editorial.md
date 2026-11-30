## Problem

**A gas agency's tablet saves a form as 3 lines: the city, the PIN, the full name. Read all 3 yourself and print one slip line: `<name>, <city> - <pin>`.**

```text
Input:
Mirzapur
231001
Rekha Devi Yadav
Output:
Rekha Devi Yadav, Mirzapur - 231001
```

This is the first kind of problem in the chapter where the starter is empty. Nothing is read for you. So the real work is the reads, and one of them hides a trap.

## Understand The Problem

Read the **Input** section slowly, one line at a time, and ask three questions about each value: what is it, what type is it, and can it have spaces?

| Value | Where | Type | Spaces? |
|---|---|---|---|
| city | line 1 | one word | no |
| pin | line 2 | `int` (at most 999999) | no |
| name | line 3 | a whole line | yes |

- The city has 1 to 15 letters, so a word read is enough.
- The PIN is from 100000 to 999999. That is far below 2147483647, so `int` is fine.
- The name has 1 to 40 characters and can contain spaces. A word read would stop at the first space. So the name needs a **line** read.

**Output.** One line, in a new order: name first, then a comma and a space, then the city, then space, hyphen, space, then the PIN.

> **Note:** The order of the **reads** follows the input: city, PIN, name. The order of the **print** follows the output: name, city, PIN. Do not mix the two. Read in input order, print in output order.

## Coming Up With The Solution

Let us try some forms by hand.

**Example 1:** `Mirzapur`, `231001`, `Rekha Devi Yadav` → `Rekha Devi Yadav, Mirzapur - 231001`

Why this example? It is the first sample. The name has 3 words, so a program that reads the name as a word prints only `Rekha` and fails at once.

**Example 2:** `Imphal`, `795001`, `Thoiba` → `Thoiba, Imphal - 795001`

Why this example? The name is one word. Here even a word read gives the right answer. It shows why a test with a one-word name can never prove that your name read is right.

**Example 3:** `bhopal`, `462001`, `sunita bai` → `sunita bai, bhopal - 462001`

Why this example? The letters are small. We print them exactly as given. Nothing in the problem asks us to change capital or small letters.

**Example 4:** `Ooty`, `100000`, `Z` → `Z, Ooty - 100000`

Why this example? It uses the smallest PIN and a name of just 1 letter. Small inputs check that the separators `, ` and ` - ` are still right when there is little else on the line.

We will follow Example 1 in the dry run.

**Observations.**

- The first two values are single tokens. Any number or word read works for them.
- Only the third value needs a line read, and it comes right **after a number**. That is exactly where the empty-line trap of this chapter lives.

### Brute force

The most literal way does not use any word or number reads. It takes the whole input as one long text and cuts it by hand at the newline characters.

```text
text ← the whole input
first ← position of the 1st newline
second ← position of the 2nd newline
city ← text before first
pin ← text between first and second
name ← text after second, up to the next newline
PRINT name, ", ", city, " - ", pin
```

It works, but it is easy to get a position wrong by one, and it would break as soon as the input had an extra space. It also never turns the PIN into a number. That is fine here, but not when you need to calculate with it later.

### Optimal

Use the right read for each value, in input order:

```text
city ← read a word
pin  ← read an int
name ← read a whole line (skip the newline left after pin first)
PRINT name + ", " + city + " - " + pin
```

**A wrong turn.** In C++ many learners write `cin >> city >> pin;` and then `getline(cin, name);`. The `cin >> pin` read stops **before** the newline at the end of line 2. So `getline` reads the rest of line 2, which is empty. `name` becomes an empty string, and the program prints `, Mirzapur - 231001`. The real name is still waiting, unread. **Lesson: after a number, a plain line read gets an empty line.** The fix is `getline(cin >> ws, name);`. The `ws` skips the newline (and any spaces) first.

**Another wrong turn.** In Java a learner writes `in.next()` for the name. It returns only `Rekha`. The output `Rekha, Mirzapur - 231001` looks believable, which makes the bug hard to see. A name needs `in.nextLine()`. Our `In` box already skips to the next line after a number, so there is no empty-line trap in Java.

> **Note:** C has the same trap as C++. After `scanf("%d", &pin)` the newline is still waiting, and `fgets` reads only that. Put a space after `%d` (`"%31s %d "`) so that `scanf` eats the newline. Then remember that `fgets` keeps the newline at the end of the name: remove it with `name[strcspn(name, "\n")] = '\0';`.

## Writing The Solution

Before you submit, run down this list:

- Did I read the city, the PIN and the name in that order?
- Did I read the name as a **line**, not as a word?
- In C++, did I write `getline(cin >> ws, name)` and not `getline(cin, name)`?
- In C, did I eat the newline after the PIN and remove the newline from the end of the name?
- In Python and JavaScript, did I take line 3 (index 2) for the name?
- Is the output exactly `name, city - pin`, with one space after the comma and a space on both sides of the hyphen?
- Did I print no prompt like `Enter city:`?

[[code-tabs]]

> **Note:** In Python and JavaScript we read the whole input and split it at `"\n"`. Then line 3 is `lines[2]`, with all its spaces. There is no trap here, because we never mix number reads and line reads.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:slip-dry-run]]

| Step | city | pin | name | printed |
|---|---|---|---|---|
| read-city | `Mirzapur` | – | – | – |
| read-pin | `Mirzapur` | 231001 | – | – |
| read-name | `Mirzapur` | 231001 | `Rekha Devi Yadav` | – |
| print | `Mirzapur` | 231001 | `Rekha Devi Yadav` | `Rekha Devi Yadav, Mirzapur - 231001` |

Now run the same table in your head for the wrong C++ code. The read-name row shows an empty name, and every later row carries that empty value. One wrong read at row 3 spoils the whole slip.

**What is the time complexity?** O(L), where L is the length of the input (at most about 60 characters). Each character is read once and printed once.

**What is the space complexity?** O(L) for the three strings.

**Interesting observations.**

- The trap appears only because a **line** read comes right after a **number** read. Two line reads in a row, or a line read first, have no trap.
- The wrong outputs still look like slips. The judge catches them, but your eyes may not.
- A one-word name hides the word-read bug. Always test a name with spaces.

**Common mistakes.**

- `getline(cin, name)` right after `cin >> pin`.
- `in.next()` or `cin >> name` for a name with spaces.
- Forgetting to remove the newline that `fgets` keeps in C, so the line breaks after the name.
- Printing the values in input order: `Mirzapur 231001 Rekha Devi Yadav`.

**Related problems.** Try `number-then-line` next, which is the same trap in its purest form. Then `two-full-lines`, where both lines have spaces and there is no number at all.

**Interview follow-up.** What if the form had the name first, then the city and the PIN? Then the line read comes first, and there is no leftover newline before it. The trap disappears. Ask yourself, before every line read: did a number or a word read come just before it?

> **Note:** Make a small table of the input before you write any reads: value, line, type, spaces or not. It takes one minute and prevents most reading bugs.

**Read in input order, print in output order, and after a number skip the newline before you read a line.**
