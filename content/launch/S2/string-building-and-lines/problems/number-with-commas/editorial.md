## Problem

**We get integers from `-10^18` to `10^18`. For each one, we must print it with a comma before every group of 3 digits, counted from the right, keeping a minus sign in front, inside a function `withCommas(x)`.**

```text
Input        Output
3            1,234,567
1234567      -1,000
-1000        0
0
```

`1234567` has 7 digits. Cut into threes from the right, they are `1 | 234 | 567`, so the answer is `1,234,567`. `-1000` keeps its minus sign, and its digits `1000` become `1,000`. `0` has one digit and needs no comma.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. A formatting problem looks easy, so people skip the questions. But the bugs here hide in the small cases: zero, short numbers, and the sign.

Let's break the statement into its **key parts**:

- We get `t` **integers**. Each one can be **positive, negative or zero**.
- The groups of 3 are counted **from the right**. Only the **leftmost** group can be shorter than 3.
- A **negative** number keeps its `-` **in front**, and there is **never a comma right after the minus**.
- Numbers with **1 to 3 digits** get **no comma**.
- The numbers go up to `10^18`, which needs a **64-bit** integer.
- We build the answer from the **digits of the string form** of the number.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string withCommas(long long x) {
    string s = to_string(x);
    // set the sign aside, walk the digits,
    // put a comma in the right places
    return r;
}
```

We don't know the rule for "the right places" yet. But we know what goes in (one 64-bit number), what comes out (a string with digits, maybe a minus, and commas), and that the work starts from `to_string`.

### Questions about the numbers

- Can a number be negative? **Yes.**
- Can it be zero? **Yes.** And `0` is written as `0`, not as an empty line.
- How big? **From `-10^18` to `10^18`.** `10^18` has 19 digits. It does not fit in a 32-bit `int`, but it fits in `long long` and Java `long`.
- Can there be leading zeros, like `007`? **No.** Can there be a `+` sign? **No.**

### Questions about the output

- How long can an answer be? `-1,000,000,000,000,000,000` is the longest: 1 sign, 19 digits, 6 commas, **26 characters**.
- How short? **1 character**, for one-digit numbers like `0` or `7`.
- How many commas? For a number with `d` digits, it is `(d - 1) / 3` with whole-number division. `1` to `3` digits: none. `4` to `6`: one. `19`: six.

### Questions about the style

- Is it the Indian style, `12,34,567`? **No.** Every group is of 3 here.
- Does the sign count as a digit? **No.** That is the most common slip, as we will see.

> **Note:** "How many commas for `d` digits?" is a small formula you can check on any example by eye. If your answer for `1234567` has one comma or three, something is off before you even look at where they are.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1234567   ->  1,234,567
```

**Why this example?** A normal positive number whose length, 7, is not a multiple of 3. The first group is short, `1`, so it shows that counting must start from the right.

```text
-123456   ->  -123,456
```

**Why this example?** A negative number whose digit count, 6, is a multiple of 3. If the minus sign is counted as a seventh "digit", a comma lands right after it: `-,123,456`.

```text
0         ->  0
```

**Why this example?** The smallest case, and a trap for one popular method. A loop that takes digits with `% 10` while the number is above 0 never runs for 0.

```text
1000000000000000000  ->  1,000,000,000,000,000,000
```

**Why this example?** The largest value. It has 19 digits and six commas, and it only works with a 64-bit integer.

We will use `1234567` and `-1000` for our hand run. Together they show the short first group and the sign.

Some observations:

- Look at the digits of `1234567` with their index: `1` is at index 0, `2` at index 1, and so on up to `7` at index 6. The commas go **before index 1** and **before index 4**.
- Before index 1 there are 6 digits from there to the end. Before index 4 there are 3. So a comma goes before index `i` when the number of digits **from `i` to the end**, `size - i`, is a **multiple of 3**.
- Index 0 never gets a comma before it, even when `size` is a multiple of 3. `123` must not become `,123`.
- The sign is not a digit. If we take it off first, the rule above only ever sees digits.

### Brute force

Many languages can already do this. In Python, `format(x, ",")` gives `1,234,567`. In Java, `String.format("%,d", x)` does it too (on the usual English settings).

```python
answer = format(x, ",")
```

This is correct, and in real work it is often the right call. But it hides the rule, so it teaches nothing, and an interviewer will ask you to write it without the library. It is a good **checker**, though: our tests compare the hand-written version with it on small inputs.

A second "brute" idea is to do it by arithmetic: take the last digit with `x % 10`, put it in front, divide by 10, and add a comma after every third digit.

```python
r = ""
count = 0
while x > 0:
    if count > 0 and count % 3 == 0:
        r = "," + r
    r = str(x % 10) + r
    x //= 10
    count += 1
```

This counts from the right without any thought, which is nice. But look at the edges. For `x = 0` the loop never runs, and `r` stays empty: the answer is an empty line. Negative numbers need `abs` first and the sign added back later. And `r = str(...) + r` puts a new piece **in front** of `r`, which copies the whole string each time. For 19 digits that does not matter, but it is a habit to avoid.

### Optimal

Let's work on the **string** of digits, as the statement asks.

1. `s = to_string(x)`.
2. If `s[0]` is `-`, remember the sign and remove it from `s`.
3. `size = len(s)`. Start `r` with the sign (`"-"` or empty).
4. For `i` from `0` to `size - 1`: if `i > 0` and `(size - i) % 3 == 0`, add a comma. Then add `s[i]`.

```python
def with_commas(x):
    s = str(x)
    sign = ""
    if s[0] == "-":
        sign = "-"
        s = s[1:]
    size = len(s)
    r = sign
    for i in range(size):
        if i > 0 and (size - i) % 3 == 0:
            r += ","
        r += s[i]
    return r
```

We walk the digits **from the left**, but the test `(size - i) % 3 == 0` counts **from the right**. That is the key idea: we do not need to reverse anything, because we know the length.

Let's run it by hand on `1234567`, starting from index 0:

- `s = "1234567"`, no sign, `size = 7`, `r = ""`.
- `i = 0`: `i > 0` is false, so no comma. Add `1`. `r = "1"`.
- `i = 1`: `7 - 1 = 6`, a multiple of 3. Add a comma, then `2`. `r = "1,2"`.
- `i = 2`: `5`, no. Add `3`. `i = 3`: `4`, no. Add `4`. `r = "1,234"`.
- `i = 4`: `7 - 4 = 3`, yes. Add a comma, then `5`. `r = "1,234,5"`.
- `i = 5`: `2`, no. `i = 6`: `1`, no. Add `6` and `7`. `r = "1,234,567"`.

Two commas, and `(7 - 1) / 3 = 2`. The check passes.

Now `-1000`:

- `s = "-1000"`. The first character is `-`, so `sign = "-"` and `s = "1000"`, `size = 4`, `r = "-"`.
- `i = 0`: no comma. `r = "-1"`.
- `i = 1`: `4 - 1 = 3`, yes. `r = "-1,0"`.
- `i = 2`, `i = 3`: no. `r = "-1,000"`.

And `0`: `s = "0"`, `size = 1`, the loop runs once with `i = 0`, no comma, `r = "0"`. Zero needs no special case, because the string `"0"` already has one digit.

> **Note:** Converting to a string first is what makes 0 easy. The number 0 has no digits for `% 10` to find, but the string `"0"` has exactly one character. When a problem is about how a number **looks**, start from its text.

#### Why `size - i` works

Think of each digit by its place **from the right**. In `1234567`, the `7` is in place 1, the `6` in place 2, and the `1` in place 7. A comma always sits just after place 3, place 6, place 9, and so on, when we read from right to left. In other words, a comma goes before a digit whose place from the right is 3, 6, 9 and so on, but not before the leftmost digit.

The digit at index `i` from the left has `size - i` digits from it to the end, itself included. That count is exactly its place from the right. So `(size - i) % 3 == 0` asks "is this digit in place 3, 6, 9, ...?", and `i > 0` says "but not the first digit of the number". Two short checks, and the right-to-left rule is done in a left-to-right walk, with no reversing and no second string.

#### Three wrong turns

Let's collect the slips, because each one is a real habit.

- **Counting groups from the left.** The test `i > 0 && i % 3 == 0` puts a comma after every three digits **read so far**. On `1234567` it gives `123,456,7`. It is only right when the length is a multiple of 3, which is why `123456` hides the bug. **Lesson: test with a length that is not a multiple of 3, like 4 or 7 digits.**
- **Counting the minus sign.** If we skip step 2 and run the rule on `"-123456"`, then `size = 7` and at `i = 1` the test sees `7 - 1 = 6`: a comma goes between the `-` and the `1`. The answer is `-,123,456`. **Lesson: separate what is not a digit before you count digits.**
- **The `% 10` loop and zero.** As we saw, `while x > 0` never runs for 0, so 0 prints as an empty line. **Lesson: when you pick a loop condition, run it in your head on the smallest input.**

There is one more trap, and it is not in the logic. `10^18` does not fit in `int`. If you read the numbers into `int`, C++ `cin` fails, and Java `Integer.parseInt` throws. Use `long long` in C++ and `long` in Java.

#### Recap

1. Turn the number into a string, and set the `-` aside.
2. Walk the digits from the left. Before index `i > 0`, add a comma when `size - i` is a multiple of 3.
3. Put the sign in front. Build with `+=` in C++ and a `StringBuilder` in Java, and collect all answers in one output buffer.

As pseudocode:

```text
s = to_string(x)
sign = ""; if s[0] == '-': sign = "-", s = s without its first character
r = sign
for i = 0 .. len(s)-1:
    if i > 0 and (len(s) - i) % 3 == 0: append ','
    append s[i]
return r
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Are the numbers read as 64-bit integers? Yes.
- Is the minus sign taken off before `size` is measured? Yes.
- Is the comma test `i > 0 && (size - i) % 3 == 0`, so there is never a comma at the very start? Yes.
- Is the comma added **before** `s[i]`, not after? Yes.
- Does `0` give `"0"`? Yes, the loop runs once.
- Is everything printed once, from one output buffer? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each comma as it goes in, and each answer as it is printed.

[[visual:number-commas-dry-run]]

### What is the time complexity?

A number has at most 19 digits, so one call does at most 19 small steps plus up to 6 commas. That is `O(digits)` per number, and the time complexity over all numbers is `O(t · digits)`, about `30000 · 26` characters in the worst test. The real cost is reading and printing, which is why we print once at the end.

### What is the space complexity?

`O(digits)` for one answer, and the output buffer holds all of them: at most about 26 characters per number.

### Interesting observations

- We walk from the left but count from the right, using `size - i`. Knowing the length up front often removes the need to reverse.
- Starting from the string form makes 0 and the sign easy. Starting from arithmetic makes them special cases.
- The number of commas, `(d - 1) / 3`, is a free check on any answer.
- The same rule with 2 instead of 3 after the first group gives the Indian style. A good follow-up to try.

### Common mistakes

- Counting the groups from the left: `1234` becomes `123,4`.
- Counting the minus sign as a digit: `-100` becomes `-,100`.
- A comma at the very start, `,123`, from forgetting `i > 0`.
- Printing nothing for 0 with a `while x > 0` digit loop.
- Reading the numbers into a 32-bit `int`.
- Putting each new piece in front of the answer with `r = piece + r`, which copies the whole string each time.

### Edge cases our tests check

`0` alone and in the middle of the output, `-1`, every digit count from 1 to 6 for positive and negative numbers, `1000` and `-100`, numbers around one million, 8, 9 and 18 digits, the two ends `10^18` and `-10^18`, and 30000 numbers in one test, all negative or all with a length that is a multiple of 3.

### Interview follow-ups

- "Write it in the Indian style." The last 3 digits form one group, and every group before it has 2 digits: `12,34,567`.
- "Add a decimal part, like 1234567.89." Split at the dot, put commas in the whole part only, and join again.
- "Undo it: read 1,234,567 and give the number." Skip the commas, then convert with `stoll` or `Long.parseLong`.

### Related problems

`digits-to-number` and `digit-count-and-sum` also move between a number and its digits; `join-with-commas` builds a list with a separator between items but not at the ends.

**Reflection links a new idea to an old one: placing a comma is the same "separator between items, not at the ends" idea we used for joining lists, and the only new part is counting the items from the right with `size - i`.**
