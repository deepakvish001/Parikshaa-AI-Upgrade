## Problem

**Each version is whole numbers (parts) joined by dots, like `1.10.3`. For each pair of versions, print `FIRST` if the first is newer, `SECOND` if the second is newer, or `SAME`. Compare part by part as numbers; a missing part counts as 0. Write the function `compareVersions(a, b)`.**

```text
Input           Output
3               FIRST
1.10.3 1.9      SAME
2.0 2           SAME
1.01 1.1
```

In the first pair the first parts are equal (`1` and `1`), and the second parts are `10` and `9`. `10` is bigger, so `1.10.3` is newer. In the second pair, `2` has no second part, so it counts as `0`, and `2.0` equals `2`. In the third pair, `01` is just the number `1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. This problem is a good example: almost every wrong answer comes from a rule that was not asked about. What if one version is shorter? What about leading zeros? Ask, and write the answers down.

Let's break the statement into its **key parts**:

- We get `t` **pairs** of versions. Each version is a **string** of digits and dots.
- A version is made of **parts**: the pieces between the dots. `1.10.3` has three parts: `1`, `10` and `3`.
- Each part is a **number**, not a piece of text. `10` is bigger than `9`, even though the character `'1'` comes before `'9'`.
- We compare **from the left**, part by part, and the **first** part that differs decides.
- If one version runs out of parts, its **missing parts are `0`**.
- The function returns a **number**: `1`, `-1` or `0`. The main program turns it into `FIRST`, `SECOND` or `SAME`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int compareVersions(const string& a, const string& b) {
    // read the parts of a and b from the left, as numbers;
    // return 1 if a is newer, -1 if b is newer, 0 if they are the same
}
```

We don't know the body yet. But we know what goes in (two strings), what comes out (a small number with a sign), and that the work is "read a part, compare, move on".

### Questions about the versions

- Can a version be empty? **No**. It has at least one part.
- Can it start or end with a dot, or have two dots in a row? **No**. Every part has at least one digit.
- How long can a version be? **At most 60 characters.**
- Can the two versions have a different number of parts? **Yes.** `3.4.5` against `3.4.5.1` is a normal pair.

### Questions about the parts

- How many digits can a part have? **1 to 9.** So the biggest part is `999999999`.
- Does that fit in an `int`? **Yes**: an `int` goes up to about `2.1 · 10^9`. We still use `long long` (C++) and `long` (Java) for the habit.
- Can a part have leading zeros? **Yes.** `007` is the number `7`.
- Can a part be zero? **Yes.** `0.0.0` is a fine version.

> **Note:** The two questions "what if one is shorter?" and "can parts have leading zeros?" each change the code. A small question, asked early, saves a wrong answer later.

### Questions about the output

- One word per pair: `FIRST`, `SECOND` or `SAME`, in capitals.
- Is there always exactly one answer? **Yes.** Two versions are either equal or one is newer.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1.2 1.3        ->  SECOND
```

**Why this example?** The simplest case: same number of parts, one-digit parts, and the second part decides. It shows the "compare from the left" rule.

```text
1.10.3 1.9     ->  FIRST
```

**Why this example?** A two-digit part against a one-digit part. This is the example that breaks the most natural first idea, string compare. It also has a different number of parts, but the answer is decided before the shorter one runs out.

```text
2.0 2          ->  SAME
```

**Why this example?** The versions have a different number of parts and are still the same. It tests the zero rule.

```text
3.4.5 3.4.5.1  ->  SECOND
```

**Why this example?** All common parts are equal, and the answer is decided by a part that only the longer version has. It tests that we do **not** stop when the shorter version runs out.

We will use `1.10.3 1.9` and `2.0 2` for our hand runs. Together they cover numbers of different lengths, a different number of parts, and the zero rule.

Some observations:

- We must look at the parts **in order**. A later part matters only when every earlier part is equal.
- Once a part differs, we can **stop**: nothing after it can change the answer. `10.0` is newer than `9.99`, whatever comes after.
- A part ends at a dot or at the end of the string.
- The number of a part can be built digit by digit, the way we read numbers: `1`, then `1 · 10 + 0 = 10`.

### A first idea, and why it fails

The most tempting idea: the lesson taught us to compare strings in dictionary order. Versions are strings. So compare `a` and `b` as strings!

Let's try it on `1.10.3` and `1.9`. Index `0`: `'1'` and `'1'`, equal. Index `1`: `'.'` and `'.'`, equal. Index `2`: `'1'` and `'9'`. `'1'` comes first, so dictionary order says `1.10.3 < 1.9`, and we would print `SECOND`.

**But this is the wrong answer!** Version `10` comes after version `9`. Dictionary order compares **characters**, and the first character of `10` is `'1'`, which is smaller than `'9'`. It never notices that `10` has more digits.

String compare also says `2.0` and `2` are different, and `1.01` and `1.1` are different.

**Lesson for your toolbox: dictionary order is not number order. When a string holds numbers, turn the numbers back into numbers before you compare.**

### Brute force

Now let's do it the clear way. Cut each version at the dots into a **list of numbers**. Make the two lists the same length by adding zeros at the end of the shorter one. Then compare the lists from the left.

```python
def compare_versions(a, b):
    pa = [int(x) for x in a.split(".")]
    pb = [int(x) for x in b.split(".")]
    while len(pa) < len(pb):
        pa.append(0)
    while len(pb) < len(pa):
        pb.append(0)
    for x, y in zip(pa, pb):
        if x != y:
            return 1 if x > y else -1
    return 0
```

Let's run it from the first part on `1.10.3` and `1.9`:

- `pa = [1, 10, 3]`, `pb = [1, 9]`. `pb` is shorter, so it becomes `[1, 9, 0]`.
- Part 0: `1` and `1`. Equal, go on.
- Part 1: `10` and `9`. `10 > 9`. Return `1`, so we print `FIRST`.

And on `2.0` and `2`: `pa = [2, 0]`, `pb = [2]` becomes `[2, 0]`. Both parts are equal, the loop ends, return `0`: `SAME`.

This is correct. It reads every character once, so it is `O(|a| + |b|)` time. Its only cost is the two extra lists for every pair, and it needs a split function, which in Java is `split("\\.")` (the dot must be escaped, a classic trap).

> **Note:** Let's think about what "better" could even mean here. We must read every character in the worst case (the last digit can decide), so `O(|a| + |b|)` is the best possible time. What we can still save is the extra memory, and the dependence on split and on a library number parser.

Let's recap what we know so far, because each point becomes a line of code:

1. Parts are **numbers**, so we must turn digits into numbers.
2. Parts are compared **from the left**, and the **first** difference decides.
3. A **missing** part is `0`, so the shorter version is not automatically older or newer.
4. We must keep going until **both** versions have run out, not just one.

Why is it safe to stop at the first difference? Think of two versions that agree on parts `0` to `k − 1` and differ at part `k`. Every later part is "less important" than part `k`, the same way the tens digit of a number matters less than the hundreds digit. So no later part can undo what part `k` decided. This is exactly the argument behind dictionary order, applied to whole parts.

### Optimal

Let's read the parts **straight from the strings**, without building lists. We keep two indices: `i` walks through `a`, and `j` walks through `b`.

To read one part of `a` starting at `i`, we collect digits until we hit a dot or the end:

```python
x = 0
while i < n and a[i] != ".":
    x = x * 10 + (ord(a[i]) - ord("0"))
    i += 1
```

The key equation is **`x = x · 10 + digit`**, where `digit = c − '0'`. Each new digit pushes the old ones one place to the left. For `"10"`: `x = 0`, then `0 · 10 + 1 = 1`, then `1 · 10 + 0 = 10`. Leading zeros take care of themselves: for `"007"`, `x` stays `0`, `0`, then becomes `7`.

Now the remaining problems, one by one:

1. **One version runs out.** If `i` is already past the end, the inner loop does not run, and `x` stays `0`. That is exactly the zero rule. No special case needed.
2. **When do we stop?** We keep going while **either** version still has characters: `while i < n or j < m`. If we stopped when the shorter one ended, we would miss `3.4.5.1`.
3. **The dot.** After a part, `i` points at the dot (or at the end). We do `i += 1` to step over it. If `i` was at the end, it goes one past the end, which is fine: `i < n` stays false.

Here is the whole function:

```python
def compare_versions(a, b):
    n, m = len(a), len(b)
    i, j = 0, 0
    while i < n or j < m:
        x = 0
        while i < n and a[i] != ".":
            x = x * 10 + (ord(a[i]) - ord("0"))
            i += 1
        y = 0
        while j < m and b[j] != ".":
            y = y * 10 + (ord(b[j]) - ord("0"))
            j += 1
        if x != y:
            if x > y:
                return 1
            return -1
        i += 1
        j += 1
    return 0
```

Let's run it by hand on `1.10.3` (`n = 6`) and `1.9` (`m = 3`), starting from index 0:

- Round 1: read `a` from `i = 0`: digit `1`, so `x = 1`, and `i` stops at `1` (a dot). Read `b` from `j = 0`: `y = 1`, `j` stops at `1`. `x == y`. Step over the dots: `i = 2`, `j = 2`.
- Round 2: read `a` from `i = 2`: `x = 1`, then `x = 1 · 10 + 0 = 10`; `i` stops at `4`. Read `b` from `j = 2`: `y = 9`; `j` stops at `3`, the end. `10 != 9` and `10 > 9`: return `1`. Print `FIRST`.

The third part `3` was never read. We did not need it.

Now `2.0` (`n = 3`) and `2` (`m = 1`):

- Round 1: `x = 2`, `i` stops at `1`. `y = 2`, `j` stops at `1`, the end. Equal. `i = 2`, `j = 2`.
- Round 2: `i = 2 < 3`, so the loop goes on. `x = 0` from the digit `0`; `i = 3`. For `b`, `j = 2` is already past the end, so the inner loop does not run and `y = 0`. Equal. `i = 4`, `j = 3`.
- Round 3: `i < n`? `4 < 3` no. `j < m`? `3 < 1` no. The loop ends. Return `0`: `SAME`.

> **Note:** The zero rule cost us no code at all. A part that is not there is read as "no digits", and no digits is `0`. When the natural way of reading the data already gives the right value for a missing piece, use it.

Here is the plan as pseudocode, before we write it in four languages:

```text
i = 0, j = 0
while i < n or j < m:
    x = read the digits of a from i up to a dot or the end   (0 if none)
    y = read the digits of b from j up to a dot or the end   (0 if none)
    if x != y: return 1 if x > y else -1
    step i and j over the dot
return 0
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the outer condition `i < n || j < m` (or), not `&&` (and)? With `&&` we stop when the shorter version ends.
- Does each inner loop check `i < n` **before** reading `a[i]`? The order in the condition matters.
- Is `x` set back to `0` before each part?
- Is the digit `c − '0'`, not `c` itself? The character `'7'` has code 55, not 7.
- Do we return as soon as a part differs, and `0` only after the loop?
- In C++ and Java, is `x` a `long long` / `long`? Nine digits fit in an `int`, but the habit is cheap.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pair of parts that is read, and the word printed for each pair.

[[visual:version-compare-dry-run]]

### What is the time complexity?

Each character of `a` and `b` is read at most once: the inner loops move `i` and `j` forward and never back. So one pair costs `O(|a| + |b|)`, and the time complexity over all pairs is `O(total input size)`. The brute force has the same time; it just uses more memory.

### What is the space complexity?

`O(1)` extra for the optimal version: two indices and two numbers. The brute force uses `O(|a| + |b|)` for its two lists.

### Interesting observations

- **Dictionary order and number order agree only when the numbers have the same number of digits.** `"19" < "21"` is right, but `"10" < "9"` is wrong. Padding with leading zeros to a fixed width would fix it, which is why dates are written `2026-01-09`.
- The parse `x = x · 10 + digit` is the same idea as reading a number from left to right on paper. You will use it again whenever numbers hide inside text.
- Stopping at the first difference is what makes "compare from the left" fast. The same rule is how dictionary order itself works, only on characters instead of parts.
- The zero rule turned out to be free once we read parts with a loop that may run zero times.

### Common mistakes

- Comparing the whole strings: `1.10` comes out older than `1.9`.
- Comparing each part as a string: `"10" < "9"` and `"01" != "1"`.
- Calling the longer version newer when all common parts are equal: `2.0` is not newer than `2`.
- Stopping when the shorter version runs out: `3.4.5.1` is newer than `3.4.5`.
- In Java, `split(".")`: the dot means "any character" there, so it gives an empty array. Use `split("\\.")`.
- Reading `a[i]` before checking `i < n`.

### Edge cases our tests check

Two-digit parts against one-digit parts in both orders, versions with trailing zero parts, leading zeros (`007`, `000000001`), a shorter version that is a start of the longer one, a first part that decides while the rest is bigger, zeros in the middle, nine-digit parts, 30 zero parts in a 59-character version, the very same string twice, and 5,000 pairs with many near-equal versions.

### Interview follow-ups

- "Sort a list of versions from oldest to newest." Use `compareVersions` as the compare function of a sort (sorting comes in a later stage).
- "Parts can have 30 digits." The numbers no longer fit in `long long`. Compare the parts as strings **after** removing leading zeros: the longer one is bigger, and on equal length dictionary order is number order.
- "Versions can have a tag like `1.2-beta`." Ask what the tag means for the order, then compare the numbers first and the tag only on a tie.

### Related problems

`which-comes-first` (plain dictionary order), `cut-the-date` (reading numbers out of a string), and `same-word-check` (equality of strings).

**Reflection links a new idea to an old one: comparing versions is dictionary order again, but on numbers instead of characters, so we first turn each part back into a number with the `x · 10 + digit` rule.**
