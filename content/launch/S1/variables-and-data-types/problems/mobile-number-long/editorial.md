## Problem

**The reception desk of Nalanda Hostel shows a line when the warden must call a parent. The mobile number `m` and the parent's name are already read. Print `Call <name> at <m>`. The catch: every 10-digit mobile number is too big for an `int`.**

```text
Input:   9876543210 Kavya
Output:  Call Kavya at 9876543210
```

The output is one simple line: 2 fixed words, the name and the number. There is no loop and no condition. The whole lesson is in the box that holds `m`, so we will spend most of our time there.

## Understand The Problem

Let's not jump to a solution. When a problem looks this easy, the danger is that we stop reading and type the first thing we know. A system helps us here. We first understand the problem, and only then we write code.

A phone number looks like a normal whole number, so a beginner reaches for `int` without thinking. This problem is built so that this habit fails on every single test. It is a small problem with one sharp lesson.

> **Note:** "It is a number" is not enough to choose a type. Ask how large it can be, then pick the smallest type that is surely big enough.

**Breaking the statement into parts.** Read the statement slowly and pull out the key words.

- The input has **2 values**: the mobile number `m` and the **name** of the parent.
- The output is **one line** made of 4 pieces: `Call`, the name, `at`, the number.
- The name must be printed **exactly as typed**. We do not change small letters to capital letters.
- The number must be printed with **all 10 digits**, with no spaces and no dashes inside.

The function we need to fill in is tiny. In words it is this:

```text
printCall(m, name)    // m is a 64-bit whole number, name is a string
                      // prints one line: Call <name> at <m>
```

We already know the input, the output, and the one risk: the size of `m`.

> **Note:** The questions below are short, but they matter. If one answer changes, the solution can change too. Here, one answer (the range of `m`) changes the type we must use.

**Questions about the input.**

- Can `m` be negative? **No.** A phone number has no minus sign.
- What is the range of `m`? **6000000000 to 9999999999.** Indian mobile numbers start with 6, 7, 8 or 9, and have 10 digits.
- Can `m` start with 0? **No.** So no digit is lost when we store it as a number.
- Is the name empty? **No.** It has 1 to 20 letters.
- Can the name have a space inside? **No.** It is one word.
- Does the name have capital letters? **It can have both.** `Kavya`, `MANJULA` and `zoya` are all valid.
- Can the name be the word `Call`? **Yes.** It is only a name, so we do not treat it in a special way.

**Questions about the output.**

- How many lines? **Exactly one.**
- Can there be no answer? **No.** Every input has an answer.
- Can there be more than one right answer? **No.** There is exactly one right output, so a spelling mistake in `Call` or `at` makes the answer wrong.

**One more question: overflow.** An `int` holds values up to 2147483647 only. Can `m` go above that? **Yes, and it always does.** This is the heart of the problem. Now we have a basic understanding, and we can move toward the solution. If you feel unsure at any point, come back to this list and fix your system before you fix your code.

## Coming Up With The Solution

First, the type. This is the only real decision, so let us do it with numbers and not with feeling.

An `int` uses 32 bits. Its largest value is 2^31 − 1 = 2147483647. That number has 10 digits, and so does every mobile number. This is why counting digits is a trap: both have 10 digits, but they are not the same size. We must compare the first digit too. 2147483647 starts with 2, and every mobile number starts with 6 or more.

So even the smallest mobile number, 6000000000, is about 2.8 times the `int` limit. The largest, 9999999999, is about 4.7 times the limit. There is no mobile number that fits in an `int`.

A `long long` in C++ and C, and a `long` in Java, use 64 bits. Their largest value is 9223372036854775807, about 9.2·10^18. That is far more than 9999999999, so these types are safe.

Now let us try examples. We will choose them on purpose.

**Example 1:** `9876543210 Kavya`

Let us walk through every step by hand.

1. Read the first word, `9876543210`. Store it in `m`, a 64-bit box. Now `m = 9876543210`.
2. Read the second word, `Kavya`. Store it in `name`.
3. Start the line with the fixed word and one space: `Call `.
4. Add the name: `Call Kavya`.
5. Add a space, the fixed word `at` and a space: `Call Kavya at `.
6. Add the number as text, all 10 digits: `Call Kavya at 9876543210`.
7. Print the line and a newline.

Output: `Call Kavya at 9876543210`. This is the same as the sample.

**Why this example?** It is the sample, so it is the easiest place to start. It shows the order change: the number comes first in the input, but last in the output.

**Example 2:** `7012345678 Harpreet`

1. Read `7012345678` into `m`. Now `m = 7012345678`. It starts with 7 and has 10 digits.
2. Read `Harpreet` into `name`.
3. Build the line: `Call ` + `Harpreet` + ` at ` + `7012345678`.
4. Print.

Output: `Call Harpreet at 7012345678`.

**Why this example?** It is a different parent with a longer name. It also has a 0 in the second place of the number. A 0 inside the number is safe, because only a leading 0 would be lost, and no mobile number starts with 0.

**Example 3:** `6000000000 A`

1. Read `6000000000` into `m`. Now `m = 6000000000`.
2. Read `A` into `name`.
3. Build the line: `Call A at 6000000000`.
4. Print.

Output: `Call A at 6000000000`.

**Why this example?** It has the smallest allowed number and the shortest name. Even this smallest number is above 2147483647. So there is no "lucky" test where an `int` program can pass. Every test is a test for the type.

**Example 4:** `6666666666 Call`

1. Read `6666666666` into `m`.
2. Read `Call` into `name`.
3. Build the line: `Call ` + `Call` + ` at ` + `6666666666`.
4. Print.

Output: `Call Call at 6666666666`.

**Why this example?** The name is the same as the fixed word. It looks strange, but nothing changes. The rule is always: fixed word, name, fixed word, number. A program that tries to be clever with the word `Call` can fail here.

**Which example do we choose?** We choose Example 1. It is the sample, it is not too small and not too big, and we can hold it in our head. It has a number that needs 64 bits, a name with mixed case, and the order change. Later, we will dry run the code on it.

**Observations.**

- Every input breaks `int`. In other problems, small tests can hide a wrong type. Here, nothing hides it.
- The 2 values come in one order and leave in the other order. Printing them in input order is a real risk.
- The number is printed as it is. We never add, subtract or multiply it. We only show it.
- The work is tiny. We must write every letter of the name, so O(L) time is the least we can do, where L is the length of the name.

**Size boxes.** Before we write code, let us keep a small table of the box sizes. It is useful in almost every problem.

| Type | Bits | Largest value | Fits 9999999999? |
|---|---|---|---|
| `int` (C, C++, Java) | 32 | 2147483647 | No |
| `long` in Java | 64 | 9223372036854775807 | Yes |
| `long long` in C and C++ | 64 | 9223372036854775807 | Yes |
| `long` in C++ on Windows | 32 | 2147483647 | No |

> **Note:** The last row is a trap. In C++ on some systems, such as Windows, `long` has only 32 bits. In Java, `long` always has 64 bits. To be safe in C and C++, write `long long` every time you need 64 bits.

### Direct approach

The idea is short. Keep `m` in a 64-bit box, as the starter does. Then join the pieces and print them in one go.

```text
READ m, name              (already done by the starter, m in a 64-bit box)
line <- "Call " + name + " at " + m
PRINT line
```

Here is how each language joins a number and text:

- In Python, `str(m)` turns the number into text before joining. Python integers have no limit, so there is no overflow.
- In C++, `to_string(m)` does the same for a `long long`. You can also send each piece to `cout` one after the other.
- In Java, `+` after a string joins the `long` as text.
- In C, one `printf` with `%s` for the name and `%lld` for the number.
- In JavaScript, a `Number` is exact up to about 9·10^15, so 10 digits are safe.

**The text way.** There is another way that avoids number types completely. Read the number as a word of 10 digit characters, copy the digits one by one, and glue the line piece by piece. It is correct, and for a phone number it is even a sensible idea, because we never add or multiply phone numbers. But this chapter is about choosing a type. And when the same size appears in a value we must calculate with, such as a total bill, text will not work. So we keep the number in a 64-bit box.

**A wrong turn: using `int`.** A beginner declares `int m;`. Let us run this on `9876543210 Kavya` and see what really happens. These outputs come from running the programs.

- **Java:** `in.nextInt()` calls `Integer.parseInt` on the word `9876543210`. The text does not fit in an `int`, so Java throws `NumberFormatException: For input string: "9876543210"`. The program stops, and nothing is printed. Verdict: **Runtime Error (RE)**.
- **C++:** `cin >> m` with an `int` fails quietly. `m` becomes 2147483647, and the stream goes into a failed state. Because of that, the next read, `cin >> name`, does nothing, and `name` stays empty. The program prints `Call  at 2147483647`, with 2 spaces in the middle. Verdict: **Wrong Answer (WA)**.

One wrong type gives 2 different verdicts. The C++ program does not even crash, so it is easy to miss the cause. The name is missing and the number is the limit of `int`. **Lesson: when you see RE in Java or a strange 2147483647 in C++, check your types first.**

**A wrong turn: casting after reading.** Some learners read `m` correctly in a `long long` but then copy it into an `int`, for example to pass it to a function. Let us do it by hand for `9876543210`. An `int` keeps only the lowest 32 bits, and 2^32 = 4294967296. We take away 2 copies of it:

9876543210 − 2 × 4294967296 = 9876543210 − 8589934592 = 1286608618.

The output is `Call Kavya at 1286608618`. The program runs, prints a clean line, and the number looks fine, but it is wrong. This is the worst kind of bug: no error, no crash, just a wrong number. Verdict: **WA**.

**A wrong turn: wrong order.** The input gives the number first, so some learners print the values in that same order: `Call 9876543210 at Kavya`. All the words are there, but in the wrong places. The checker compares the whole line, so this is **WA**. **Read the output format, not the input format, to decide the order.**

**Why the direct approach is correct.** The output has a fixed shape: 4 pieces with single spaces. We build exactly these 4 pieces in this order. The name is copied letter for letter, so its case is kept. The number is held in a type that can store every value from 6000000000 to 9999999999, so no digit is lost. Turning a number into text writes all its digits, and since no mobile number starts with 0, no digit is dropped. Every step keeps the data as it was, and so the line is right for every valid input.

**Recap.** Find the range first. Choose a 64-bit type. Print the pieces in the output order, not the input order. Check the spelling of the fixed words.

> **Note:** A good habit is to write the range of every input variable as a comment before you choose its type. It takes 5 seconds and saves a wrong submission.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Before you submit, check these:

- Is `m` still in `long long` / `long`, never copied into an `int`?
- Is the name printed first and the number last?
- Are `Call` and `at` spelled exactly, with one space on each side of `at`?
- Is there exactly one line, ending with a newline, and nothing else?
- In C, is it `%lld` for the number and `%s` for the name?

**How the input is read in C++.** The line `cin >> m >> name;` does 2 reads. The first one skips any spaces, then reads characters up to the next space and turns them into a number. Because `m` is a `long long`, it can take all 10 digits. The second read does the same, but it stores the characters as a word in a string. It stops at the space or at the end of the line, so the name never takes a space with it. The 2 lines before it, `ios::sync_with_stdio(false);` and `cin.tie(nullptr);`, make reading faster. For one line they do not matter, but they are a good habit.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m;
    string name;
    cin >> m >> name;
    string line = "Call " + name + " at " + to_string(m);
    cout << line << "\n";
    return 0;
}
```

In the line `"Call " + name`, the left side is a text in quotes and the right side is a `string`, so `+` joins them. We cannot write `"Call " + " at "` with 2 quoted pieces and nothing else, because C++ cannot add 2 quoted texts: the compiler stops with an error. It works because `name`, a `string`, is the second piece. `"Call " + name` gives a `string`, and every `+` after it has a `string` on its left. If 2 quoted pieces meet first, the build fails. The call `to_string(m)` turns the `long long` into text.

**How the input is read in Java.** The starter gives us a small helper class, `In`. Inside it, `BufferedReader` reads a whole line from the input in one call. `StringTokenizer` then cuts the line at spaces into words. The method `next()` gives the next word. The method `nextLong()` takes the next word and calls `Long.parseLong` on it, which turns the text into a `long`. The name is read with `next()` as a `String`.

```java
In in = new In();
long m = in.nextLong();
String name = in.next();
System.out.println("Call " + name + " at " + m);
```

Order matters: the number is the first word, so we read it first. If we call `next()` first, `name` gets `9876543210`, and `nextLong()` then tries to read `Kavya` as a number: Java throws `NumberFormatException` and the verdict is RE. And if we use `nextInt()` for the number, Java stops with an exception, as we saw above. In `"Call " + name + " at " + m`, the `+` joins the text with the `long`, so we do not need any conversion call.

We use `BufferedReader` and not `Scanner` because it is much faster on big inputs.

[[code-tabs]]

> **Note:** When a value is only shown and never used in maths, like a phone number or a roll number, storing it as text is also a fine choice in real programs. In this chapter we keep it as a number to practise choosing a type.

## Testing / Reflection

Let us dry-run the code on the sample `9876543210 Kavya`.

[[visual:call-line-dry-run]]

| Step | m | name | line |
|---|---|---|---|
| read | 9876543210 | `Kavya` | – |
| line | 9876543210 | `Kavya` | `Call Kavya at 9876543210` |
| print | 9876543210 | `Kavya` | `Call Kavya at 9876543210` |

Now trace the cast on a second input, `7000000123 Zoya`, in a program that reads a `long long` and then converts it to `int`. A 32-bit `int` keeps the number modulo 4294967296. First, 7000000123 - 4294967296 = 2705032827, which is still above 2147483647, so one more 4294967296 comes off: 2705032827 - 4294967296 = -1589934469. The output is `Call Zoya at -1589934469`. We ran this with g++ 13 to check it. So the "take away 2 copies" rule above is not general, and a cast can even turn the number negative.

**What is the time complexity?** Time complexity is O(L), where L is the length of the name (at most 20). The number always has 10 digits, so the line has at most about 40 characters, and building it takes one step per character. There is no loop over the input and no sorting.

**What is the space complexity?** O(L) for the joined line, plus one 8-byte box for `m`. Since L is at most 20, this is a very small amount.

**Interesting observations.**

- A rule of thumb for sizes: `int` holds about 2 x 10^9, so 9 digits always fit, 10 digits fit only up to 2147483647, and 11 or more never fit. `long long` holds about 9.2 x 10^18, so 18 digits always fit.
- In C++, one failed read stops all the reads after it. That is why the name disappears too.
- The 2147483647 in C++ is not random. Since C++11, `>>` stores the largest `int` when the number is too big, and marks the stream as failed.
- The fixed words make the line easy to read, but each one is a place where a typo can hide.

**Common mistakes, and the verdict each one causes.**

- Using `int` for the phone number in Java. The read throws an exception. Verdict: **RE**.
- Using `int` for the phone number in C++. The read fails and the line is wrong. Verdict: **WA**.
- Using `%d` instead of `%lld` in C. The number is read or printed as an `int`, and the digits come out wrong. For `9876543210` on a common 64-bit machine, we saw `Call Kavya at 1286608618`. The C language does not promise this result, so any outcome is possible. Verdict: usually **WA**.
- Using `long` in C++ and trusting it to be 64 bits. Our judge runs Linux, where `long` has 64 bits, so this passes here. On Windows `long` has only 32 bits, so the same code prints `Call  at 2147483647` on a Windows laptop. Verdict: **AC** here and **WA** on a 32-bit-`long` system, which is why this bug hides well. Write `long long`.
- Printing the number before the name. Verdict: **WA**.
- Writing `call` with a small c, or `At`. Verdict: **WA**, because the checker compares the exact text.
- Writing `"Call " + " at "` in C++ with only quoted pieces, or forgetting a semicolon. The program does not build. Verdict: **CE** (Compilation Error).

**Related problems.** Go back to `big-two-readings` if the `long long` idea is still new. Then try `sum-in-64-bit`, where you add 2 big values and the total itself needs 64 bits.

**Interview follow-up.** Should a phone number be stored as a number or as text? Text is usually better: you never do maths with it, it can start with `+91` or a 0, and its length is fixed. A number type is right for values you calculate with. In the variant below, we split the number into 2 groups with `/` and `%`, so there we needed a number. A good answer shows that you know both sides.

**A solved variant.** Suppose the desk wants the number in 2 groups of 5 digits, like `98765 43210`, so the warden can read it aloud. Now we must calculate with `m`, so the 64-bit box matters even more.

The front 5 digits are `m / 100000`. The back 5 digits are `m % 100000`. For `9876543210`: the front is 98765 and the back is 43210. The line is `Call Kavya at 98765 43210`.

There is a trap in the back part. Take `m = 7000000123`. The front is 70000. The back is 7000000123 % 100000 = 123. If we print 123, the line reads `Call Zoya at 70000 123`, which is wrong: the back group must have 5 digits. We must pad the back part with zeros on the left: `00123`. The right line is `Call Zoya at 70000 00123`.

In C++ we pad with `%05lld`. In Java we pad with `String.format("%05d", back)`. Here is the C++ version:

```cpp
#include <cstdio>
#include <iostream>
#include <string>
using namespace std;

int main() {
    long long m;
    string name;
    cin >> m >> name;
    long long front = m / 100000;
    long long back = m % 100000;
    printf("Call %s at %lld %05lld\n", name.c_str(), front, back);
    return 0;
}
```

And the Java version:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        long m = Long.parseLong(st.nextToken());
        String name = st.nextToken();
        long front = m / 100000;
        long back = m % 100000;
        System.out.println("Call " + name + " at " + front + " " + String.format("%05d", back));
    }
}
```

We ran both on `9876543210 Kavya`, `7000000123 Zoya` and `6000000000 A`. They print `Call Kavya at 98765 43210`, `Call Zoya at 70000 00123` and `Call A at 60000 00000`. Notice the last one: the back group is all zeros, and it still shows 5 digits.

**Before you pick a type, find the smallest and the largest value: here even the smallest is past the int limit, so use long long or long.**
