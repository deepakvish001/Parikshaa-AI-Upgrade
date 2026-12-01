## Problem

**Given 1 line of text where words and amounts are mixed, find the tokens that are integers (an optional `+` or `-`, then digits, nothing else), and print how many there are and their sum.**

```
Input:
Sold 12 bags, -3 discount, got +450 and 7kg rice -0

Output:
4 459
```

The line has 11 tokens. Four of them are integers: `12`, `-3`, `+450` and `-0`. Their sum is `12 - 3 + 450 + 0 = 459`. The token `7kg` starts with a digit, but it has letters after it, so it is a word. `bags,` and `discount,` are words too.

## Understand The Problem

Let's not jump to code. This problem looks like "split and add", and that is exactly why it is easy to get wrong. Let's first pin down every word of the rule.

The line is made of **tokens**. A token is a **run of characters with no space in it**. Spaces only separate tokens; there can be 1 space or many, and the line can start or end with spaces. So `   5   6  ` has 2 tokens, `5` and `6`.

A token is an **integer** when it is exactly:

1. **an optional sign**, 1 character, `+` or `-`,
2. then **1 or more digits** `0` to `9`,
3. and **nothing else**.

Let's test the rule on many tokens, because the whole problem is in this rule:

| token | integer? | why |
|---|---|---|
| `250` | yes | digits only |
| `+40` | yes | 1 sign, then digits |
| `-0` | yes | the value 0 |
| `007` | yes | leading zeros are fine, the value is 7 |
| `7kg` | no | letters after the digits |
| `3.5` | no | a dot is not a digit |
| `1,000` | no | a comma is not a digit |
| `1_000` | no | an underscore is not a digit |
| `+-4` | no | 2 signs |
| `-` | no | a sign but no digit |
| `4-` | no | the sign is at the end |

**The important part: a token is an integer only if every single character fits the rule.** Starting with a digit is not enough, and "my language can turn it into a number" is not enough either. We will see in a moment that several library functions say yes to tokens the rule says no to.

The output is **2 numbers**: how many integer tokens there are, then their sum. If no token is an integer, the answer is `0 0`.

The shape of the solution, before we know it:

```
read the line -> split at spaces -> for each token: is it [sign] digits? -> if yes: count it, add its value -> print count and sum
```

> **Note:** When a problem defines a format, write a small table of tokens and the answer for each one, as above, before writing code. Every row of that table is a test you can run later, and the tricky rows show you which library shortcuts are dangerous.

### Questions about the input

- How long is the line? **From 1 to 2 · 10^5 characters.**
- Which characters can appear? **Spaces and printable ASCII, codes 33 to 126.** That is letters, digits and punctuation, no tabs and no other line breaks.
- Can the line start or end with spaces? **Yes.** Can there be several spaces in a row? **Yes.** Splitting must skip empty pieces.
- Can the line be all spaces? **No.** At least 1 character is not a space, so there is at least 1 token.
- How many digits can an integer token have? **At most 12 after the sign.** So 1 amount is below 10^12 in size. That already does not fit in a 32-bit `int`, whose largest value is 2147483647.
- How big can the sum get? A token of 12 digits plus a space is 13 characters, so there are at most about 15400 such amounts. **The sum can reach about 1.5 · 10^16 in size.** That needs a 64-bit type: `long long` in C++, `long` in Java.

### Questions about the output

- What if there is no integer? **Print `0 0`.**
- Can the sum be negative? **Yes,** amounts can be negative.
- Does `-0` count? **Yes.** It is 1 integer with the value 0, so it adds 1 to the count and 0 to the sum.

Short questions, but each one changes the code: how we split, how we check, and which type holds the sum.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `Sold 12 bags, -3 discount, got +450 and 7kg rice -0` → `4 459`.

**Why this example?** It mixes plain words, words with punctuation, a negative amount, an amount with `+`, the tricky `-0`, and `7kg`, a word that starts with a digit. It has 11 tokens, few enough to do in your head.

**Example 2:** `Rent 3000000000 deposit 0050 +-20 1,000 - +` → `2 3000000050`.

**Why this example?** It holds an amount that does not fit in a 32-bit `int`, an amount with leading zeros, and 4 tokens that look like numbers but are not: 2 signs, a comma, and lone signs. A program that is careless about any one of these prints something else.

**Example 3:** `Holiday today, shop closed` → `0 0`.

**Why this example?** There is no integer at all. It checks that the program still prints 2 numbers, `0 0`, and does not print nothing or crash.

Let's start from index 0 on Example 1 and check each token by hand:

- Token 1, `Sold`: the first character `S` is not a sign and not a digit. Word.
- Token 2, `12`: no sign; `1` and `2` are digits. Integer. Count 1, sum 12.
- Token 3, `bags,`: word.
- Token 4, `-3`: 1 sign, then the digit `3`. Integer. Count 2, sum `12 + (-3) = 9`.
- Token 5, `discount,`: word.
- Token 6, `got`: word.
- Token 7, `+450`: 1 sign, then `4`, `5`, `0`. Integer. Count 3, sum `9 + 450 = 459`.
- Token 8, `and`: word.
- Token 9, `7kg`: `7` is a digit, but `k` is not. Word.
- Token 10, `rice`: word.
- Token 11, `-0`: 1 sign, then the digit `0`. Integer, value 0. Count 4, sum 459.

We print `4 459`. That walk is the whole algorithm: split, check, add.

Observations:

- **Each token is decided alone.** Whether `7kg` is a number does not depend on its neighbours. So 1 pass over the tokens is enough.
- **The check must look at every character of the token.** A token can go wrong at its last character (`50/-`), so peeking at the first character is not enough.
- **The value and the check are 2 different jobs.** First decide "is it an integer?", then compute its value. Mixing them is where the bugs hide.
- **The sum needs 64 bits.** Even 1 amount can pass 2^31 − 1.

### Brute force

The most direct idea: describe the rule as a pattern and let a **regular expression** test each token. The pattern "optional sign, then 1 or more digits, and the whole token" is `[+-]?[0-9]+`, matched against the **whole** token (in Python `re.fullmatch`, not `re.match`, which would accept `7kg` because its start matches).

```
count = 0, sum = 0
for each token t of the line:
    if t fully matches [+-]?[0-9]+:
        count = count + 1
        sum = sum + value(t)
print count, sum
```

This is clearly correct, because the pattern is the rule word for word. It is our `brute.py`.

Is it too slow? No. A regular expression like this one looks at each character a constant number of times, so the whole line costs about `2 · 10^5` steps, which is nothing. So here the "brute force" is not slow. Its problem is different: **it hides the rule inside a tool.** In an interview you are often asked to write the check yourself, and in C++ or Java a regular expression is clumsy and, in C++, slow to build. More importantly, the same habit, "let a library decide", is what produces the wrong answers below. So let's write the check by hand and understand every case.

> **Note:** "Brute force" does not always mean "slow". Sometimes the simple idea is fast but leans on a tool you cannot explain. Rewriting it by hand is how you find out what the tool really accepts.

### Optimal

The check by hand follows the 3 parts of the rule:

```
is_integer(t):
    start = 1 if t[0] is '+' or '-', else 0
    if start == length of t: return false      // only a sign, no digit
    for each character c of t from index start:
        if c < '0' or c > '9': return false
    return true
```

Then, only for tokens that pass, turn the text into a number in 64 bits and add it.

Why is this correct? The first line accepts at most 1 sign, and only at index 0. The second line refuses a token that is only a sign. The loop refuses any character after the sign that is not a digit, and that includes a second sign, a dot, a comma and an underscore. A token that survives is exactly "optional sign, then 1 or more digits": the rule.

Now the tempting wrong turns. Each one comes from trusting a converter instead of checking.

**Wrong turn 1, C++: "if `stoll` does not throw, it is a number".** `stoll("abc")` throws, so it seems to work. **But this gives the wrong answer!** `stoll("7kg")` returns 7 without any error: it reads as many digits as it can from the front and silently ignores the rest. So `7kg` is counted as 7 and `50/-` as 50. On Example 1 this prints `5 466`. The lesson: `stoll`, `stoi` and `atoi` are converters, not validators. If you must use them, check afterwards that they used the whole token (the `pos` argument), but a hand check is simpler.

**Wrong turn 2, Python: "if `int()` accepts it, it is a number".** Python's `int()` is stricter than `stoll`: `int("7kg")` raises an error. But `int("1_000")` returns 1000, because Python allows underscores between digits, as in source code. So `1_000` is counted as an integer, but the rule says it is a word. This one passes all 3 samples, which is what makes it dangerous; only a test with an underscore catches it.

**Wrong turn 3, Java: `Integer.parseInt` inside try/catch.** It rejects `7kg` and `1_000`, so it looks right. But it also rejects `3000000000`, because that does not fit in an `int`, and then the amount is skipped as if it were a word. Example 2 catches it: it prints `1 50`. The lesson from the chapter: `Integer.parseInt` throws on overflow, so "it threw" does not mean "it is not a number".

**Wrong turn 4: stripping signs with `lstrip("+-")`.** It removes **all** leading signs, so `+-20` and `--5` become `20` and `5`, and they pass the digit test. The rule allows **1** sign. Look at exactly 1 character.

> **Note:** A converter answers "what number does this text start with?" A validator answers "is this text exactly a number?" Different questions. When the format matters, validate first by hand, then convert.

Once a token passes the check, converting it is safe in any language. In C++ we can build the value ourselves, `v = v * 10 + digit`, which is safe because 12 digits are far below the 64-bit limit. In Java, `Long.parseLong` is safe after the check (it accepts a leading `+`).

**C++: read the line, split, check by hand, add in `long long`.**

```cpp
bool isInteger(const string& tok) {
    size_t start = (tok[0] == '+' || tok[0] == '-') ? 1 : 0;
    if (start == tok.size()) return false;
    for (size_t i = start; i < tok.size(); i++)
        if (tok[i] < '0' || tok[i] > '9') return false;
    return true;
}

string line;
getline(cin, line);
stringstream ss(line);
string tok;
long long count = 0, total = 0;
while (ss >> tok) {
    if (isInteger(tok)) {
        count++;
        total += valueOf(tok);
    }
}
cout << count << " " << total << "\n";
```

`ss >> tok` skips any run of spaces, so leading, trailing and repeated spaces cause no empty tokens. `valueOf` skips the sign, builds the number digit by digit in `long long`, and negates it if the sign was `-`.

**Java: the same with `long`.**

```java
static boolean isInteger(String tok) {
    int start = (tok.charAt(0) == '+' || tok.charAt(0) == '-') ? 1 : 0;
    if (start == tok.length()) return false;
    for (int i = start; i < tok.length(); i++) {
        char ch = tok.charAt(i);
        if (ch < '0' || ch > '9') return false;
    }
    return true;
}

String line = br.readLine();
StringTokenizer st = new StringTokenizer(line, " ");
long count = 0, total = 0;
while (st.hasMoreTokens()) {
    String tok = st.nextToken();
    if (isInteger(tok)) {
        count++;
        total += Long.parseLong(tok);
    }
}
System.out.println(count + " " + total);
```

`StringTokenizer` with the delimiter `" "` also skips runs of spaces. If you split with `line.split(" ")` instead, you get empty strings for repeated spaces, and `tok.charAt(0)` on an empty string throws. Then you must skip empty pieces yourself, or split with `line.trim().split(" +")`.

## Writing The Solution

If the table of tokens and the check are clear, this part is short. Sanity checks first:

- Do we read the whole line, and does splitting skip empty pieces from repeated spaces?
- Do we accept at most 1 sign, and only at index 0?
- Do we refuse a token that is only a sign?
- Do we look at every character after the sign, up to the last one?
- Do we convert only after the check, and in a 64-bit type?
- Do we print `0 0` when nothing matches?

[[code-tabs]]

All 5 programs split the line, check each token by hand and add the integers in 64 bits. Python checks with a small loop and then uses `int()`, which is safe after the check. C reads the line with `fgets` and walks it character by character, finding each token and checking it in the same loop. JavaScript uses a regular expression with `^` and `$` anchors and a `BigInt` sum, because a sum near 10^16 is past 2^53, where ordinary JavaScript numbers lose exactness.

## Testing / Reflection

Let's run the code on Example 1 and watch each token being judged.

[[visual:ledger-line-dry-run]]

The 11 tokens are judged one by one. Only `12`, `-3`, `+450` and `-0` pass, and the sum grows 12, 9, 459, 459. The program prints `4 459`.

**Time complexity:** O(L), where L is the length of the line. Splitting looks at each character once, and the check looks at each character of a token once more. For `L = 2 · 10^5` that is under 10^6 simple steps.

**Space complexity:** O(L) for the line and its tokens. A program that walks the line character by character, like our C version, needs only O(1) extra space.

Interesting observations:

- **Validate, then convert.** A converter tells you what number a text starts with; only a check tells you whether the text is a number.
- **Every library says yes to something different.** `stoll` accepts `7kg`, Python's `int()` accepts `1_000`, `Integer.parseInt` refuses `3000000000`. None of them is the rule of this problem.
- **The last character matters as much as the first.** `50/-` fails only at its end.
- **The amount and the sum need 64 bits** even though each token is short text.
- **Splitting needs care with spaces.** Runs of spaces must not create empty tokens.

How we tested it:

- The brute force, a full-match regular expression, checked every small test.
- Tokens like `7kg`, `50/-` and `12a` catch a converter that reads only the front.
- Tokens with underscores, like `1_000` and `2_5`, catch Python's `int()` in try/except.
- Amounts like `3000000000` and sums like 2147483648 catch an `int` and `Integer.parseInt`.
- Tokens like `+-20`, `--5` and `++3` catch stripping all signs.
- Lines with lone signs, leading zeros, `-0`, `+0`, runs of spaces and no integer at all.
- Lines of 2 · 10^5 characters with up to 12-digit amounts check speed and 64-bit sums.

Common mistakes:

- Trusting `stoll`, `stoi` or `atoi` to reject words.
- Trusting Python's `int()` to reject words.
- Skipping amounts that are too big for an `int`.
- Accepting 2 signs, or a sign with no digit.
- Keeping the sum in a 32-bit `int`.
- Splitting with `split(" ")` and crashing on an empty token.

Related problems in this chapter: `ration-card-number-check` (a stricter rule: no leading zeros, no `-0`, and the value must fit in 32 bits), `meter-reading-parser` (parse a number from the front of a line and clamp it on overflow), and `bill-expression-total` (numbers and operators together in 1 expression).

Interview follow-ups:

- **What if amounts can have any number of digits?** Then the sum may not fit in 64 bits. Use a big-integer type, or add the numbers as digit strings by hand.
- **What if decimals like `3.50` should count too?** Extend the rule: digits, then optionally 1 dot and digits after it. Add in paise (multiply by 100) to keep integers and avoid floating point errors.
- **What if `1,000` should be read as 1000?** Then the rule must say where commas may stand (every 3 digits from the right, or the Indian style `1,00,000`), and the check must test that.
- **What if the text comes as a stream that does not fit in memory?** Walk it character by character, as the C version does, keeping only the current token's state: O(1) memory.
- **What if a word like `Rs.50` should give 50?** That is a different rule (find digits inside words), and it needs its own clear definition before any code.

**Revision card:** split at spaces; a token is an integer if it has at most 1 sign at index 0, at least 1 character after it, and only digits after it; check by hand, then convert; 64-bit sum; `0 0` when nothing matches; O(L).

**A parser is only as good as its definition: write the rule as a table of tokens, check every character by hand, and only then let a converter turn text into a number.**
