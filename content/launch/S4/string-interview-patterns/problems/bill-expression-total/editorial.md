## Problem

**Given `t` lines, each made of non-negative integers joined by `+`, `-` and `*` with any spaces, print the value of each line: every `*` is done first, then `+` and `-` from left to right.**

```
Input:
2
3*45 + 2*120 - 50
7-2*5

Output:
325
-3
```

The first bill has 3 parts joined by `+` and `-`: `3*45 = 135`, `2*120 = 240` and `50`. So the total is `135 + 240 - 50 = 325`. The second bill has no spaces at all; `2*5 = 10` is done first, and `7 - 10 = -3`.

## Understand The Problem

This is a small **parser**. The input is text, and the answer is a number hidden in that text. Before any code, let's name the pieces.

- A **number** is a run of digits, like `120`. It is never negative on its own, and there is no space inside it.
- An **operator** is `+`, `-` or `*`.
- A **term** is a run of numbers joined by `*`, like `2*120` or `7`. A term ends where a `+` or `-` comes, or where the line ends.
- **Spaces** can be anywhere between the pieces, any number of them, also none, and also at the start and end of the line. They carry no meaning.

With these names the rule of the statement becomes simple: **the value of the line is the sum of its terms, each term with the sign in front of it.** The first term has a `+` sign. Here is Sample 3, `10 - 2 * 3 * 4 + 6 * 0 + 1`, cut into terms:

| term | sign | value |
|---|---|---|
| `10` | + | 10 |
| `2 * 3 * 4` | - | 24 |
| `6 * 0` | + | 0 |
| `1` | + | 1 |

The total is `10 - 24 + 0 + 1 = -13`.

**Why is a term the right unit?** Because `*` binds tighter than `+` and `-`. In `10 - 2 * 3`, the `2` belongs to the product `2 * 3` first, and only then is that product subtracted. So the `-` sign applies to the whole term `2 * 3 = 6`, not just to the `2`. Once each term is multiplied out, only `+` and `-` are left, and those are done from left to right, which is the same as adding the terms with their signs.

> **Note:** Think of a term as an item line on the bill: "2 packets at 120" is 1 term. The `+` and `-` between item lines decide whether the line adds to the bill or comes off it. This picture explains why `*` goes first without any rule to memorise.

The shape of the solution, before we know it:

```
read t -> for each of the t lines: read the whole line -> walk it once, left to right -> print 1 number
```

### Questions about the input

- How are the lines given? **1 bill per line, and a line can contain spaces.** So we must read whole lines: `getline` in C++, `readLine` in Java, splitting the input on `\n` in Python and JavaScript. Reading words with `cin >> s` would stop at the first space.
- Which characters can appear? **Digits, `+`, `-`, `*` and spaces only.** No brackets, no letters, no decimal points.
- Can a line start with `-`? **No.** A line starts with a number (after any spaces), and numbers and operators alternate.
- How big is a number? **0 to `10^9`,** with no leading zeros.
- How long is a line? **Up to `6 · 10^5` characters,** and all lines together have at most that many.

### Questions about the output

- How many lines? **`t`, 1 total per bill line.**
- Can a total be negative? **Yes,** like `7-2*5 = -3`. It can also be 0.
- How big can a total get? A term can be as large as `10^18`, like `10^9 * 10^9`. All terms of a line, without signs, add up to at most `4 · 10^18`, so every running sum stays between `-4 · 10^18` and `4 · 10^18`. A 64-bit integer holds up to about `9.2 · 10^18`, so **64 bits are enough, and 32 bits are not:** `long long` in C++, `long` in Java. JavaScript needs `BigInt`, because its plain numbers are exact only up to `2^53`, about `9 · 10^15`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few bills by hand.

**Example 1:** Sample 1, `3*45 + 2*120 - 50` → `325`, and `7-2*5` → `-3`.

**Why this example?** The first bill is the usual shape: products added and a discount subtracted, with spaces around `+` and `-` only. The second bill has no spaces and a negative total, and its `-` sign belongs to a whole product, `2*5`.

**Example 2:** Sample 2, `1000000000*1000000000` → `1000000000000000000`, and `  4 + 5 *0* 1000000000 - 0  ` → `4`.

**Why this example?** The first line is a single term of `10^18`, too big for a 32-bit `int`. The second line starts and ends with spaces, has uneven spaces inside, and has a term with a 0 in it, which makes the whole term 0 no matter what else it multiplies.

**Example 3:** Sample 3, `10 - 2 * 3 * 4 + 6 * 0 + 1` → `-13`.

**Why this example?** It has a term with 2 multiplications, and it is built so that working strictly from left to right, like a basic calculator, gives a different number: `((10 - 2) * 3 * 4 + 6) * 0 + 1 = 1`.

**Example 4:** `1-2-3-4` → `-8`.

**Why this example?** It checks that `-` is done from left to right: `((1 - 2) - 3) - 4 = -8`. Someone who reads `1 - (2 - 3 - 4)` gets a different answer. With terms and signs it is just `1 - 2 - 3 - 4`, with no doubt.

Let's start from index 0 of `3*45 + 2*120 - 50` and walk it by hand, keeping 2 numbers: the **total** of the terms already finished, and the **term** being built.

- `3`: the first number. The term is `3`. The total is `0`.
- `*`, then `45`: the term is still being built; it becomes `3 * 45 = 135`.
- spaces: skipped.
- `+`, then `2`: a `+` means the term `135` is finished. Add it to the total: `0 + 135 = 135`. A new term starts at `2`.
- `*`, then `120`: the term becomes `2 * 120 = 240`.
- `-`, then `50`: the term `240` is finished; the total becomes `135 + 240 = 375`. The new term starts at `-50`, because its sign is `-`.
- end of line: the last term is finished too. The answer is `375 + (-50) = 325`.

Observations:

- **2 numbers are enough.** The total of finished terms and the current term with its sign. We never need to look back.
- **The sign belongs to the term, and we store it inside the term.** Starting the term at `-50` instead of `50` means that later `*`s keep the sign right: in `7-2*5`, the term starts at `-2` and becomes `-2 * 5 = -10`.
- **A term is finished by the next `+` or `-`, or by the end of the line.** Forgetting the end of the line is a classic bug: the last term never reaches the total.
- **Spaces do nothing.** Skip them wherever they are.

**A wrong turn first.** The quickest code reads a number, then an operator, then a number, and applies each operator as soon as it sees it, like a pocket calculator. On `3*45 + 2*120 - 50` that computes `3 * 45 = 135`, then `135 + 2 = 137`, then `137 * 120 = 16440`, then `16440 - 50 = 16390`. **But this gives the wrong answer!** The answer is 325. The `*` in `2*120` has to happen before the `+` joins it to 135. **Lesson: an operator with higher priority can make you wait. Keep the unfinished term separate from the finished total, and fold the term in only when a lower-priority operator (or the end) arrives.**

**A second wrong turn.** Someone gets the logic right but reads each bill with `cin >> s` in C++, or with `in.next()` in Java, because that is how they always read input. On `3*45 + 2*120 - 50` the first read gives only `3*45`, the next read (meant for the next bill) gives `+`, and so on. **But this gives the wrong answer!** The first total printed is 135, and every later line is shifted. **Lesson: when a line can contain spaces, read the whole line. Token reading treats every space as the end of an item.** The same trap hides in Python's `input().split()` if you split the line and then rebuild it carelessly; here we read the line as it is and skip spaces while we walk.

### Brute force

A natural first version follows the school rule literally: do all the multiplications first, then the additions and subtractions.

```
cut the line into nums = [n0, n1, ...] and ops = [o1, o2, ...]
while some op is '*':
    p = position of the first '*'
    nums[p] = nums[p] * nums[p + 1]
    erase nums[p + 1] and ops[p]
total = nums[0]
for each remaining op and its number: add or subtract
```

It is clearly correct: each step replaces `a * b` by its value, which does not change the value of the line, and once no `*` is left, only `+` and `-` remain, done from left to right.

How slow is it? Erasing from the middle of a `vector` (or an `ArrayList`, or a Python list) moves every element after it 1 place left. If a line has `m` numbers and most operators are `*`, each erase moves up to `m` elements, and there are about `m` erases: about `m² / 2` moves. Our longest line is `1*1*1*...*1` with `m = 3 · 10^5` numbers, so about `4.5 · 10^10` moves. The C++ version runs for more than 10 seconds on it, against a 1 second limit. Rebuilding the string after each multiplication is just as slow, for the same reason. For short lines it is a fine checker.

Where is the waste? After the first `*` is done, its result is the only thing that matters for the next `*` in the same term. Erasing and shifting everything after it is work that the final answer never needed. We can do the multiplication **in a variable**, at the moment we read the number, and never touch the rest of the line.

### Optimal

Walk the line once, left to right, with 3 variables:

- `total`: the sum of the terms already finished, with their signs.
- `term`: the term being built, with its sign.
- `op`: the last operator seen, the one just before the next number.

Start with `total = 0`, `term = 0` and `op = '+'`. Starting with `op = '+'` and `term = 0` is like pretending the line begins with `0 +`, which does not change its value, and it means the first number needs no special case.

For each character:

- a **space**: skip it.
- an **operator**: remember it in `op`.
- a **digit**: read the whole number `x` (keep reading digits, `x = x * 10 + digit`). Then:
  - if `op` is `*`: `term = term * x`. The term grows.
  - if `op` is `+`: `total += term`, then `term = x`. The old term is finished, a new one starts.
  - if `op` is `-`: `total += term`, then `term = -x`.

At the end of the line, the last term is finished too: the answer is `total + term`.

Let's walk Sample 3, `10 - 2 * 3 * 4 + 6 * 0 + 1`:

| read | op before it | action | term | total |
|---|---|---|---|---|
| 10 | + (start) | new term | 10 | 0 |
| 2 | - | close 10, new term -2 | -2 | 10 |
| 3 | * | multiply | -6 | 10 |
| 4 | * | multiply | -24 | 10 |
| 6 | + | close -24, new term 6 | 6 | -14 |
| 0 | * | multiply | 0 | -14 |
| 1 | + | close 0, new term 1 | 1 | -14 |

At the end: `total + term = -14 + 1 = -13`. That matches.

Now the line with odd spaces, `  4 + 5 *0* 1000000000 - 0  ` from Sample 2. The 2 spaces at the start are skipped. `4` starts the first term. The space, the `+` and the next space: the space is skipped, `+` is stored in `op`, the space is skipped. `5` closes the term 4 (total 4) and starts the term 5. The space is skipped, `*` is stored, `0` arrives right after it without a space and makes the term `5 * 0 = 0`. The next `*` is glued to the `0` on the left; it is stored, the space is skipped, and `1000000000` makes the term `0 * 10^9 = 0`. Then `-` and `0` close the term 0 (total still 4) and start the term `-0 = 0`. The 2 spaces at the end are skipped, and the answer is `4 + 0 = 4`. Not 1 line of the code had to know where the spaces were: the walk looks at 1 character at a time, and a space simply does nothing.

**Why not just call `eval`?** Python and JavaScript can evaluate a string like `3*45 + 2*120 - 50` with a built-in `eval`. In a contest it looks tempting, but it has 3 problems here. First, a line of `3 · 10^5` numbers is parsed into a deeply nested tree, and Python's compiler stops with a recursion error long before that size. Second, JavaScript's `eval` uses plain numbers, so `10^9 * 10^9` loses its last digits. Third, in real software `eval` on text typed by someone else runs whatever that text says, which is a security hole. And in an interview, the point of the question is the parsing itself. The walk with a running term is short, fast and safe.

**C++.**

```cpp
long long evaluate(const string& s) {
    long long total = 0, term = 0;
    char op = '+';
    size_t i = 0, n = s.size();
    while (i < n) {
        char c = s[i];
        if (c == ' ') {
            i++;
        } else if (c >= '0' && c <= '9') {
            long long x = 0;
            while (i < n && s[i] >= '0' && s[i] <= '9') {
                x = x * 10 + (s[i] - '0');
                i++;
            }
            if (op == '*') {
                term = term * x;
            } else {
                total += term;
                term = (op == '+') ? x : -x;
            }
        } else {
            op = c;
            i++;
        }
    }
    return total + term;
}
```

The lines are read with `getline(cin, line)`. The first line, `t`, is also read with `getline` and turned into a number with `stoi`: mixing `cin >> t` with `getline` leaves the newline after `t` in the stream, and the first `getline` would then return an empty line. Every variable that can hold a term is `long long`. We parse the digits ourselves instead of calling `stoll` on a piece of the line, which avoids making a substring for every number, and the numbers are at most `10^9`, so `x` never overflows.

**Java.**

```java
static long evaluate(String s) {
    long total = 0, term = 0;
    char op = '+';
    int i = 0, n = s.length();
    while (i < n) {
        char c = s.charAt(i);
        if (c == ' ') {
            i++;
        } else if (c >= '0' && c <= '9') {
            long x = 0;
            while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') {
                x = x * 10 + (s.charAt(i) - '0');
                i++;
            }
            if (op == '*') {
                term = term * x;
            } else {
                total += term;
                term = (op == '+') ? x : -x;
            }
        } else {
            op = c;
            i++;
        }
    }
    return total + term;
}
```

Java reads each bill with `BufferedReader.readLine()`, which returns the whole line with its spaces. `String` is immutable, but we only read it with `charAt`, so nothing is copied. In Java an `int` overflow does not crash: `1000000000 * 1000000000` in `int` quietly gives `-1486618624`. That is why `term`, `total` and `x` are `long` from the start.

**Why is it correct?** At any moment, `total` is the sum of the finished terms with their signs, and `term` is the product of the numbers read so far in the current term, with the term's sign. A `*` keeps us inside the term, so we multiply. A `+` or `-` ends the term, so we add it to `total` and start the next term with its own sign. Multiplying a signed term keeps the sign right, because `(-a) * b = -(a * b)`. At the end, `total + term` is the sum of all terms with their signs, which is the value of the line.

**What about overflow inside a term?** The statement promises that the product of the nonzero numbers of a term is at most `10^18`. Every partial product of a term is either 0 (once a 0 was multiplied in) or a product of some of those nonzero numbers, all at least 1, so it is at most `10^18` too. The total is a sum of terms whose sizes add up to at most `4 · 10^18`, so every partial total stays inside the 64-bit range as well.

**Complexity boxes.** The brute force is O(m²) per line in the worst case. Do we need a stack, as in the general way of evaluating expressions with brackets? No: with only 2 levels of priority and no brackets, the stack never holds more than 1 finished value and 1 unfinished term, so 2 variables replace it. Each character is looked at a constant number of times, so the walk is O(length of the line), and we cannot do better than reading the line.

## Writing The Solution

If the running term is clear, the code is short. Sanity checks first:

- Is every bill read as a **whole line**, spaces included?
- Is the first line, `t`, read in a way that does not leave an empty line behind?
- Does `op` start as `+` and `term` as `0`, so the first number needs no special case?
- Does a `-` start the new term at `-x`, so later `*`s keep the sign?
- Is the last term added at the end, `total + term`?
- Are `term`, `total` and `x` 64-bit (`BigInt` in JavaScript)?
- Is a possible `\r` at the end of a line ignored? Our walk skips it in C, and C++ and Python strip it.

**About reading.** All lines together are at most `6 · 10^5` characters, so reading line by line is fast in every language. In C, `fgets` with a buffer a little longer than `6 · 10^5` reads 1 line at a time. In Python, `sys.stdin.read().split("\n")` gives all lines at once; we must split on `"\n"` only, not on all whitespace, or the spaces inside a line would break it apart.

**About the walk in Python.** A Python loop over `6 · 10^5` characters takes a fraction of a second, well under the limit. Python integers never overflow, so the 64-bit question does not arise there; the same code with 32-bit ints in C++ or Java would fail on Sample 2.

**Test it against the brute force.** The brute force here is short in Python: remove the spaces, cut the line at every `+` and `-` (keeping the signs), multiply each piece out, and add. A random test with a few numbers per line, 1 or 2 digits each, and random spaces finds a forgotten last term, a lost sign, or a calculator-style mistake within a few tries. It will not find overflow, because small numbers give small totals; that needs tests with `10^9 * 10^9` on purpose, which is why the hidden tests have them.

[[code-tabs]]

The C++, Java, Python and C versions are the same walk with the same 3 variables. The JavaScript version converts each number to `BigInt` and keeps `term` and `total` as `BigInt`, because a term of `10^18` is beyond the range where plain JavaScript numbers are exact; for numbers of up to 15 digits it first parses with `Number`, which is exact there and a little faster.

## Testing / Reflection

Let's run the code on Sample 1. We watch the running term grow with each `*`, and the total take in each finished term at every `+` or `-`.

[[visual:bill-expression-dry-run]]

For the first bill the term goes `3`, `135`, then the total takes 135 and the term starts again at `2`, becomes `240`, and is closed when `-50` starts; the answer is `375 - 50 = 325`. For the second bill the term `-2` becomes `-10`, and the answer is `7 - 10 = -3`.

**Time complexity:** O(L) for a line of L characters, so O(total length of the input), at most `6 · 10^5` simple steps. The brute force needs up to `4.5 · 10^10` moves on the longest line.

**Space complexity:** O(1) beyond the line itself: 3 variables and the number being read.

Interesting observations:

- **Priority means waiting.** A lower-priority operator cannot be applied until everything of higher priority after it is done. Keeping the unfinished term in its own variable is the simplest way to wait.
- **2 levels of priority need 2 variables.** A third level, like `^` for powers, would need a third running value. Brackets would need a stack, because they can nest without limit.
- **Signs travel with terms.** Storing `-x` as the start of the term means `*` never needs to know about signs.
- **Parsing numbers by hand is cheap and safe.** `x = x * 10 + digit` reads any length; the bound on the numbers decides the type.
- **Spaces are noise, but only if you read the whole line.** The way you read the input decides whether spaces are harmless or break everything.

How we tested it:

- The brute force, cutting at `+` and `-` and multiplying each piece, checked every small test.
- Lines like `a + b * c` and `a - b * c` catch left-to-right evaluation.
- Terms of `10^9 * 10^9`, and totals of exactly `4 · 10^18` and `-4 · 10^18`, catch 32-bit `int`.
- Lines with spaces in every place, and lines with no spaces at all, catch word-by-word reading.
- `1-2-3-4` and long runs of `-` check the left-to-right order of subtraction and negative totals.
- A line of `3 · 10^5` numbers joined by `*` catches the erase-and-shift brute force: it runs more than 10 times over the limit.
- 10^4 short lines check that reading many lines is fast and that `t` is read cleanly.

Common mistakes:

- Applying operators from left to right without the `*` rule.
- Forgetting to add the last term at the end of the line.
- Keeping the sign aside and losing it when the term is multiplied.
- 32-bit `int` for the term or the total.
- Reading a bill with `cin >> s` or `next()`, which stops at a space.
- `cin >> t` followed by `getline`, which returns an empty first line.

Related problems in this chapter: `meter-reading-parser` (reading digits by hand with a limit to watch), `ledger-line-number-sum` (finding the numbers inside a line of text) and `app-version-compare` (walking a string in parts and comparing them).

Interview follow-ups:

- **What if `/` (whole-number division) is allowed?** It has the same priority as `*`, so it also works on the term: `term = term / x`. Decide with the interviewer how negative numbers round; C++ and Java round toward 0.
- **What if brackets are allowed?** Use a stack: on `(`, push the current `total`, `term` and `op` and start fresh; on `)`, finish the inner value and use it as the number `x` of the outer level.
- **What if a number can have a minus sign in front, like `5 * -3`?** Then a `-` right after an operator, or at the start, is a sign, not an operator. Track whether the last thing read was a number.
- **What if the result must be given modulo `10^9 + 7`?** Take the modulus after every multiplication and addition, and add the modulus after a subtraction so the value stays non-negative.
- **What if the line is a stream too long to keep in memory?** The walk never looks back, so it can read 1 character at a time and use O(1) memory.

**Revision card:** walk once; `total` = finished terms, `term` = current term with its sign; after `*`: `term *= x`; after `+`/`-`: `total += term`, `term = ±x`; answer `total + term`; read whole lines; skip spaces; 64-bit (or `BigInt`).

**When some operators must wait for others, keep the unfinished part in its own variable and fold it in only when something weaker, or the end, arrives.**
