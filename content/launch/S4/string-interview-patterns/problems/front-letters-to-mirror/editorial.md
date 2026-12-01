## Problem

**Given a boat name `s` of `n` lowercase letters, add the fewest letters at the front so that the whole new name is a mirror (it reads the same from both ends). Print how many letters you added and the new name.**

```
Input:
10
nitinkumar

Output:
5
ramuknitinkumar
```

The name starts with `nitin`, which is already a mirror. Only `kumar` sticks out, so its 5 letters are added in front in reverse order, `ramuk`. The new name `ramuknitinkumar` reads the same both ways. No 4 letters in front can do it.

## Understand The Problem

Let's not jump to the code. The words that decide everything here are **at the front**, **fewest** and **the new name**.

- We may only **add** letters, and only **at the front** (the left end). We may not change, remove or move the letters of `s`, and we may not add at the back or in the middle. The new name is `x + s` for some added string `x`.
- The new name must be a **mirror**: the same from left to right and from right to left.
- We want the **fewest** added letters, `k = |x|`, and we print `k` and the new name.

> **Note:** In an interview, ask "may I add letters only at the front, or anywhere?" Adding anywhere, with the fewest insertions, is a different problem that needs dynamic programming over `(i, j)`. Adding only at the front has a short, clean answer. 1 question picks the right problem.

Before we know the solution, we know its shape:

```
read n and s -> find how much of s can stay "as is" at the start of the mirror -> x = the rest of s, reversed -> print |x| and x + s
```

### Questions about the input

- How long is the name? **From 1 to 5000 letters.** It is never empty.
- Which characters? **Only `a` to `z`,** no spaces, so the name is 1 token.
- Can the name already be a mirror? **Yes.** Then nothing is added: `k = 0`.
- Can the name have just 1 letter? **Yes.** A single letter is a mirror, so `k = 0` and the new name is that letter.
- Can the name have no mirror start longer than 1 letter, like `abcd`? **Yes.** Then `k = n - 1`, the most possible.

### Questions about the output

- Is there always an answer? **Yes.** Adding the last `n - 1` letters in reverse always works: `dcb + abcd = dcbabcd`. So `k ≤ n - 1`.
- How long is the new name? **`n + k` letters, at most `2n - 1 = 9999`.**
- **Is the new name unique?** Yes, and here is why. The new name `x + s` has `n + k` letters and ends with `s`. In a mirror, the first `k` letters are the last `k` letters reversed. The last `k` letters are the last `k` letters of `s`. So `x` must be exactly the last `k` letters of `s`, reversed. Once `k` is fixed, the new name is fixed. So we only need the smallest `k`.

That last point is the key to the whole problem.

**A picture that helps.** Write the new name on a strip of paper and fold it at its centre so the 2 halves lie on top of each other. In a mirror, every letter lands on an equal letter. The original name `s` fills the right end of the strip, and the added letters fill the left end. The fold line falls somewhere inside `s`, near its start: the letters of `s` left of the fold land on other letters of `s`, and the letters of `s` far to the right land on the added letters. So a piece at the start of `s` must fold onto itself, which means it is a mirror, and the rest of `s` is copied, reversed, into the added part. Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's try some names by hand.

**Example 1:** `nitinkumar` → `5`, `ramuknitinkumar`.

**Why this example?** It is the general case: a mirror at the start (`nitin`), then letters that are not part of any mirror. It shows that the length of the mirror at the start decides the answer: `10 - 5 = 5`.

**Example 2:** `radar` → `0`, `radar`.

**Why this example?** The name is already a mirror, so nothing is added and the second line is the name itself. A solution that assumes "at least 1 letter must be added" fails here.

**Example 3:** `abcd` → `3`, `dcbabcd`.

**Why this example?** No start longer than 1 letter is a mirror, so 3 letters are added, the most possible. The single letter `a` becomes the middle of the new name.

**Example 4:** `abaab` → `2`, `baabaab`.

**Why this example?** The mirror at the start, `aba`, is not the only mirror in the name: `baab` (index 1 to 4) is a longer mirror, but it does not start at index 0, so it does not help. Only mirrors that **start at index 0** count.

Let's start from index 0 and work out Example 1 by hand. The name is `n i t i n k u m a r`. Suppose we add `k` letters. Then the new name has `10 + k` letters and ends with the whole of `s`. Where do the letters of `s` sit in the mirror?

- With `k = 0`, the new name is `nitinkumar` itself. Its first letter `n` must equal its last letter `r`. They differ. No good.
- With `k = 1`, the added letter is `r` (the last letter reversed): `rnitinkumar`. Now check the letters of `s` that are not matched against the added part. The new name has 11 letters; the added `r` pairs with the last `r`. The rest, `nitinkuma`, must be a mirror on its own. `n` and `a` differ. No good.
- With `k = 2`: the added part `ar` pairs with the last 2 letters, and `nitinkum` must be a mirror. `n` and `m` differ.
- With `k = 3`: `nitinku` must be a mirror. `n` and `u` differ.
- With `k = 4`: `nitink` must be a mirror. `n` and `k` differ.
- With `k = 5`: `nitin` must be a mirror. It is!

So `k = 5`, and the added part is the last 5 letters reversed: `ramuk`.

Observations:

- **Adding `k` letters works exactly when the first `n - k` letters of `s` form a mirror.** The added part pairs with the last `k` letters of `s`; what is left in the middle of the new name is the start of `s`, and it must mirror itself.
- **So the fewest letters means the longest mirror start.** If `p` is the length of the longest prefix of `s` that is a mirror, then `k = n - p`.
- **`p` is at least 1,** because a single letter is a mirror. So `k ≤ n - 1`, as we saw.
- **The added letters are `s[p..n - 1]` reversed,** and the new name is `reverse(s[p..n - 1]) + s`.

Let's prove the first observation properly, because the whole solution stands on it. Let the new name be `F = x + s` with `|x| = k`, so `F` has `n + k` letters. `F` is a mirror means `F[i] = F[n + k - 1 - i]` for every `i`. Look at the block `F[k .. n - 1]`, which is `s[0 .. n - k - 1]`, the first `n - k` letters of `s`. The mirror partner of position `k + j` is `n - 1 - j`, and for `j` from 0 to `n - k - 1` that runs from `n - 1` down to `k`: the block maps onto itself. So if `F` is a mirror, the first `n - k` letters of `s` form a mirror. And the other way: if `s[0 .. n - k - 1]` is a mirror, put `x = reverse(s[n - k .. n - 1])`. Then `F = reverse(R) + P + R` where `P` is the mirror start and `R` the rest, and that reads the same both ways.

**A wrong turn first.** "Make it a mirror by adding letters" sounds like it is about the end of the name, so someone finds the longest mirror at the **end** of `s` and adds the start, reversed, at the **back**. On `nitinkumar`, the longest mirror at the end is just `r`, so this adds 9 letters at the back: `nitinkumaramuknitin`. **But this gives the wrong answer!** That name is a mirror, but the letters were added at the wrong end, and the count is 9 instead of 5. **Lesson: the side where you may add letters decides which mirror you need. Adding at the front keeps the start of `s` in the middle, so you need the longest mirror at the start.**

**A second wrong turn.** Someone knows they need "a mirror prefix" and checks the prefixes from short to long, stopping at the first one that is a mirror. But a single letter is always a mirror, so the search stops at once with `p = 1` and adds `n - 1` letters, every time. On `nitinkumar` it prints 9. **But this gives the wrong answer!** We want the **longest** mirror prefix. **Lesson: when you search for the largest thing with a property, search from the largest end and stop at the first hit, or search everything and keep the maximum. Stopping at the first hit from the small end finds the smallest.**

### Brute force

The plain way tries `k = 0, 1, 2, ...` and builds the whole new name each time. For each `k` there is only 1 candidate (the last `k` letters reversed, in front), so:

```
for k = 0 .. n - 1:
    name = reverse(s[n - k .. n - 1]) + s
    if name == reverse(name): print k, name; stop
```

It is clearly correct: it tries the counts in increasing order, and for each count it tries the only possible name.

How slow is it? For each `k` it builds and reverses a string of `n + k` letters: about `2(n + k)` steps. In the worst case (`abcd...`, where `k = n - 1`) the total is about `3n²`, which is `7.5 · 10^7` simple steps for `n = 5000`. **That is not too slow.** In C++ or Java it runs in well under a second, and even in Python, where comparing strings runs in C, it is fast.

So this problem has no slow idea that the tests can punish at `n ≤ 5000`: the brute force is already O(n²), the same order as the solution below. We still do better in 2 ways that matter. First, the brute force copies 2 strings for every `k`, while the solution below copies nothing until the end and stops each check at the first mismatch. Second, the solution makes the real structure, "the longest mirror prefix", explicit, and that is the idea you need when `n` grows to `10^6` and O(n²) is no longer fine (see the follow-ups).

### Optimal

**Find the longest mirror prefix by checking the prefix lengths from the longest down.**

```
p = 1
for L = n down to 1:
    if s[0 .. L - 1] is a mirror: p = L; stop
k = n - p
print k, reverse(s[p .. n - 1]) + s
```

Each check uses 2 pointers: `a = 0`, `b = L - 1`, move them inward while `s[a] == s[b]`, and the prefix is a mirror when they meet or cross. The first length that passes is the largest, so we stop there. The loop always stops by `L = 1` at the latest, because 1 letter is a mirror.

Let's walk Example 1, `nitinkumar`:

| L | prefix | first pair | mirror? |
|---|---|---|---|
| 10 | `nitinkumar` | `n` / `r` | no |
| 9 | `nitinkuma` | `n` / `a` | no |
| 8 | `nitinkum` | `n` / `m` | no |
| 7 | `nitinku` | `n` / `u` | no |
| 6 | `nitink` | `n` / `k` | no |
| 5 | `nitin` | `n` / `n`, `i` / `i`, then the middle | yes |

So `p = 5`, `k = 10 - 5 = 5`, and the added part is `s[5..9] = kumar` reversed, `ramuk`. The output is `5` and `ramuknitinkumar`, as in the hand run. Notice how cheap the failed checks are: each stops at its first pair.

Example 4, `abaab`, checks `abaab` (`a` / `b`, no), `abaa` (`a` / `a`, then `b` / `a`, no), `aba` (yes). So `p = 3`, `k = 2`, and the new name is `ba + abaab = baabaab`. The longer mirror `baab` inside the name is never looked at, which is right, because it does not start at index 0.

A name where a check walks deep: `aaabaaaa` (8 letters). The check of all 8 letters compares `a` / `a`, `a` / `a`, `a` / `a` and then `b` / `a` at the 4th pair, and only then fails. The check of 7 letters, `aaabaaa`, walks to the middle `b` and passes. So `p = 7`, `k = 1`, and the new name is `a + aaabaaaa = aaaabaaaa`. Names like this, with a long run of equal letters broken by 1 different letter, are the ones that make the checks expensive, and the large tests use them.

**How much work is this in the worst case?** A check of length `L` costs at most `L / 2` pairs, so all checks together cost at most `n² / 4`, about `6.25 · 10^6` pair comparisons for `n = 5000`. Most real names are far cheaper, because a failed check usually stops at the first pair. The expensive names are those whose long prefixes are "almost mirrors", like `aaaabaaaaaaa...`, where many checks walk deep before they fail. The tests include such names.

> **Note:** The C++ line `string front(s.rbegin(), s.rbegin() + (n - p))` builds the reversed tail in 1 step: `rbegin()` walks the string from its last letter backwards, and `n - p` letters from there are exactly `s[p..n - 1]` reversed. In Java, a `StringBuilder` and a loop from `n - 1` down to `p` does the same.

**C++.**

```cpp
bool mirrorPrefix(const string& s, int len) {
    int a = 0, b = len - 1;
    while (a < b && s[a] == s[b]) { a++; b--; }
    return a >= b;
}

// in main:
int p = 1;
for (int L = n; L >= 1; L--) {
    if (mirrorPrefix(s, L)) { p = L; break; }
}
string front(s.rbegin(), s.rbegin() + (n - p));
cout << n - p << '\n' << front << s << '\n';
```

The helper is not called `reverse` or `count`: those are names of standard functions, and using them for your own helper can clash. `const string&` passes the name without copying it on every call.

**Java.**

```java
static boolean mirrorPrefix(char[] s, int len) {
    int a = 0, b = len - 1;
    while (a < b && s[a] == s[b]) { a++; b--; }
    return a >= b;
}

// in main:
int p = 1;
for (int L = n; L >= 1; L--) {
    if (mirrorPrefix(s, L)) { p = L; break; }
}
StringBuilder out = new StringBuilder();
out.append(n - p).append('\n');
for (int i = n - 1; i >= p; i--) out.append(s[i]);
out.append(s).append('\n');
```

`out.append(s)` with a `char[]` appends its letters, not an object address. That is a Java detail worth knowing: `append(char[])` exists, while printing a `char[]` with `+` inside a string gives something like `[C@1b6d3586`.

**A Python note.** The Python reference checks a prefix with `s[:L] == s[:L][::-1]`. That copies the prefix twice, but the copying and the comparison run in C, so even `n = 5000` checks of up to 5000 letters take a fraction of a second. A Python loop with 2 pointers would also pass here, because the total number of pairs is at most about `6.25 · 10^6`.

**Complexity boxes.** The checks cost O(n²) in the worst case, the output costs O(n), and the extra space is O(n) for the output. Can we do better? Yes: the longest mirror prefix of `s` is the longest prefix of `s` that equals a suffix of `reverse(s)`, and the KMP prefix function of `s + "#" + reverse(s)` finds that in O(n). Hashing works too. For `n ≤ 5000` the direct check is enough, and it is the idea the faster methods speed up.

## Writing The Solution

If "fewest letters = n − (longest mirror prefix)" is clear, the code is short. Sanity checks first:

- Does the loop go from `L = n` **down** to 1 and stop at the first mirror?
- Does it include `L = n`, so a name that is already a mirror gets `k = 0`?
- Is the check from both ends of the **prefix**, `0` and `L - 1`, not of the whole name?
- Is the added part `s[p..n - 1]` reversed, not `s[0..p - 1]` and not the whole name?
- Is the new name the added part **followed by** the whole of `s`?
- Is the first output line `n - p`, the number of added letters, not `p`?

**Check your own output.** 3 quick tests catch almost every bug in this problem, and they need no expected answer: the new name has exactly `n + k` letters; it **ends with** `s` (so nothing was changed or added at the back); and it reads the same reversed. A 4th test needs a second method: the brute force must find the same `k`. When you practise, write these 4 checks as a tiny script and run it on random names of 2 or 3 letters. Each wrong idea in this editorial fails at least 1 of the checks within a few tries.

**About reading and printing.** The name is 1 token, so the usual fast readers work. The second output line has up to 9999 letters; build it in 1 string (C++ `string`, Java `StringBuilder`, C buffer, Python and JavaScript join) and print it once.

[[code-tabs]]

The C++ and Java code match: a 2-pointer helper, a loop from the longest prefix down, and the reversed tail written in front of the name. The C version fills 1 buffer of `2n + 2` bytes with the reversed tail and then the name. JavaScript reverses the tail with `split("").reverse().join("")`, which is fine for letters `a` to `z`.

## Testing / Reflection

Let's run the code on Sample 1, `nitinkumar`. We watch each prefix length that is tried, from 10 down, until the first mirror.

[[visual:front-mirror-dry-run]]

The prefixes of 10, 9, 8, 7 and 6 letters fail at their first pair. The prefix `nitin` of 5 letters is a mirror, so 5 letters, `ramuk`, go in front.

**Time complexity:** O(n²) in the worst case for the checks, about `n² / 4 = 6.25 · 10^6` pair comparisons for `n = 5000`, plus O(n) to build the output. **Space complexity:** O(n) for the new name.

Interesting observations:

- **The side you may add on decides the mirror you need.** Adding at the front keeps the start of `s` in the middle of the new name, so the longest mirror **prefix** matters. Adding at the back would need the longest mirror **suffix**.
- **Fewest additions = longest part that can stay as it is.** Many "fewest operations" problems turn into "longest piece that is already good".
- **The answer is unique.** Once `k` is fixed, the added letters are forced, so there is no tie rule to worry about.
- **Search from the big end for the biggest.** Going from `L = n` down and stopping at the first mirror gives the longest in 1 pass.
- **Not every problem has a slow brute force.** Here the obvious brute force is already O(n²); the gain is clarity and a clean path to O(n) methods.

How we tested it:

- The brute force, trying `k = 0, 1, 2, ...`, checked every small test.
- Names that are already mirrors (`radar`, 1 letter repeated) catch starting the loop at `n - 1`.
- Names with a long mirror at the end and a short one at the start catch adding at the back.
- Almost every test has a mirror prefix longer than 1 letter, which catches searching from the short end.
- Names like `abcd...` with no mirror start longer than 1 letter give the largest `k` and the longest output, 9999 letters.
- Names like `aaaa...ab` and `aaaabaaaa...` make the checks walk deep before they fail.

**Why there is no time-limit test.** Practice problems at this level usually have a test where a slow solution runs out of time. Here we could not build a fair one: the natural brute force is O(n²) like the solution, and at `n ≤ 5000` both finish in a few milliseconds in C++. Raising `n` far enough to separate them would need the O(n) methods from the follow-ups, which this chapter does not teach yet. So the tests aim at wrong answers instead: 3 different wrong ideas, each caught.

Common mistakes:

- Adding at the back, or using the longest mirror suffix.
- Searching the prefix lengths from 1 up and stopping at the first mirror, which is always 1 letter.
- Starting the loop at `n - 1` and never trying the whole name.
- Reversing the wrong part: the added letters are the **tail** `s[p..n - 1]` reversed.
- Printing `p` instead of `n - p` on the first line.

Related problems in this chapter: `longest-mirror-chant` (the longest mirror piece anywhere, by expanding around every middle), `mirror-pieces-count` (how many mirror pieces there are) and `distinct-mirror-words` (how many different-looking mirror pieces there are).

Interview follow-ups:

- **What if `n` is up to `10^6`?** Build `t = s + "#" + reverse(s)` and its KMP prefix function. The last value is the length of the longest prefix of `s` that equals a suffix of `reverse(s)`, which is exactly the longest mirror prefix. O(n) time. Why does it work? A prefix of `s` of length `L` is a mirror exactly when it equals the reverse of itself, and the reverse of that prefix is the last `L` letters of `reverse(s)`. So we want the longest prefix of `s` that is also a suffix of `reverse(s)`, and "longest prefix that is also a suffix" is exactly what the prefix function computes. The `#` stops a match from running across the joint.
- **What if letters may be added only at the back?** Find the longest mirror suffix instead, and add the head reversed at the back. It is the same problem on `reverse(s)`.
- **What if letters may be inserted anywhere?** The fewest insertions is `n` minus the longest mirror **subsequence**, found by dynamic programming over `(i, j)` in O(n²).
- **What if each added letter has a cost, and you may add at either end?** Compare the 2 options: the front plan (cost of the reversed tail) and the back plan (cost of the reversed head), and pick the cheaper.
- **What if they also want the new name to be as small as possible in dictionary order?** There is nothing to choose: for the smallest `k` the added letters are forced, so the name is already unique. Saying this, with the short proof, is a good answer in itself.
- **What if there are many names to fix?** Each is independent; with a total length limit, the O(n) method keeps the whole job linear.

**Revision card:** new name = `x + s` is a mirror exactly when the first `n - |x|` letters of `s` are a mirror; so find the longest mirror prefix `p` (check `L = n` down, stop at the first mirror), add `s[p..n - 1]` reversed in front, `k = n - p`; unique answer; O(n²) here, O(n) with KMP on `s + "#" + reverse(s)`.

**When a problem asks for the fewest additions, ask which part of the input can stay exactly as it is: the answer is the rest, and the part that stays is usually the "longest good piece" you already know how to find.**
