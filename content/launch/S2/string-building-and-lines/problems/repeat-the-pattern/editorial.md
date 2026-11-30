## Problem

**Each request gives a word `w` and a count `k`. Print `k` copies of `w` with one dash between two copies, and no dash at the start or the end. Write the function `repeatPattern(w, k)` that returns this border.**

```text
Input          Output
3              chai-chai-chai
chai 3         la
la 1           ab-ab
ab 2
```

`chai` three times needs two dashes. `la` once needs no dash at all. `ab` twice needs one dash.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a problem about building text, ask how long the text can get. That answer decides whether a slow way of building is good enough.

Let's break the statement into its **key parts**:

- We get `t` **requests**, one per line.
- Each request has a **word `w`** and a **count `k`**.
- We print **exactly `k` copies** of `w`. Not `k - 1`, not `k + 1`.
- **One dash between two copies**, so `k - 1` dashes in total. No dash at the start or the end.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string repeatPattern(const string& w, int k) {
    // return k copies of w joined by '-'
}
```

We know what goes in (a word and a count) and what comes out (one string).

### Questions about the input

- Can `k` be 1? **Yes**. Then the border is just `w`, with no dash.
- Can `k` be 0? **No**. `k` is at least 1.
- What is in `w`? **1 to 10 small letters.** No spaces, so `cin >> w` reads it.
- How long can one border be? **Up to 800000 characters.** That is the total for the whole output too.

> **Note:** A border of 800000 characters built with `s = s + w` would copy the growing string 100000 times. That is billions of character copies. The question "how long?" tells us we need the fast way.

### Questions about the output

- One line per request, in the input order.
- The line has only copies of `w` and dashes.

## Coming Up With The Solution

Let's look at a few examples first.

```text
ab 2     ->  ab-ab
```

**Why this example?** It is the smallest case that has a dash. Two copies, one dash, nothing else.

```text
la 1     ->  la
```

**Why this example?** With one copy there is no dash. Code that adds a dash after every copy prints `la-` here.

```text
x 4      ->  x-x-x-x
```

**Why this example?** One-letter words make it easy to count: 4 letters and 3 dashes, so the length is `4 + 3 = 7`. In general the length is `k * len(w) + (k - 1)`.

Some observations:

- **Dashes are `k - 1`**, one fewer than copies. This is the same "separator between items" idea as joining with commas.
- Every copy except the first gets a dash **before** it. Then the end never has an extra dash.
- The length of the answer is known before we start: `k * (len(w) + 1) - 1`.

### Brute force

Put `k` copies of `w` in a list, then join them with `-`:

```python
copies = []
for _ in range(k):
    copies.append(w)
r = "-".join(copies)
```

This is correct and even fast in Python. But it keeps `k` separate strings in memory before joining, and in C++ or Java you would still need to write the join yourself. So let's build the string directly.

### Optimal

Build the answer in one pass: **for copy number `j`, if `j > 0`, add `-`; then add `w`.**

```python
def repeat_pattern(w, k):
    r = ""
    for j in range(k):
        if j > 0:
            r += "-"
        r += w
    return r
```

Let's run it by hand on `chai 3`, starting from copy 0:

- `j = 0`: no dash. `r = "chai"`.
- `j = 1`: add `-`, then `chai`. `r = "chai-chai"`.
- `j = 2`: add `-`, then `chai`. `r = "chai-chai-chai"`.

The loop stops. Three copies, two dashes. Correct.

Now the speed. In C++, `r += w` adds at the end of the same string. In Java we use a **`StringBuilder`** and `append`, because `String +=` makes a new string each time. Either way, every character of the answer is written once.

> **Note:** If you want, call `r.reserve(k * (w.size() + 1))` in C++ or `new StringBuilder(k * (w.length() + 1))` in Java. We know the final length, so the buffer never has to grow. It is not needed here, but it is a good habit for big outputs.

A wrong turn worth seeing: a learner writes `for (j = 0; j < k - 1; j++)`, thinking of the `k - 1` dashes. Now the loop counts dashes, not copies, and the border has one copy too few. With `k = 1` it prints an empty line. **Lesson: decide what the loop counts. Here it counts copies, so it runs `k` times, and the dash is the thing we skip once.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop run exactly `k` times? Yes, `j` goes from `0` to `k - 1`.
- Does the first copy skip the dash? Yes, `if (j > 0)`.
- Do we build with `+=` / `StringBuilder`? Yes.
- Do we print one line per request with `'\n'`, not `endl`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in counting copies and dashes right.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each copy added and each border printed.

[[visual:repeat-pattern-dry-run]]

### What is the time complexity?

Each character of each border is written once, so the time complexity is `O(total output length)`, which is at most 800000 here.

### What is the space complexity?

`O(length of one border)` for the string we build, plus the output we collect before printing.

### Interesting observations

- `repeatPattern` is `joinWithCommas` in disguise: the items are all the same word and the separator is `-`.
- Knowing the final length lets you reserve the memory in advance.
- The slow `s = s + w` way gives the same text, so only a big test can catch it.

### Common mistakes

- A dash after the last copy, or before the first copy.
- `k - 1` copies because the loop counts dashes.
- `String +=` in a Java loop on a long border.
- `endl` after every line in C++, which forces a flush each time.

### Edge cases our tests check

`k = 1` on every line, one-letter words, ten-letter words, one border of 800000 characters, and 10000 short requests.

### Interview follow-ups

- "Print the border so that its length is exactly `L` characters, cutting the last copy." Build as before and stop when the length reaches `L`.
- "Alternate two words, `a-b-a-b`." The same loop; pick the word by `j % 2`.

**Reflection links a new idea to an old one: repeating with a separator is joining a list in which every item is the same.**
