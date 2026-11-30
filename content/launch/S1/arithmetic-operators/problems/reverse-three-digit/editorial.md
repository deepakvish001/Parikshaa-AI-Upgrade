## Problem

**A room number `n` has exactly 3 digits, from 100 to 999. Print the number with its digits in reverse order, as a normal number. So 358 gives 853, and 120 gives 21 (not 021).**

```text
Input:  358
Output: 853
```

This problem has 2 halves. First, take the number apart into digits with `/` and `%`. Second, put the digits back together in new places with `*` and `+`. The second half is what makes the zero at the front disappear by itself.

## Understand The Problem

**Input.** One whole number `n` with 3 digits. The starter has already read it.

- Smallest `n`? 100. Reversed digits 0, 0, 1 make the number 1.
- Largest `n`? 999. It reads the same both ways.
- Can `n` end in 0? **Yes**, like 120, 500 or 990. Then the reversed number starts with 0, and that 0 must not be printed.

**Output.** One number. It may have 1, 2 or 3 digits.

**Process.** Each digit moves to the opposite place. The ones digit becomes the hundreds digit. The hundreds digit becomes the ones digit. The tens digit stays in the middle.

Remember what a place means. In 358, the 3 is worth 300, the 5 is worth 50 and the 8 is worth 8. After the reverse, the 8 sits in the hundreds place, so it is worth 800. The 5 is still worth 50. The 3 is now worth only 3. So the new number is 800 + 50 + 3 = 853.

> **Note:** "As a number" is the key phrase. A number has no zeros at the front: 021 and 21 are the same number. If we build the answer with arithmetic, the zeros vanish without any extra work.

## Coming Up With The Solution

Let us reverse a few numbers by hand.

**Example 1:** `358` → `853`

Why this example? It is the first sample, with 3 different digits. ones = 358 % 10 = 8, tens = 358 / 10 % 10 = 5, hundreds = 358 / 100 = 3. Build 8 × 100 + 5 × 10 + 3 = 853.

**Example 2:** `120` → `21`

Why this example? It is the second sample, and it ends in 0. ones = 0, tens = 2, hundreds = 1. Build 0 × 100 + 2 × 10 + 1 = 21. The 0 in front adds nothing, so it simply is not there.

**Example 3:** `500` → `5`

Why this example? It ends in 2 zeros. The build gives 0 + 0 + 5 = 5, a 1-digit answer. A program that prints the digits side by side shows `005` here.

**Example 4:** `909` → `909`

Why this example? It reads the same both ways, with a 0 in the middle. The middle 0 must stay: 9 × 100 + 0 × 10 + 9 = 909. It shows we only lose zeros at the **front**.

**Observations.**

- The 3 digit formulas are the same as in `digit-sum-three-digit`. Only what we do with them changes.
- The place values are 100, 10 and 1. Reversing just swaps which digit gets 100 and which gets 1.
- The answer is at most 999, so `int` is more than enough.
- Reversing twice does not always give back `n`: 120 → 21 → 12. The zeros lost at the front do not come back.

### Brute force

Use text instead of arithmetic:

```text
text ← the input as a string, like "120"
backwards ← the characters of text in reverse order, "021"
PRINT backwards turned into a number, 21
```

Turning the text back into a number is what removes the front zeros. This needs strings and a loop, which come later, but it is an independent check on the arithmetic answer.

### Optimal

```text
READ n
ones     ← n % 10
tens     ← (n / 10) % 10
hundreds ← n / 100
rev      ← ones * 100 + tens * 10 + hundreds
PRINT rev
```

**Precedence check.** In `ones * 100 + tens * 10 + hundreds`, both `*` run before the `+`. So no brackets are needed. In `n / 10 % 10`, the 2 operators are on the same level and run left to right.

**A wrong turn.** "I will just print the 3 digits next to each other": `printf("%d%d%d", ones, tens, hundreds)`. For 358 this prints `853` and looks perfect. But for 120 it prints `021`, and the judge wants `21`. The second sample catches it. Printing digits builds **text**, and text keeps every zero.

**Another wrong turn.** `tens = n / 10` with no `% 10`. For 358 that is 35, not 5. Then the build is 800 + 350 + 3 = 1153, a 4-digit "reverse" of a 3-digit number. That alone should tell you something is off.

> **Note:** A quick sense check: the reverse of a 3-digit number can never be bigger than 999. If you ever see 1153, one of your digits is not a single digit.

## Writing The Solution

Check these before you submit:

- Each of `ones`, `tens`, `hundreds` is 0 to 9.
- `ones` is multiplied by 100 and `hundreds` by 1.
- I print `rev` as one number, not 3 digits side by side.
- `120` gives `21` and `500` gives `5`.
- In Python I used `//`; in JavaScript I used `Math.floor`.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `358`.

[[visual:room-reverse-dry-run]]

| Step | n | ones | tens | hundreds | rev |
|---|---|---|---|---|---|
| read | 358 | – | – | – | – |
| ones | 358 | 8 | – | – | – |
| tens | 358 | 8 | 5 | – | – |
| hundreds | 358 | 8 | 5 | 3 | – |
| build | 358 | 8 | 5 | 3 | 853 |

Then `853` is printed. Now do the second sample on paper: ones 0, tens 2, hundreds 1, rev 21. The table is the same shape. The 0 shows up in the ones column, but it adds 0 to `rev`.

**What is the time complexity?** O(1). 3 digit steps, one build, one print.

**What is the space complexity?** O(1): 5 small `int` boxes.

**Interesting observations.**

- `n` and its reverse always leave the same remainder when divided by 9, because they have the same digit sum. So `n - rev` is always a multiple of 9: 853 − 358 = 495 = 9 × 55.
- A number that reads the same both ways, like 909 or 121, is called a palindrome. For 3 digits it happens exactly when the ones digit equals the hundreds digit.
- The build step is the reverse of the take-apart step. Take-apart uses `/` and `%`; build uses `*` and `+`.

**Common mistakes.**

- Printing the digits side by side and getting `021`.
- Forgetting `% 10` on the tens digit.
- Mixing up the place values, like `hundreds * 100 + tens * 10 + ones`, which just gives back `n`.
- Python `/` turning digits into decimals.

> **Note:** Whenever the answer must be "a number", build it with arithmetic and print it once. Whenever the answer must keep every character, like a PIN code `021`, treat it as text. Read the output format to know which one you need.

**Related problems.** `digit-sum-three-digit` takes the same 3 digits and adds them. `swap-digits-two-digit` swaps the 2 digits of a 2-digit number, the smallest version of this idea.

**Interview follow-up.** How would you reverse a number with any number of digits? Start with `rev = 0`. Repeat: `rev = rev * 10 + n % 10`, then `n = n / 10`, until `n` is 0. Each step pushes the old digits one place left and adds the next digit at the end. For 358 the steps give 8, then 85, then 853.

**Take the number apart with `/` and `%`, build it back with `*` and `+`: the zeros at the front disappear on their own.**
