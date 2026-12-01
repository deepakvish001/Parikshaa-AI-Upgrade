## Problem

**Given a string `s` of small letters, choose a subsequence (letters kept in their order) that contains every distinct letter of `s` exactly once, and is the smallest in dictionary order. A banner can have `2 · 10^5` letters.**

```text
Input              Output
1                  abdc
dacbdca
```

The letters are a, b, c and d. The code `abdc` uses the a at position 2, the b at 4, the d at 5 and the c at 6. The code `abcd` would be smaller, but it is impossible: no d comes after the last c.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For string problems the three questions that shape everything are "may I change the order?", "how many different characters can there be?" and "what does 'smallest' mean exactly?". The answers here are: no, at most 26, and dictionary order.

Let's break the statement into its **key parts**:

- We **cut out** letters and keep their **order**: the code is a **subsequence** of `s`.
- Every letter that appears in `s` must appear in the code **exactly once**. If `s` has `k` different letters, every valid code has length exactly `k`.
- Among all valid codes we want the **smallest in dictionary order**: compare letter by letter from the left; the first difference decides.
- Because all valid codes have the same length `k`, "smallest" is simply "smallest first letter, then smallest second letter, and so on".

That last point deserves a second look. In dictionary order, `ab` comes before `abc`, because a prefix comes first. If codes could have different lengths, we would have to think about that rule too. Here they cannot: every valid code uses each of the `k` letters once, so every valid code has length `k`, and the comparison is decided by the first position where two codes differ. This is what makes a left-to-right greedy safe: making the first letter as small as possible can never be undone by a later, "shorter" code.

Before any logic, let's write the shape of the function we will fill in:

```python
def stall_code(s):
    # s: the banner, small letters
    # return: the smallest subsequence that has every letter of s exactly once
    ...
```

We don't know the inside yet. But we know the output is short (at most 26 letters) while the input is long. So most of the banner will be thrown away; the question is which copy of each letter we keep.

### Questions about the input

- How many banners? **Up to `10^4`**, with a total length of **at most `2 · 10^5`**.
- What characters? **Only `a` to `z`.** So there are at most 26 different letters.
- Can a banner be one letter repeated? **Yes**, like `zzzz`. Then the code is `z`.
- Can a letter appear only once? **Yes**, and then that copy is forced into the code.

> **Note:** The questions are short, but each answer can change the solution. "Only 26 letters" means every array indexed by letter has 26 cells and the code is at most 26 long. With all of Unicode we would need a map instead, and the stack could be long.

### Questions about the method

- May we try every way to cut? **Correct, but hopeless**: even a banner of 40 letters with 10 kinds has about `8 · 10^8` ways to choose 10 positions.
- May we sort the letters? **No.** The code must keep the banner's order. Sorting gives `abcd` for `dacbdca`, which we saw is impossible.
- Is it enough to take, for each letter, its first copy? **No.** For `banana` that gives `ban`, which happens to be right, but for `dacbdca` it gives `dacb`, much bigger than `abdc`.

### Questions about the order of work

- Must we read the banner from left to right? **Not necessarily**, but the code is read from left to right, and dictionary order is decided from the left. So deciding the code's letters from the left is natural.
- Do we need to know the future while reading? **A little.** Whether a letter can be postponed depends on whether it appears again later. One pass in advance to record each letter's last position gives us exactly that much of the future.

### Questions about the output

- How long is the answer? **Exactly the number of different letters** in the banner, between 1 and 26.
- Is the answer unique? **Yes.** Dictionary order is a total order on strings, so there is exactly one smallest valid code.
- One line per banner, in input order.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = aba
valid codes: ab (positions 1, 2), ba (positions 2, 3)
smallest: ab
```

**Why this example?** It is the smallest banner with a real choice. Both letters appear, and the a can be taken from the front or the back.

```text
s = banana
a first?  the first a is at position 2, but no b comes after it: impossible
b first:  b (1), then the smallest next letter that keeps n possible: a (2), then n (3)
smallest: ban
```

**Why this example?** It shows that the smallest letter cannot always go first. A letter whose **last** copy is early (here b, only at position 1) limits what can come before it.

```text
s = zazbzc
z appears at positions 1, 3, 5; a at 2; b at 4; c at 6
smallest: abzc  (a 2, b 4, z 5, c 6)
```

**Why this example?** The z keeps coming back, so we can put it off three times and keep it at the last possible moment. But it must come before c, because no z comes after the c.

```text
s = dacbdca
smallest: abdc
```

**Why this example?** It is the first sample: two letters (d and c) are thrown out once and taken again later, and the end of the code is forced by the last copies.

Let's write down what we notice:

- The answer has length `k`, the number of different letters. Every letter is in it once.
- A letter **can be postponed** only if another copy of it comes later. Once we pass its **last** copy, it must already be in the code.
- To make the code small, we want small letters early. A big letter that sits early in our code is a problem, unless we are forced to keep it.

### Brute force

Try every choice of `k` positions in order, keep those whose letters are all different, and take the smallest string.

```python
from itertools import combinations

def stall_code(s):
    k = len(set(s))
    best = None
    for pos in combinations(range(len(s)), k):
        w = "".join(s[p] for p in pos)
        if len(set(w)) == k and (best is None or w < best):
            best = w
    return best
```

This is correct but exponential: the number of position choices is `C(n, k)`. For `n = 40` and `k = 10` it is already about `8 · 10^8`. On our large tests this method never finishes.

There is a much better method that needs no stack. Build the code letter by letter. For the next letter, try the needed letters from `a` to `z`. For a candidate `c`, take its first copy after the last letter we picked, and check that every other still-needed letter appears after that copy. The first candidate that passes is the right next letter, because it is the smallest letter that still allows a valid code. Each check scans the rest of the banner once, so one pick costs up to `26` scans, and the whole code up to `26 · 26 · n` steps, about `1.4 · 10^8` for `2 · 10^5` letters. That is fine in C++ or Java, but slow in Python, and it does not use what we learned in this chapter. Let's find an `O(n)` method.

Let's still run this method once on `dacbdca`, because it shows the idea of "deadlines". Needed letters: a, b, c, d. First pick: try a, whose first copy is at position 2; after it come c, b, d, c, a, so b, c, d all still appear: pick a. Second pick, after position 2: try b, at position 4; after it come d, c, a: c and d appear, pick b. Third pick, after position 4: try c, at position 6; after it only a, and d is missing: fail. Try d, at position 5; after it come c and a: c appears, pick d. Last pick: c at position 6. The code is `abdc`. The stack will reach the same answer with far less work.

> **Note:** Don't decide yet which observation will be useful; list them all. The second observation, "a letter can be postponed only if another copy comes later", is the one the fast method is built on.

**Wrong turn 1: take the smallest letter's first copy.** For `banana`, the smallest letter is a, so start with the a at position 2? Then b can never be added: there is no b after position 2. **Lesson: a choice that looks best now must leave a way to finish. "Can I still complete the code?" is part of every greedy step.**

### Optimal

Let's build the code with a stack, reading the banner once from left to right. The stack holds our current best code. For each new letter `c` at position `i`:

1. If `c` is **already on the stack**, skip it.
2. While the top of the stack is **bigger than `c`** and **another copy of the top comes later** (`last[top] > i`), pop the top. We will take that letter again later, after `c`.
3. Push `c`.

At the end, the stack, read from bottom to top, is the code.

`last[x]` is the last position of letter `x` in the banner, computed in one pass before we start. `used[x]` says whether `x` is on the stack right now.

Why is popping right? Suppose the top is `x > c`, and `x` comes again after position `i`. Any code that keeps this copy of `x` before `c` can drop it and use a later copy of `x` instead, after `c`. In the new code, the place where `x` used to be now starts with `c` or something even smaller, so the new code is smaller in dictionary order. So keeping `x` here is never best.

Why may we **not** pop if `last[x] ≤ i`? Then this is the last copy of `x` we have seen or will see, so `x` must stay in the code at this place, before anything that comes later. Popping it would lose `x` for good.

Why is skipping a letter that is already used right? Say `c` is on the stack and arrives again. Look at the letter just above `c` on the stack, call it `e`. When `e` arrived, `c` was on top; `c` comes again (now, at `i`), so if `e` were smaller than `c`, `e` would have popped `c`. It did not, so `e > c`. So the code as it is starts "... c e ..." with `c < e`. Moving `c` to the end would give "... e ... c", which is bigger. Keeping the old `c` is better, so we skip the new one.

One more thing to check: is the final stack really a valid code, with every letter exactly once? **At least once:** a letter leaves the stack only if another copy of it comes later, and that copy is then pushed again (it is not used any more, so it is not skipped), unless it is popped again for the same reason. So every letter's last copy finds it on the stack or pushes it. **At most once:** a letter is pushed only when it is not used, and `used` is true exactly while it is on the stack. So the stack is always a set of different letters, in banner order.

> **Note:** The pop condition has **two** parts: "the top is bigger" (popping helps) and "the top comes back" (popping is allowed). Many wrong solutions keep only the first part.

Here is the walk on `dacbdca`. Positions are 0-based. `last` is `a: 6, b: 3, c: 5, d: 4`.

```text
i  c  used?  pops (why)                         stack after
0  d  no     -                                  d
1  a  no     d (d > a and last[d] = 4 > 1)      a
2  c  no     -                                  a c
3  b  no     c (c > b and last[c] = 5 > 3)      a b
4  d  no     -                                  a b d
5  c  no     d? d > c but last[d] = 4, not > 5   a b d c
6  a  yes    skipped                            a b d c
code: abdc
```

At `i = 5`, the top is d, bigger than c. But position 4 was the last d, so d must stay. That is exactly why the code ends `dc` and not `cd`.

Two more walks make the rules feel natural. On `banana` (`last`: b 0, a 5, n 4):

```text
i  c  action                                   stack
0  b  push                                     b
1  a  b > a but last[b] = 0, not > 1: keep b   b a
2  n  push                                     b a n
3  a  used, skip                               b a n
4  n  used, skip                               b a n
5  a  used, skip                               b a n
code: ban
```

The b has its deadline at position 0, so it can never be postponed, and the code must start with b. On `zazbzc` (`last`: z 4, a 1, b 3, c 5):

```text
i  c  action                                   stack
0  z  push                                     z
1  a  z > a and last[z] = 4 > 1: pop z         a
2  z  push                                     a z
3  b  z > b and last[z] = 4 > 3: pop z         a b
4  z  push                                     a b z
5  c  z > c but last[z] = 4, not > 5: keep z   a b z c
code: abzc
```

The z is postponed twice and kept at its last copy. Each time, a smaller letter was waiting, and z could come back.

**Wrong turn 2: pop without the "comes back" check.** If we pop every bigger top, then at `i = 5` the c pops the d, and the d is gone: the code becomes `abc`. On `banana`, the first a pops the b, and b never appears again: the code is `an`. **Lesson: before you throw something away, check that you can get it back.**

**Wrong turn 3: forget to skip used letters.** On `banana` without the skip: b is pushed; the first a cannot pop b (b never comes back), so `ba`; then n: `ban`. The second a is not skipped: n comes back later, so n is popped and a second a is pushed: `baa`. Then n again, `baan`, and the last a, `baana`, with a three times. **Lesson: when every item must appear once, keep a flag for "already taken" and respect it.**

Pseudocode:

```text
last[x] = last position of x in s, for every letter x
used[x] = false for every letter x
stack = empty
for i, c in s:
    if used[c]: continue
    while stack not empty and top > c and last[top] > i:
        used[top] = false
        pop
    push c
    used[c] = true
return the stack, bottom to top
```

Every position is pushed at most once and popped at most once, so the walk is **`O(n)`**. The stack never holds more than 26 letters, because each letter is on it at most once.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `last` filled for the whole banner **before** the main loop? Yes; the pop check needs it from the first step.
- Is the skip test `used[c]` done **before** the while loop? Yes; a used letter must not pop anything.
- Does the pop condition have both parts, `top > c` and `last[top] > i`? Yes.
- When we pop, do we set `used[top] = false`, so that the letter can be pushed again later? Yes.
- After the push, is `used[c] = true`? Yes.
- Is a new `last`, `used` and stack made for every banner? Yes.
- In C, is the output buffer at least 27 characters (26 letters and the closing 0)? Yes.

The stack holds characters. In C++ a `string` with `push_back` and `pop_back` is a stack; in Java a `char[26]` with a `top` index; in Python and JavaScript a list. In C, the banner is read with `scanf("%200000s", s)` into a buffer of `200005` characters, and the code is written into a buffer of 27; the width in the format stops a too-long word from writing past the buffer.

[[code-tabs]]

The loop is short, but each of its three rules (skip, pop only what comes back, push) was needed. Remove any one and some banner breaks.

> **Note:** In Java, read each banner with `readLine()` instead of the number reader: the input lines are words, not numbers. A banner of `2 · 10^5` letters is one line, which `BufferedReader` reads quickly.

## Testing / Reflection

Let's watch the code on the first sample: every pop with the letter thrown out, and every push with the code so far.

[[visual:banner-code-dry-run]]

### What is the time complexity?

One pass to fill `last`, one pass for the stack. Every position is pushed at most once and popped at most once. The time complexity is **`O(n)`** per banner, about `4 · 10^5` simple steps for `2 · 10^5` letters.

```text
method                          banner of 2 * 10^5 letters, 26 kinds
every cut-out                   astronomically many
try a..z for each pick          about 1.4 * 10^8 steps
stack with last and used        about 4 * 10^5 steps
```

### What is the space complexity?

`O(26)` besides the banner: `last` and `used` have 26 cells, and the stack holds at most 26 letters.

### Interesting observations

- The stack is **not always sorted**. In `dacbdca` the final code `abdc` has d before c. Letters that cannot come back stay where they are, even when a smaller letter arrives. So this is a monotonic stack "where allowed": it pops to stay increasing, unless a pop would lose a letter.
- The stack **is** the answer. Many stack problems use the stack only as a helper; here what remains on it at the end is the output.
- This problem and "remove `k` digits to get the smallest number" share the same move: pop a bigger top when a smaller item comes, as long as you are allowed to. There the permission is "you still have deletions left"; here it is "the letter comes back later".
- The check `used[c]` replaces a count. We never need to know how many copies of `c` are on the stack, because there is never more than one.
- Each letter's **last** copy is a deadline: by then the letter must be in the code. The pop rule is "postpone a big letter, but never past its deadline".
- The first letter of the code is always the smallest letter whose first copy comes no later than the earliest deadline among all letters. In `banana` the earliest deadline is b's, at the very first position, and up to there only b itself is available, so the code starts with b. In `dacbdca` the earliest deadline is b's, and before it come d, a and c, so the code starts with the smallest of d, a, c, b: a. This gives a quick hand check of any answer.
- The proof that popping is right is an **exchange argument**: take any code that does something else, swap in our choice, and show the code does not get worse. Exchange arguments are the usual way to prove a greedy step, and this problem has three small ones: for popping, for not popping, and for skipping.

### Common mistakes

- Popping without the `last[top] > i` check: letters vanish (`dacbdca` gives `abc`).
- Not skipping letters already on the stack: letters appear twice (`banana` gives `baana`).
- Forgetting to set `used[top] = false` on a pop: the letter is then skipped when it comes back, and it is lost.
- Using `>=` instead of `>` in `top > c`: harmless here, because a used letter is skipped before the loop and the top can never equal `c`. Still, write `>` to say what you mean.
- Computing `last` inside the loop by searching the rest of the banner each time: correct but slow, because a letter that never comes back makes the search run to the end of the banner.
- Taking the smallest letter's first copy and hoping the rest fits: `banana` has no valid code that starts with a.

How sure can we be? A **stress test**: thousands of random banners of up to 12 letters from small alphabets (2 to 5 letters, so there are many copies and many choices), comparing the stack with the brute force. Both wrong turns 2 and 3 fail on the first few banners. Banners with 26 kinds of letters are less useful for this: most of them have long codes that look right at a glance, so check them with the brute force only when they are short.

Our anti tests add one more shape: the letters z, y, x, ..., b once each in falling order, followed by a long run of a's. Every letter there is at its deadline when it appears, so nothing can ever be popped, and the code is the falling alphabet. It checks that a solution does not pop a letter just because a smaller one arrives.

### Edge cases our tests check

One letter, two letters with no choice, a letter with a copy, all 26 letters once in falling order (nothing can be thrown out), a sorted banner, `cbacba`, a run of b's before a run of a's, a letter thrown out several times and kept at the end, falling twice, rising and falling pairs, many copies of a few letters, a repeated word, one letter repeated `2 · 10^5` times, all 26 letters forced in falling order at the start, `10^4` short banners, and long banners where trying every cut-out never finishes.

### Interview follow-ups

- "Largest code instead of smallest." Turn the comparison around: pop while the top is **smaller** than `c` and comes back later.
- "Keep each letter at most once, not exactly once." Then a letter can be dropped for good, so the smallest code is the empty one, and the smallest non-empty code is just the smallest letter. Read "exactly" and "at most" carefully: one word turns a real problem into a trivial one.
- "Smallest subsequence of length `m` (letters may repeat)." This is the "remove digits" problem: pop while the top is bigger and you can still afford to drop letters (`n − i` letters left are enough to fill `m`).
- "Uppercase letters and digits too." The method is the same; `last` and `used` grow to the size of the alphabet, for example 62.
- "Print the positions of the chosen letters." Push positions instead of letters, and compare `s[top]` with `c`.
- "How many letters of the banner are thrown away?" Exactly `n − k`, whatever the method: the code always has `k` letters. The interesting count is how many **pops** the stack makes; it is at most `n`, and on a falling banner like `zyx...` it is 0.
- "The banner is a stream: letters arrive one by one and you cannot store them." Then `last` is unknown, and the problem cannot be solved in one pass: whether to keep a big letter depends on whether it comes back. A good answer explains why some future knowledge is needed, here one extra pass.

**Reflection links a new idea to an old one: the lesson's stack popped every element that a newer one made useless, and here the same pop is allowed only when the popped letter is sure to come back, so a single pass with a deadline for each letter builds the smallest code, keeping big letters only as long as their last copy forces us to.**
