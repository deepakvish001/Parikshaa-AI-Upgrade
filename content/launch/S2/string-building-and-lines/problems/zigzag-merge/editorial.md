## Problem

**We get two words `a` and `b`. We must build `a[0] b[0] a[1] b[1] ...` while both words have letters, and then add the rest of the longer word, inside a function `zigzagMerge(a, b)`. The words can be very long, so the answer must be built without copying it again and again.**

```text
Input              Output
2                  raimyaan
riya aman          dkeavvya
dev kavya
```

`riya` and `aman` have 4 letters each, so the answer is four pairs: `ra`, `im`, `ya`, `an`. `dev` has 3 letters and `kavya` has 5. After three pairs, `dk`, `ea`, `vv`, the word `dev` is used up, and the last two letters of `kavya`, `ya`, go at the end.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When two inputs are walked together, the first question is: what happens when one of them ends before the other? This problem lives in that question.

Let's break the statement into its **key parts**:

- We get `t` **couples**. Each couple is **two words** `a` and `b` on one line.
- The answer starts with a letter of `a`, then a letter of `b`, then the next letter of `a`, and so on. **`a` always goes first** in each pair.
- The pairs go on **only while both words still have a letter** at that index.
- When the **shorter** word runs out, the **rest of the longer word** is added, in order, at the end.
- The words can be **long**: all of them together have up to `8·10^5` letters. How we build the answer matters as much as what we build.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string zigzagMerge(const string& a, const string& b) {
    string r;
    // pairs: a[i], b[i] while both words have index i
    // then: the rest of the longer word
    return r;
}
```

We don't know the loops yet. But we know what goes in (two words), what comes out (one word, as long as both together), and that the work has two parts: the pairs, and the tail.

### Questions about the words

- Can a word be empty? **No.** Every word has at least 1 letter.
- Can the two words have the same length? **Yes.** Then nothing is left after the pairs.
- Can `a` be the longer one? **Yes.** Can `b`? **Yes.** We must handle both.
- Which letters? **Only lowercase** `a` to `z`. No spaces inside a word, so reading word by word is safe.
- How long? **One word can have almost `8·10^5` letters**, if the other word has 1.

### Questions about the output

- How long is the answer? **Exactly `len(a) + len(b)`**. Every letter of both words is used once, and nothing is added. This is a free sanity check.
- One answer per line, in the order of the couples.

### Questions about speed

- Is it fine to build the answer one letter at a time? **Yes, if adding a letter does not copy the string.**
- What copies the string? In Java, `r += c` on a `String`. In C++, `r = r + c`. Both build a **new** string with everything in it, each time.

> **Note:** "Exactly `len(a) + len(b)` letters" is a check you can do by eye on every example. If your answer is shorter, you lost the tail. If it is longer, you added something twice.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
riya  aman     ->  raimyaan
```

**Why this example?** The easy case: equal lengths. It shows the order inside a pair (`a` first) and that no tail is added.

```text
dev   kavya    ->  dkeavvya
```

**Why this example?** `b` is longer. After the pairs, the tail comes from `b`. A solution that always takes the tail from `a` loses `ya`.

```text
sonu  m        ->  smonu
```

**Why this example?** `a` is longer, and `b` has only one letter. There is just one pair, `sm`, and almost all of the answer is the tail `onu`.

```text
abc   xyz      ->  axbycz
```

**Why this example?** Different letters in both words make every position easy to see. If you print `xaybzc`, you put `b` first in each pair.

We will use `dev kavya` for our hand run. It has pairs and a tail, and the tail comes from the second word, which is where most mistakes happen.

Some observations:

- Let `m` be the length of the **shorter** word. The pairs use index `0` to `m - 1` of both words, and nothing more.
- After the pairs, at least one word is used up. The other word still has the letters from index `m` to its end.
- If we add "the rest of `a` from `m`" **and** "the rest of `b` from `m`", one of them is empty (or both, when the lengths are equal). So we do not even need an `if` to choose the longer word.
- Every letter is added exactly once, so the work is the length of the answer. We cannot do less than that, because we must print the answer.

### Brute force

The first idea: walk an index `i` from `0` up to the length of the **longer** word. At each `i`, add `a[i]` if `a` is still long enough, then add `b[i]` if `b` is still long enough.

```python
parts = []
for i in range(max(len(a), len(b))):
    if i < len(a):
        parts.append(a[i])
    if i < len(b):
        parts.append(b[i])
answer = "".join(parts)
```

Let's run it on `dev kavya`, starting from index 0. `i = 0`: add `d`, add `k`. `i = 1`: add `e`, add `a`. `i = 2`: add `v`, add `v`. `i = 3`: `dev` has no index 3, so only `y`. `i = 4`: only `a`. The answer is `dkeavvya`.

This is correct, and its speed is fine: one step per index of the longer word. Why look further? Two reasons. First, it asks two questions at every index, even in the long tail where the answer is always the same. Second, it hides the shape of the problem: "pairs, then a tail". When we see that shape, the code becomes shorter and the tail becomes one simple step.

But there is a bigger trap waiting for both ideas, and it is not in the logic. It is in **how we add a letter**.

#### The building trap

Here is the same brute force in Java, the way many people first write it:

```java
String r = "";
for (int i = 0; i < Math.max(a.length(), b.length()); i++) {
    if (i < a.length()) r += a.charAt(i);
    if (i < b.length()) r += b.charAt(i);
}
```

The logic is right. But a Java `String` can never change. So `r += c` makes a **new** String: it copies all of `r`, adds `c`, and throws the old one away. When `r` has 10 letters, one `+=` copies 10. When it has 500000 letters, one `+=` copies 500000.

Now count the copies for an answer of `L` letters: `1 + 2 + 3 + ... + L`, about `L * L / 2`. For `L = 800000` that is about `3.2·10^11` copied characters. Even a fast machine needs many seconds, far past the time limit. The answer is right and the program still fails.

The fix is the lesson of this chapter: build in a buffer that grows **at the end**.

- In Java: a `StringBuilder`. `sb.append(c)` adds `c` at the end, usually with no copy at all. At the end, `sb.toString()` gives the String once.
- In C++: `r += c` (or `r.push_back(c)`) adds at the end of the same string. But `r = r + c` builds a new string first, and that copies everything, just like Java.
- In Python: `r += c` on a local string is usually fast in CPython, but the safe habit is to collect pieces in a list and `"".join` them once.

> **Note:** The danger is not `+` itself. It is `+` that makes a **new** copy of a **growing** string, **inside a loop**. Adding two short words once is fine. Adding one letter to a long answer 800000 times is not.

### Optimal

Let's write the shape we found: pairs, then tail.

1. `m = min(len(a), len(b))`.
2. For `i` from `0` to `m - 1`: add `a[i]`, then add `b[i]`.
3. Add `a` from index `m` to the end. Add `b` from index `m` to the end. At least one of these is empty.

```python
def zigzag_merge(a, b):
    m = min(len(a), len(b))
    r = ""
    for i in range(m):
        r += a[i]
        r += b[i]
    r += a[m:]
    r += b[m:]
    return r
```

In C++ the tail is `r += a.substr(m); r += b.substr(m);`, and `r.reserve(a.size() + b.size())` can even make room for the whole answer up front. In Java it is `r.append(a, m, a.length()); r.append(b, m, b.length());` on a `StringBuilder`, which adds a part of a string without making a new one.

Let's run it by hand on `dev kavya`, starting from index 0:

- `m = min(3, 5) = 3`. `r` is empty.
- `i = 0`: add `a[0] = d`, then `b[0] = k`. `r = "dk"`.
- `i = 1`: add `e`, then `a`. `r = "dkea"`.
- `i = 2`: add `v`, then `v`. `r = "dkeavv"`.
- The loop ends: the pairs used index 0 to 2.
- `a[3:]` is empty, so nothing changes.
- `b[3:]` is `ya`. `r = "dkeavvya"`.

The answer has 8 letters, and `3 + 5 = 8`. The check passes.

Now `riya aman`: `m = 4`, four pairs give `raimyaan`, and both tails are empty. And `sonu m`: `m = 1`, one pair gives `sm`, `a[1:]` is `onu`, and `b[1:]` is empty, so `smonu`. The same three steps handle all three cases, with no `if` at all.

#### Three wrong turns

Let's collect the slips, because each one is a real habit.

- **Stopping at the shorter word.** It is natural to write the pair loop, test it on `riya aman`, see `raimyaan`, and stop. On `dev kavya` it prints `dkeavv`. **Lesson: when you walk two things together, always ask what is left when one ends. The length check, `len(a) + len(b)`, catches this at once.**
- **Taking the rest of the wrong word.** Some code adds `a[m:]` only, because "a is the first word". On `sonu m` that is right. On `dev kavya` it adds the empty `a[3:]` and loses `ya`. Others write `if len(a) > len(b)` and then mix up the two branches. **Lesson: adding both tails removes the choice, and a choice you do not make cannot be wrong.**
- **Building with String `+=` in Java.** Right answer, far too slow, as we counted above. **Lesson: inside a loop, a growing string goes in a `StringBuilder` in Java and is extended with `+=` in C++.**

#### Recap

1. `m` is the shorter length. The pairs are `a[i] b[i]` for `i < m`, `a` first.
2. Then add `a[m:]` and `b[m:]`. At least one is empty.
3. Build in a growing buffer and print every answer at the end, in one output string.

As pseudocode:

```text
m = min(len(a), len(b))
r = empty buffer
for i = 0 .. m-1:
    append a[i]; append b[i]
append a[m .. end]; append b[m .. end]
return r
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `m` the **smaller** of the two lengths? Yes.
- Does each pair add `a[i]` **before** `b[i]`? Yes.
- Does the loop stop at `m - 1`, so it never reads past the shorter word? Yes.
- Are **both** tails added, from index `m`? Yes.
- Is the answer built with `+=` in C++ and a `StringBuilder` in Java, never with `r = r + c` or String `+=`? Yes.
- Is every answer collected in one output buffer and printed once, with `'\n'` and not `endl`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pair added to `r`, and the tail at the end of each couple.

[[visual:zigzag-merge-dry-run]]

### What is the time complexity?

Each letter of `a` and `b` is added to the answer exactly once, and adding one letter at the end of a `StringBuilder` or a C++ string is a quick step on average. So one couple costs `O(len(a) + len(b))`, and the time complexity over all couples is `O(total length)`, at most `8·10^5` steps. With Java String `+=` the same code would copy the answer again for every letter, which grows like the square of its length.

### What is the space complexity?

`O(len(a) + len(b))` for the answer of one couple, plus the output buffer, which holds all answers: `O(total length)`.

### Interesting observations

- "Pairs, then the tail" is a pattern you will meet again: merging two sorted lists in S3 has exactly the same tail step.
- Adding both tails, one of them empty, is a small trick that removes an `if`. Fewer branches mean fewer places for a bug.
- The length of the answer is known before we start: `len(a) + len(b)`. It gives a free check, and in C++ it lets `reserve` make room once.
- The slow Java version gives the **right** answer. A program can be correct and still fail. Speed is part of being right when the input is big.

### Common mistakes

- Stopping when the shorter word ends and losing the tail.
- Taking the tail from `a` even when `b` is longer.
- Putting `b[i]` before `a[i]` in each pair.
- Reading past the end of the shorter word with a loop up to the longer length and no check.
- Building the answer with String `+=` in Java or `r = r + c` in C++, which copies the whole string each time.
- Printing each answer with `endl` or `System.out.println` in a loop of `10^4` couples.

### Edge cases our tests check

Words of one letter, equal lengths, `a` much longer, `b` much longer, the same word twice, swapped couples (`ab ba` and `ba ab`), `10^4` couples of short words, one couple of 1 and 799999 letters, and one couple of two words with 400000 letters each, which is where String `+=` runs out of time.

### Interview follow-ups

- "Merge three words the same way." Use `m` = the smallest length for triples, then merge the two rest parts with the same function.
- "Merge `k` letters at a time instead of one." The loop takes blocks of `k`, and the tail step stays the same.
- "Undo the merge, if you know `len(a)`." Read the answer back: the first `2m` letters alternate, and the rest belongs to the longer word.

### Related problems

`repeat-the-pattern` and `join-with-commas` also build one long string in a loop; `long-addition-strings` walks two digit strings together and also has to deal with one being shorter.

**Reflection links a new idea to an old one: walking two words with one index is the two-arrays walk we already know, and the new part is to build the answer in a buffer that grows at the end instead of copying it every time.**
