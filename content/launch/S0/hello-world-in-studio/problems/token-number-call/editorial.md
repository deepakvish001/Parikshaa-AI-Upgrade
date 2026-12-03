## Problem

**The Annapurna ration shop in Sinnar calls families by token number. The number is already read into `t`. The speaker must say `Token <t>, please come to counter 1.` on one line.**

```text
Input:  7
Output: Token 7, please come to counter 1.
```

The number goes between the fixed start `Token ` and the fixed end `, please come to counter 1.`.

## Understand The Problem

Let's go slowly here. A short problem like this one is the best place to learn a good habit: read the statement, break it into small parts, and ask a few questions before you write any code.

In the first 2 problems the variable was a word. Here it is a number. That changes very little in the output. But it brings two new traps: extra spaces around the number, and zeros in front of it.

> **Note:** A number in the output is just its digits. The number 7 is printed as one character, `7`. It is not `07` or `007`, even if a shop display looks like that.

### Break the statement into parts

Here are the key parts of the statement. Read each one slowly.

- **"The token number is already read for you into the integer variable `t`."** So we do not read anything ourselves. The starter file does it. We only print.
- **"Print the call for it, exactly as shown."** Exactly means every letter, every space, the comma and the full stop. The judge compares characters, not meaning.
- **"Print the number as it is, with no extra zeros in front."** So `7` stays `7`.

### The function shape

There is no function here. The starter gives a program with `t` ready, and we add one line. In plain words:

```text
given:  an integer t
do:     print one line made of three pieces
        1. "Token "
        2. the number t
        3. ", please come to counter 1."
```

Now let us check the details with questions.

### Questions about the input

**What is the smallest token?** 1. Tokens start at 1, not 0. So we never have to print `Token 0`.

**What is the largest token?** 999. So `t` has 1, 2 or 3 digits.

**Can the number have a sign, like `+7` or `-7`?** No. The input is plain digits.

**Can the number have zeros in front, like `007`?** No. The input line has no zeros in front. This matters, because the output must not have them either.

**Does the number fit in an `int`?** Yes. The largest value is 999. An `int` holds numbers up to about 2 billion in C, C++ and Java. We do not need `long`.

**How many numbers are on the input line?** Exactly 1. There is only one family at the counter.

> **Note:** These questions are small, but they are the habit that matters. In a bigger problem, one answer, such as "can the number be negative?", can change the whole solution. Ask them every time, even when the problem looks easy.

### Questions about the output

**How many lines do we print?** Exactly 1. The statement says there is always exactly one token, so there is always exactly one line.

**Is there more than one right output?** No. The sentence is fixed. There is exactly one correct line for each `t`.

**Can there be no answer?** No. Every `t` from 1 to 999 has an answer.

Now look at the output piece by piece. Count the spaces too, because the judge counts them.

1. `Token`, with a capital `T`, then **one** space.
2. The number `t`, with no zeros in front.
3. A comma `,` right after the number, with **no** space before it.
4. One space, then `please come to counter 1`.
5. A full stop `.` at the very end.

**Process.** There is nothing to compute. We print fixed text, then the number, then more fixed text. The counter is always 1.

**Length of the line.** The first part, `Token `, has 6 characters. The last part, `, please come to counter 1.`, has 27 characters. Together that is 33. Add the digits of `t`. So the line has 34, 35 or 36 characters, for tokens of 1, 2 or 3 digits. We will use this count later to check our work.

## Coming Up With The Solution

Let us try a few inputs by hand. We write the expected line for each one, and we say why we chose it.

**Example 1:** `7` → `Token 7, please come to counter 1.`

Why this example? It is the first sample. It shows the comma right after the number and the full stop at the end. It is also a 1-digit token, the simplest kind.

**Example 2:** `1` → `Token 1, please come to counter 1.`

Why this example? It is the smallest token. Now the digit 1 appears twice in the line: once from `t` and once from the fixed counter. Only the first one comes from the input. If someone prints the counter from `t` by mistake, they get the right line for token 1, but a wrong line for every other token.

**Example 3:** `100` → `Token 100, please come to counter 1.`

Why this example? It ends in zeros. The zeros at the end of a number are real digits and must stay. Only zeros in front are wrong.

**Example 4:** `999` → `Token 999, please come to counter 1.`

Why this example? It is the largest token. It fits easily in an `int`, so no special type is needed.

### Which examples do we follow in detail?

We pick two examples, small enough to hold in your head.

- `7` is the sample you can see in the statement. It is a single digit, so it is easy to follow.
- `505` has 3 digits and a zero in the middle. If our idea keeps that zero, it is probably right.

First we will follow `7`, then `505`.

### Observations

- The output is the input number with the same fixed text on both sides. The fixed text never depends on the input.
- The length of the output is the number of digits of `t` plus 33.
- The counter number 1 is part of the fixed text. It never comes from the input.

> **Note:** Not every problem is about speed. In some problems, such as this one, the whole challenge is to match the output character by character. A judge that compares text does not forgive one extra space inside the line, such as `Token 7 ,`. (Spaces at the very end of a line are ignored, as you saw in `two-line-welcome`.)

### Walking through example 1 by hand: input 7

We start with an empty line and build it from left to right. Each step adds a piece.

1. The line is empty so far.
2. Add the fixed start `Token ` (the word and one space). The line is `Token ` with 6 characters.
3. Add the number. The input is `7`, so we add the character `7`. The line is `Token 7` with 7 characters.
4. Add the fixed end `, please come to counter 1.` (27 characters). The line is `Token 7, please come to counter 1.` with 34 characters.
5. Print the line, then a newline.

Check the length: 1 digit plus 33 is 34. It matches.

The output is `Token 7, please come to counter 1.`.

### Walking through example 2 by hand: input 505

The same steps, with a 3-digit number.

1. The line is empty so far.
2. Add `Token `. The line has 6 characters.
3. Add the number. The input is `505`, so we add the 3 characters `5`, `0`, `5`. The zero stays, because it is a real digit in the middle. The line is `Token 505` with 9 characters.
4. Add `, please come to counter 1.` (27 characters). The line is `Token 505, please come to counter 1.` with 36 characters.
5. Print the line, then a newline.

Check the length: 3 digits plus 33 is 36. It matches again.

The reference solution prints `Token 505, please come to counter 1.` for the input `505`, the same as our hand result.

### A wrong approach: let print add the spaces

Many beginners take this wrong turn.

In Python, a beginner writes this, because it looks neat:

```python
print("Token", t, ", please come to counter 1.")
```

The `print` function puts one space between the items you give it. So the 3 items become `Token`, then a space, then `7`, then a space, then `, please come to counter 1.`. The comma now has a space before it.

Here is what it prints for two inputs.

| Input | Output of the wrong program | Expected output |
|---|---|---|
| `7` | `Token 7 , please come to counter 1.` | `Token 7, please come to counter 1.` |
| `42` | `Token 42 , please come to counter 1.` | `Token 42, please come to counter 1.` |

Look closely at the space before the comma. It is only one character, but the line is now 35 or 36 characters long instead of 34 or 35. The judge says Wrong Answer, and it says it on the very first sample.

**Lesson: when the comma must touch the number, build the line yourself with `+` or an f-string, so that you choose every space.**

### Other wrong turns, and what they print

Here are three more mistakes. Every output below is what the program really prints.

**Zeros in front.** A ration shop display often shows `007`. So a C beginner writes `printf("Token %03d, ...", t)`. The `%03d` means: print the number with at least 3 characters and fill the front with zeros. It prints:

| Input | Output of the wrong program | Expected output |
|---|---|---|
| `7` | `Token 007, please come to counter 1.` | `Token 7, please come to counter 1.` |
| `42` | `Token 042, please come to counter 1.` | `Token 42, please come to counter 1.` |
| `505` | `Token 505, please come to counter 1.` | `Token 505, please come to counter 1.` |

It passes for tokens 100 to 999 and fails for every smaller token.

**Copying the sample.** A learner sees `Token 7, please come to counter 1.` in the statement and prints that line as it is. For the input `7` it is right. For the input `42` it still prints `Token 7, please come to counter 1.`, which is wrong. The program must use the variable `t`.

**Joining text and a number with the wrong tool.** In Python, `"Token " + t` fails when `t` is an integer. Python stops with `TypeError: can only concatenate str (not "int") to str`. That is a Runtime Error, and nothing is printed.

In C++, `"Token " + t` does not join anything. `"Token "` is a block of 7 bytes (6 letters and an end mark), and `+ t` moves the start `t` places forward. For `t = 3`, `cout << "Token " + t` prints `en `. For `t = 7` it points past the end of the block, so what it prints is undefined: garbage, or a crash. If you write the whole chain, `string line = "Token " + t + ", please come to counter 1.";`, the compiler refuses it: Compilation Error. The cure is `to_string(t)`, or `<<` one piece after the other.

> **Note:** After you find the wrong turns, you know why the right answer is right. A good habit is to run a wrong idea on one sample and look at the real output before you move on.

### Direct approach

The problem is so direct that there is only one sensible idea. For completeness, here is the longest way, which shows that printing a number means printing its digits.

Keep the token as the text you read, like `"7"`. Then build the line one character at a time: the 6 characters of `Token `, each character of the token text, then each character of the fixed end. Print the result. This is correct, but it is long, and every loop is a place for a mistake.

The short idea is this. Every language can print a number next to text. We do not need to treat the line as a long chain of characters. We give the language 3 pieces and it prints them in a row. The pseudocode is:

```text
READ t               (already done by the starter)
PRINT "Token " + t + ", please come to counter 1."
```

How each language joins the pieces:

- **Python:** `"Token " + str(t) + ", please come to counter 1."`, or an f-string, `f"Token {t}, please come to counter 1."`. The `str(t)` turns the number into text first.
- **Java:** `"Token " + t + ", please come to counter 1."`. When one side of `+` is text, Java turns the number into text for you.
- **C:** `printf("Token %d, please come to counter 1.\n", t)`. The `%d` is a hole, and `t` fills it. Plain `%d`, not `%03d`.
- **C++:** `cout << "Token " << t << ", please come to counter 1." << "\n"`. Each `<<` sends one piece to the output. This one sends the number as digits.

#### Reading input in C++

The starter has already read the number. But you should know how it was done, because later problems ask you to do it yourself. Here is a full C++ program.

```cpp
#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    cout << "Token " << t << ", please come to counter 1." << "\n";
    return 0;
}
```

Let us read it line by line.

- `#include <iostream>` brings in `cin` and `cout`, the tools for input and output.
- `using namespace std;` lets us write `cin` instead of `std::cin`.
- `int t;` makes a box called `t` that holds a whole number.
- `cin >> t;` reads the next whole number from the input into `t`. The arrows point the way the data flows: from `cin` into `t`. `cin` skips spaces and line breaks before the number, so the newline after `7` causes no trouble.
- `cout << ... << "\n";` prints the pieces in order. Each `<<` sends the next piece to the output.
- `return 0;` says the program ended well.

For `7`, `505` and `999` it prints `Token 7, please come to counter 1.`, `Token 505, please come to counter 1.` and `Token 999, please come to counter 1.`.

#### Reading input in Java

The Java starter on Parikshaa already reads the number for you. This is its main part, with the print line added.

```java
public class Main {
    public static void main(String[] args) {
        In in = new In();
        int t = in.nextInt();
        System.out.println("Token " + t + ", please come to counter 1.");
    }
}
```

`In` is a small helper class at the bottom of the starter. It reads input fast, and it does four jobs for you.

- `BufferedReader` reads a whole line of input as text, such as `"7"`.
- `StringTokenizer` splits the line into words at the spaces.
- `Integer.parseInt` turns the text `"7"` into the number 7.
- `in.nextInt()` does all three in one call, so `int t = in.nextInt();` is all you write.

`public class Main` is the box that holds the program. The judge looks for a class called `Main`. `System.out.println(...)` prints the text and then a newline. Because the first piece is text, the `+` signs turn `t` into its digits.

(Java also has `Scanner`. It is simpler but slower, and our code does not use it.)

#### A solved variant

Suppose the shop now has 3 counters, and the input has a second number `c`, the counter. Then the sentence is `Token <t>, please come to counter <c>.`. Only one thing changes: the fixed `1` becomes the variable `c`. The two numbers are on one line, separated by a space, and `cin >> t >> c;` reads them in order.

```cpp
#include <iostream>
using namespace std;

int main() {
    int t, c;
    cin >> t >> c;
    cout << "Token " << t << ", please come to counter " << c << "." << "\n";
    return 0;
}
```

For the input `42 3` it prints `Token 42, please come to counter 3.`. For `7 1` it prints `Token 7, please come to counter 1.`, which is our original sample. In Java the same change is `int c = in.nextInt();` after the line for `t`. The traps do not change: no space before the comma, and no zeros in front.

#### Why it is correct

The statement fixes every character of the output except the digits of `t`. Our line has the same fixed pieces in the same order, and between them it puts the digits of `t`, which are exactly the digits of the input. An integer printed with `%d`, `cout` or `+` shows its digits and nothing else, with no sign for a positive number and no padding. So the line we print is the line the statement asks for, for every `t` from 1 to 999.

## Writing The Solution

If the examples and the pseudocode are clear, the code is short. The real work was thinking, not typing.

Check these before you submit:

- Did I use the variable `t`, not the sample's 7?
- Is there exactly one space between `Token` and the number?
- Is the comma right after the number, with no space before it?
- Did I print the number plainly, with no `%03d` or other padding?
- Is the full stop at the end, and is the counter 1?
- Did I print one line only, with nothing extra before or after it?

[[code-tabs]]

> **Tip:** Python's `print` can also join items with no space at all: `print("Token ", t, ", please come to counter 1.", sep="")`. The `sep` option sets what goes between items, and `end` sets what goes at the end instead of the newline. An f-string is still shorter.

## Testing / Reflection

Let us dry-run the code on the sample `7`. A dry run means we act like the computer and write down every variable after every line.

[[visual:token-dry-run]]

| Step | t | line | printed |
|---|---|---|---|
| read | `7` | – | – |
| build | `7` | `Token 7, please come to counter 1.` | – |
| print | `7` | `Token 7, please come to counter 1.` | `Token 7, please come to counter 1.` |

At the end, the printed text is the same as the expected output. The dry run on `505` follows the same 3 steps, and the line gets 2 more digits.

**What is the time complexity?** O(1). The number has at most 3 digits and the fixed text never changes, so the work is the same small amount for every token.

**What is the space complexity?** O(1). The joined line has at most 36 characters, and that does not grow with any input.

### What the judge can say, and what causes it

A judge gives one short word for every run. For this problem, the mistakes and their verdicts are these.

- **Wrong Answer:** a space before the comma, from `print` with commas. You see `Token 7 , please come...`.
- **Wrong Answer:** zeros in front, from `%03d`. You see `Token 007, please come...`.
- **Wrong Answer:** the sample's token printed instead of `t`. You see `Token 7, ...` for every input.
- **Wrong Answer:** a missing full stop or a wrong letter case. You see `Token 7, please come to counter 1`.
- **Runtime Error:** joining text and an integer with `+` in Python. You see a `TypeError`.
- **Compilation Error:** in C++, `string line = "Token " + t + ", please come to counter 1.";` (two pieces of text cannot be added with `+`), or a missing semicolon in C, C++ or Java. In Python the same slip shows up as a Runtime Error, because Python is not compiled first.

The first four are the common ones. They all run without any error, and that is why they are sneaky. The program finishes, and the judge says Wrong Answer. When you see Wrong Answer on a line with a number, look at the characters next to the number first. Most bugs live there. Count the characters: the line must have 34, 35 or 36, plus the newline.

You will not see Time Limit Exceeded here: there is no loop. If a program reads more numbers than the input has, the judge does not wait. Python's `input()` stops with `EOFError` (Runtime Error), and C++ `cin` leaves the extra variable at 0 (Wrong Answer). Only on your own computer, at the keyboard, does such a program sit and wait.

**Interesting observations.**

- Text and numbers mix freely in output. The judge only sees characters.
- Zeros at the end of a number are real. Zeros in front are never printed unless the statement asks for them.
- Spaces around a value are the most common output bug for beginners in Python.
- A wrong idea and a right idea can print the same text for some inputs. The `%03d` mistake gives the right line for 505 and the wrong line for 7. So one passing test does not prove your program is right.

**Related problems.** Try `roll-call-present` next: a bigger number and a colon instead of a comma. Go back to `namaste-board` to compare a word in the middle of a line with a number in the middle.

**Interview follow-up.** What if the display must always show 3 digits, `Token 007`? Then `%03d` becomes the right tool, and in Python `f"{t:03d}"`. And what if the input is given as `007`? Reading it as an `int` drops the zeros, so read it as text to keep them. You will see two values on one line in `train-platform-board`.

**A number in the output is just its digits: no spaces around it unless the format has them, and no zeros in front.**
