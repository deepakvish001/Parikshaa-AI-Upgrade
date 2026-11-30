## Problem

**Line 1 is a full name (1 to 50 characters, spaces allowed). Line 2 is an age (1 ≤ age ≤ 120). Print `<name> will be <age + 1> next year.`**

```text
Input:  Ammini Joseph
        58
Output: Ammini Joseph will be 59 next year.
```

This revision problem checks 2 skills from the module: reading a whole line that has spaces in it, and building one output sentence from text and a number. The arithmetic is only `+ 1`. The care goes into the reading and the spaces.

## Understand The Problem

Let us answer the 3 questions on paper: input, process, output.

**Input.** 2 lines. The starter has already read line 1 into a text variable `name`, and line 2 into an `int` called `age`.

- Can the name have spaces? **Yes.** `Ammini Joseph` is 2 words, and a name can have 5 words or more.
- Can the name be 1 word? **Yes**, like `Tess`.
- Can the name have signs? **Yes**: dots, a hyphen or an apostrophe, like `K. P. Varghese` or `Mary-Ann D'Cruz`.
- What is the largest age? 120, so `age + 1` is at most 121. That fits easily in an `int`.

**Process.** Add 1 to the age. Nothing else changes: the name is copied exactly as it came.

**Output.** One sentence: the name, then the 9 characters ` will be ` with a space on each side, then the new age, then ` next year.` with a space before it and a full stop at the end.

> **Note:** The starter reads the name the right way on purpose. If you were writing the reads yourself, a single-word read like `cin >> name` in C++ or `in.next()` in Java would stop at the first space. Look at the starter in your language and notice which call reads a **whole line**.

## Coming Up With The Solution

Let us print a few calendar lines by hand.

**Example 1:** `Ammini Joseph` and `58` → `Ammini Joseph will be 59 next year.`

Why this example? It is the first sample. The name has a space in the middle, so it must be read as a line. Then 58 + 1 = 59.

**Example 2:** `Tess` and `9` → `Tess will be 10 next year.`

Why this example? It is the second sample. The name is 1 word, and 9 + 1 = 10 has more digits than 9. Printing a number never needs a fixed width, so the sentence just grows by 1 character.

**Example 3:** `K. P. Varghese` and `120` → `K. P. Varghese will be 121 next year.`

Why this example? It uses the oldest age and a name with dots and 3 words. The dots are part of the name and are printed as they are.

**Example 4:** `Elsy` and `15` → `Elsy will be 16 next year.`

Why this example? A 1-word name passes even a wrong single-word read. But in C, if you forget to cut the newline that `fgets` keeps, even `Elsy` breaks: the output becomes 2 lines.

**Observations.**

- The name is text, and we never change it. We only glue more text after it.
- The age is a number. We add 1 to it, and then turn it back into text inside the sentence.
- The fixed words have spaces **inside** the quotes: ` will be ` and ` next year.`. Without them, the output reads `Ammini Josephwill be59next year.`

> **Note:** In Java and JavaScript, `name + " will be " + (age + 1)` needs the brackets. Without them, Java joins `age` as text first and then joins `1`, giving `581` instead of `59`.

### Brute force

Forget line reads. Read all the input as one block of text, and walk it one character at a time. Every character before the first newline belongs to the name. After the newline, build the age digit by digit: age = age × 10 + the next digit.

```text
READ all input as text
name ← characters before the first newline
age ← 0
FOR each digit d after the newline:
    age ← age × 10 + d
PRINT name, " will be ", age + 1, " next year."
```

This shows what a line read does inside. It is slower to write and easy to get wrong, so we use it only as a checker.

### Optimal

```text
READ line 1 into name        (the whole line)
READ line 2 into age         (a number)
next_age ← age + 1
PRINT name + " will be " + next_age + " next year."
```

**A wrong turn.** In Java, `String name = in.next();`. It reads only `Ammini`. Then `in.nextInt()` meets the word `Joseph`, and `Integer.parseInt` throws an error. The program crashes before it prints anything.

**Another wrong turn.** In C++, `cin >> name;`. It also reads only `Ammini`. Then `cin >> age` meets `Joseph`, fails, and `age` becomes 0. The calendar now says `Ammini will be 1 next year.`, which is wrong twice.

**A third wrong turn.** In C, `fgets` without cutting the newline. The name is stored as `Ammini Joseph` plus a newline, so the sentence splits into 2 lines.

## Writing The Solution

Check these before you submit:

- Do I use the `name` the starter read, and not read it again?
- Do I add 1 to the age?
- Are there spaces inside ` will be ` and before `next`?
- Does the sentence end with a full stop?
- In Java and JavaScript, is `age + 1` inside brackets?

[[code-tabs]]

In C, `printf("%s will be %d next year.\n", name, age + 1)` prints the whole sentence in one call.

## Testing / Reflection

Let us dry-run the code on the sample `Ammini Joseph` and `58`.

[[visual:calendar-line-dry-run]]

| Step | name | age | next_age |
|---|---|---|---|
| name | Ammini Joseph | – | – |
| age | Ammini Joseph | 58 | – |
| next | Ammini Joseph | 58 | 59 |

Then the program prints `Ammini Joseph will be 59 next year.` With a single-word read, the first row would show only `Ammini`, and the trouble would start right there.

**What is the time complexity?** O(n), where n is the length of the name: reading and printing the name touch each character once. The rest is O(1). The brute force is O(n) too.

**What is the space complexity?** O(n) for the name, plus 2 `int` boxes.

**Interesting observations.**

- Reading a number and reading a line are different jobs. A number read skips spaces and stops at the next space. A line read keeps spaces and stops at the newline.
- Here the name comes first, so the line read has nothing left over to trip on. When a number comes first and a line comes after, the line read can catch the empty rest of the number's line. That is the problem `number-then-line` in the chapter on reading input.
- Turning a number into text happens on its own when you print it, or when you join it to a string.

**Common mistakes.**

- Reading the name word by word.
- Keeping the newline from `fgets`.
- Missing spaces around ` will be ` or before `next`.
- Forgetting the full stop, or writing `Next Year`.
- Printing `age` instead of `age + 1`.

> **Note:** For any problem with a text line, test a 1-word input and a many-word input. The many-word one catches word reads, and the 1-word one still catches a kept newline.

**Related problems.** `tea-stall-day-total` builds 2 values from simple arithmetic and prints them on one line. `metro-card-recharge` is again "add to what was there", but with numbers too big for an `int`.

**Interview follow-up.** What if the form gave the birth year instead of the age? Then the age next year is `next_year - birth_year`, where `next_year` is a fixed number like 2027. The reading stays the same, and only the arithmetic line changes. That is the value of keeping input, process and output as separate steps.

**Read a name as a whole line, add 1 to the age, and copy the fixed words with their exact spaces and full stop.**
