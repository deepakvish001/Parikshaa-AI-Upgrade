## Problem

**For each word `w` and piece `p`, print `BOTH` if `w` starts and ends with `p`, `START` or `END` if only one is true, and `NONE` otherwise. Write `startsWith(w, p)` and `endsWith(w, p)`.**

```text
Input              Output
4                  START
basket bas         END
basket ket         BOTH
magma ma           NONE
car cart
```

`basket` starts with `bas` and ends with `ket`. `magma` starts with `ma` and also ends with `ma`. `cart` is longer than `car`, so it cannot fit anywhere.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. With two strings, always ask how their lengths compare. Can one be longer than the other? Here the answer changes the code.

Let's break the statement into its **key parts**:

- We get `t` **rounds**. Each round has a word `w` and a piece `p`.
- "Starts with" means the **first `m` characters** of `w` are exactly `p`, where `m` is the length of `p`.
- "Ends with" means the **last `m` characters** of `w` are exactly `p`.
- We print **one of four words**, and `BOTH` wins over `START` and `END`.
- `p` can be **longer than `w`**. This is the trap of the problem.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool startsWith(const string& w, const string& p) {
    // true if the first |p| characters of w are p
}

bool endsWith(const string& w, const string& p) {
    // true if the last |p| characters of w are p
}
```

We don't know the bodies yet. But we know what goes in (two words), what comes out (true or false), and that the main program turns the two answers into one of four words.

### Questions about the words

- Can a word or piece be empty? **No**. Both have at least 1 letter.
- How long can they be? **Up to 50 letters each.**
- Which characters? **Small letters only.** So `a` and `A` never meet.
- Can `p` be longer than `w`? **Yes.** Then the answer is `NONE`.
- Can `p` be the whole of `w`? **Yes.** Then it is at both ends: `BOTH`.

> **Note:** "Can `p` be longer?" looks like a detail. It is not. In Java, `w.substring(0, m)` with `m > n` throws an exception, and in C++ `n − m` with unsigned sizes wraps to a huge number. One question saves you a crash.

### Questions about the output

- One word per round: `BOTH`, `START`, `END` or `NONE`, in capitals.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
basket bas   ->  START
```

**Why this example?** The simplest case: a short piece that matches the front only.

```text
magma ma     ->  BOTH
```

**Why this example?** The piece is at both ends. It checks that we test both sides and that `BOTH` comes out, not just `START`.

```text
car cart     ->  NONE
```

**Why this example?** The piece is longer than the word. Note that `car` is the start of `cart`, the other way round, which can fool a careless check.

We will hand run `basket bas`, and then think carefully about `car cart`.

Some observations:

- The start of `w` of length `m` is the substring from index `0`, `m` characters long.
- The end of `w` of length `m` starts at index `n − m`. For `basket`, `n = 6`; for `ket`, `m = 3`; so the end starts at index `3`, and `basket[3..5]` is `ket`.
- If `m > n`, then `n − m` is negative. There is no such index. So we must check `m <= n` first.

### Brute force

The most direct idea: compare letter by letter.

```python
def starts_with(w, p):
    n, m = len(w), len(p)
    if m > n:
        return False
    for i in range(m):
        if w[i] != p[i]:
            return False
    return True
```

`ends_with` is the same with `w[n - m + i]` in place of `w[i]`. This is correct and it is fast. It is just more code where an index can slip.

### Optimal

The lesson gave us a tool for "the piece of `w` from here, this long": the **substring**. And two strings can be compared with `==` in C++ and `equals` in Java.

```python
def starts_with(w, p):
    n, m = len(w), len(p)
    if m > n:
        return False
    return w[0:m] == p


def ends_with(w, p):
    n, m = len(w), len(p)
    if m > n:
        return False
    return w[n - m:] == p
```

In C++ the calls are `w.substr(0, m)` and `w.substr(n - m)` (start, then **length**). In Java they are `w.substring(0, m)` and `w.substring(n - m)` (start, then **end, not included**). With one number both mean "from here to the end".

Let's run it by hand on `basket bas`, `n = 6`, `m = 3`:

- `startsWith`: `3 > 6`? No. The substring from `0` of length `3` is `bas`. Equal to `bas`: **true**.
- `endsWith`: `3 > 6`? No. The substring from `6 − 3 = 3` is `ket`. Equal to `bas`? **False**.
- One true, one false, and the true one is the start: print `START`.

Now `car cart`, `n = 3`, `m = 4`: `4 > 3`, so both functions return false at once, and we print `NONE`.

A wrong turn worth seeing: printing the answer with `if start: START elif end: END elif ...`. On `magma ma` the first test is true, so the code prints `START` and never looks further. **Lesson: when two conditions can both be true, test the "both" case first.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the length check in **both** functions? Forgetting it in `endsWith` only is a common slip.
- In C++, do we keep `n` and `m` as `int`? `w.size() − p.size()` on unsigned sizes never goes negative; it wraps.
- In Java, do we compare with `equals`, not `==`?
- Is `BOTH` tested before `START` and `END`?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the two lengths, the two answers, and the printed word.

[[visual:starts-ends-dry-run]]

### What is the time complexity?

Each substring copies `m` characters and each compare reads up to `m` characters, so one round is `O(m)`. The time complexity over all rounds is `O(total length of the pieces)`.

### What is the space complexity?

`O(m)` for the substring copies of one round. The letter-by-letter version needs only `O(1)` extra.

### Interesting observations

- The end of a string of length `n` that is `m` long always starts at `n − m`. You will use this index again and again.
- The length check does two jobs: it gives the right answer (`NONE`) and it keeps the substring call safe.
- `BOTH` does not need a third function. It is just "start and end are both true".

### Common mistakes

- No length check, so Java throws `StringIndexOutOfBoundsException` when `p` is longer.
- In C++, `w.size() − p.size()` with `p` longer: the unsigned result is huge and `substr` throws `out_of_range`.
- Mixing up C++ `substr(start, length)` with Java `substring(start, end)`.
- Comparing Java strings with `==`.
- Testing `START` before `BOTH`.

### Edge cases our tests check

`p` equal to `w`, `p` longer than `w` by one letter or by 49, words of one letter, pieces that are inside the word but not at an end, words where the piece overlaps itself (`aaaa aa`), and 5,000 rounds of 50-letter words.

### Interview follow-ups

- "Does `p` appear anywhere in `w`?" Try every start index `i` from `0` to `n − m` and compare the substring of length `m` there.
- "How many times does `p` appear?" Count those matches. Later chapters make this fast.

**Reflection links a new idea to an old one: checking an end of a string is just choosing the right start index, `0` or `n − m`, and the rule "check the size before you index" from arrays still holds.**
