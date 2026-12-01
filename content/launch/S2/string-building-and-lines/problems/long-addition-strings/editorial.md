## Problem

**We get two non-negative numbers as strings of up to `10^5` digits, maybe with leading zeros. We must return their sum as a string with no leading zeros, inside a function `addStrings(a, b)`, by adding digit by digit from the right with a carry.**

```text
Input      Output
2          534
478 56     1000
999 1
```

`478 + 56`: the right column gives `8 + 6 = 14`, so we write `4` and carry `1`. The next column gives `7 + 5 + 1 = 13`, so `3` and carry `1`. The last gives `4 + 1 = 5`. The sum is `534`. In `999 + 1` every column makes `10`, and the carry out of the last column becomes a new digit in front: `1000`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When numbers come as text, ask first: how many digits can they have? If the answer is "more than 18", no integer type will save you, and the whole plan changes.

Let's break the statement into its **key parts**:

- We get `t` **pairs** of numbers, each written as a **string of digits**.
- A number can have up to **`10^5` digits**. That is far beyond any 64-bit integer.
- The numbers are **never negative**, but they can **start with zeros**, like `0099`.
- We print the **sum** with **no leading zeros**. A zero sum is printed as **`0`**.
- The method is **school addition**: from the right, one column at a time, with a carry.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string addStrings(const string& a, const string& b) {
    string r;
    // add column by column from the right, with a carry
    // r gets the digits of the sum, last digit first
    // remove leading zeros, reverse once
    return r;
}
```

We don't know every line yet. But we know what goes in (two digit strings), what comes out (one digit string), and the three steps: add, clean, reverse.

### Questions about the numbers

- Can a number be `0`? **Yes.** Even `000`.
- Can the two numbers have different lengths? **Yes.** One can have 1 digit and the other `10^5`.
- Can a number start with zeros? **Yes.** `0099` is ninety-nine.
- Are there signs, spaces or dots inside? **No.** Only the digits `0` to `9`.
- How many digits in total? **At most `4·10^5`** over all pairs.

### Questions about the output

- How long can the sum be? **One digit longer than the longer input**, at most. Two numbers below `10^n` add up to less than `2·10^n`, so the carry can add only one new digit, and that digit is `1`.
- Can the sum have leading zeros? Only if we let them in. `0099 + 0001` has to print `100`.
- Is the answer always at least one digit? **Yes.** Zero is `0`, not an empty line.

> **Note:** "At most one digit longer" is a check you can do on any example by eye. If your sum of two 3-digit numbers has 5 digits, you added something twice.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
478 + 56     ->  534
```

**Why this example?** A normal sum with two carries and numbers of different lengths. In the last column, `56` has no digit left, so that column uses `0` for it.

```text
999 + 1      ->  1000
```

**Why this example?** The carry runs through every column and then makes a new digit. A loop that stops when the digits run out loses that last `1`.

```text
0099 + 1     ->  100
```

**Why this example?** The leading zeros of the input must not reach the output. If we add the full strings, we get `0100` and must clean it.

```text
000 + 0      ->  0
```

**Why this example?** A zero sum. Cleaning must remove zeros but **keep one**, or we print an empty line.

We will use `478 56` and `999 1` for our hand run, since they are the first sample, and come back to the other two when we clean up.

Some observations:

- In school we start at the **right**, because a carry moves to the **left**. So we walk both strings from their last index down to 0.
- When one number is shorter, it has no digit in the left columns. We use `0` for it there. That is the same as writing leading zeros on paper.
- A column adds at most `9 + 9 + 1 = 19`, so the carry is always `0` or `1`, and it fits in a tiny `int`.
- We find the digits of the sum **right to left**, but we must print them **left to right**. So either we put each new digit in front, or we add it at the end and reverse once.

### Brute force

The first idea: turn both strings into numbers and add them.

```python
answer = str(int(a) + int(b))
```

In Python this is correct, because Python integers have no size limit, and `int("0099")` is `99`, so even the leading zeros go away. But in C++ and Java there is no such type in the standard tools. A `long long` holds numbers up to about `9.2·10^18`, which is 19 digits. A number with `10^5` digits is hopelessly beyond that.

Let's see what happens if we try anyway. We can read a string into a `long long` digit by digit with `v = v * 10 + d`. On `12345678901234567890` (20 digits) the value passes the limit at the last step, and the result is **overflow**: in C++ that is undefined behaviour, and in practice we get a wrong, often negative, number. Java `Long.parseLong` throws an exception instead. Either way, the program fails exactly on the inputs this problem is about.

So the brute force tells us what to do instead: never hold the whole number. Hold **one column** at a time.

### Optimal

We do school addition with two indices and a carry.

1. `i` points at the last digit of `a`, `j` at the last digit of `b`, `carry = 0`, and `r` is empty.
2. While `i >= 0` **or** `j >= 0` **or** `carry > 0`:
   - `d = carry`, plus the digit `a[i]` if `i >= 0`, plus `b[j]` if `j >= 0`. Move `i` and `j` one step left.
   - Add the digit `d % 10` at the **end** of `r`. Set `carry = d / 10`.
3. Now `r` holds the sum **backwards**: the last digit of the sum first. The leading zeros of the sum are at the **end** of `r`. Remove them while `r` has more than one digit.
4. Reverse `r` once and return it.

```python
def add_strings(a, b):
    i = len(a) - 1
    j = len(b) - 1
    carry = 0
    r = ""
    while i >= 0 or j >= 0 or carry > 0:
        d = carry
        if i >= 0:
            d += ord(a[i]) - ord("0")
            i -= 1
        if j >= 0:
            d += ord(b[j]) - ord("0")
            j -= 1
        r += chr(ord("0") + d % 10)
        carry = d // 10
    end = len(r)
    while end > 1 and r[end - 1] == "0":
        end -= 1
    return r[:end][::-1]
```

The digit trick is from the characters chapter: `a[i] - '0'` turns the character `'7'` into the number 7, and `'0' + 5` turns 5 back into the character `'5'`.

Let's run it by hand on `478` and `56`, starting from the right:

- `i = 2`, `j = 1`, `carry = 0`.
- Column 1: `d = 0 + 8 + 6 = 14`. Write `4`, `carry = 1`. `r = "4"`.
- Column 2: `d = 1 + 7 + 5 = 13`. Write `3`, `carry = 1`. `r = "43"`.
- Column 3: `j` is now `-1`, so `b` gives nothing. `d = 1 + 4 = 5`. Write `5`, `carry = 0`. `r = "435"`.
- Now `i = -1`, `j = -1`, `carry = 0`: the loop stops.
- No zeros at the end of `r`. Reverse: `534`.

And on `999` and `1`:

- Column 1: `d = 9 + 1 = 10`. Write `0`, carry `1`. `r = "0"`.
- Column 2: `d = 1 + 9 = 10`. Write `0`, carry `1`. `r = "00"`.
- Column 3: `d = 1 + 9 = 10`. Write `0`, carry `1`. `r = "000"`.
- Both numbers are used up, but `carry = 1`, so the loop runs once more: `d = 1`. Write `1`. `r = "0001"`.
- The last character is `1`, not a zero, so nothing is cut. Reverse: `1000`.

Now the cleaning examples. `0099 + 1`: the columns give `0`, `0`, `1`, `0`, so `r = "0010"`. The last character of `r` is `0`, a leading zero of the sum, so we cut it: `r = "001"`. The next one is `1`, so we stop. Reverse: `100`. And `000 + 0`: `r = "000"`. We cut while there is more than one digit: `"00"`, then `"0"`, and we stop because only one digit is left. Reverse: `0`.

> **Note:** The rule "more than one digit" is what keeps a zero sum alive. Without it, `000 + 0` cuts every zero and prints an empty line.

#### Why add at the end and reverse once?

We could put each new digit in **front**: `r = digit + r`. Then no reverse is needed. But that builds a new string each time, copying all of `r`. For a sum of `10^5` digits that is `1 + 2 + ... + 10^5` copied characters, about `5·10^9`. Too slow. Adding at the end is a quick step in C++ (`+=`), in Java (`StringBuilder.append`) and in Python lists. The one reverse at the end costs only the length of `r`.

The same idea makes the cleaning cheap. The leading zeros of the sum sit at the **end** of `r`, and removing the last character is quick (`pop_back` in C++, `setLength` in Java). If we had reversed first, we would have to remove characters from the front, which moves everything.

#### Three wrong turns

Let's collect the slips, because each one is a real habit.

- **Dropping the last carry.** A loop `while (i >= 0 || j >= 0)` stops when the digits run out. On `999 + 1` it builds `000`, cleans it to `0`, and prints `0` instead of `1000`. **Lesson: a loop that carries something forward must also ask whether something is still being carried.**
- **Keeping the leading zeros.** If we skip step 3, `0099 + 1` prints `0100` and `000 + 0` prints `000`. Both are the right value, written the wrong way, and the judge compares text. **Lesson: when the output is a string, its exact form is part of the answer.**
- **Parsing into `long long`.** It works on every small test, so it feels right. On `12345678901234567890 + 98765432109876543210` it overflows and prints garbage. **Lesson: check the size limits before you choose the type. `10^5` digits means "string".**

#### Recap

1. Two indices from the right, a carry starting at 0.
2. Loop while a digit **or** a carry is left. Each column: `d`, write `d % 10` at the end of `r`, carry `d / 10`.
3. Cut zeros from the end of `r`, keeping at least one digit. Reverse once.

As pseudocode:

```text
i = len(a)-1, j = len(b)-1, carry = 0, r = empty
while i >= 0 or j >= 0 or carry > 0:
    d = carry
    if i >= 0: d += digit a[i]; i -= 1
    if j >= 0: d += digit b[j]; j -= 1
    append (d % 10) to r; carry = d / 10
while len(r) > 1 and last of r == '0': remove last
return reverse(r)
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do `i` and `j` start at the **last** index of each string? Yes.
- Does a used-up number add 0, without reading outside its string? Yes, the `if i >= 0` and `if j >= 0` checks.
- Does the loop also run when only the carry is left? Yes, `|| carry > 0`.
- Is each digit added at the **end** of `r`, never in front? Yes.
- Do we cut zeros only while `r` has **more than one** digit? Yes.
- Do we reverse **once**, after cutting? Yes.
- Are all answers collected in one output buffer and printed once? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each column with its sum `d`, the digit added to `r`, and the answer after the reverse.

[[visual:long-addition-dry-run]]

### What is the time complexity?

The loop runs once per column, and there are at most `max(len(a), len(b)) + 1` columns. Each column does a few small steps. Cutting the zeros and reversing each walk `r` once. So one pair costs `O(len(a) + len(b))`, and the time complexity over all pairs is `O(total length)`, at most `4·10^5` digits.

### What is the space complexity?

`O(max(len(a), len(b)))` for `r`, plus the output buffer with all the answers.

### Interesting observations

- This is the addition from primary school, written as code. The carry is the "1 on top of the next column" we used to write in small numbers.
- Walking from the right and building backwards is natural; reversing once at the end turns it around for free.
- The carry is always 0 or 1, and the sum is at most one digit longer. Small facts like these give cheap checks.
- Leading zeros in the input need no special care: they add 0 in their columns, and the cleaning step at the end removes whatever zeros reach the front of the sum.
- The same loop works for numbers of any length. The limit is only memory, not the type.

### Common mistakes

- Starting from the left, so carries go the wrong way.
- Stopping the loop when the digits run out, and losing the last carry.
- Reading past the start of the shorter string instead of using 0.
- Forgetting `- '0'`, so `'7'` is added as 55, its character code.
- Putting each digit in front with `r = digit + r`, which copies the whole string each time.
- Not removing leading zeros, or removing all of them and printing an empty line for zero.
- Parsing the strings into `long long` or `long`.

### Edge cases our tests check

`0 + 0`, `5 + 5`, a carry through every column (`99999 + 1`), leading zeros on both numbers, zero sums like `0 + 0000` and `100000` zeros plus `100000` zeros, a 1-digit and a 20-digit number in both orders, the largest `long long` added to itself, `10^4` short pairs, numbers of `10^5` digits, and long runs of 9s.

### Interview follow-ups

- "Subtract instead, when a ≥ b." The same walk from the right, with a borrow instead of a carry, and the same cleaning of leading zeros.
- "Multiply by one digit." Walk from the right, `d = digit * k + carry`, and now the carry can be up to 8.
- "Add a whole list of big numbers." Add them one at a time, or do every column for all numbers at once, with a bigger carry.

### Related problems

`digits-to-number` turns digit characters into a value one step at a time; `zigzag-merge` also walks two strings together and handles the one that is longer; `number-with-commas` also builds a number's text digit by digit.

**Reflection links a new idea to an old one: a big number is just a string of digits, and adding two of them is the column addition we learnt as children, done with two indices, a carry, and one reverse at the end.**
