## Problem

**For each test, print YES and a string of `x` letters `a` and `y` letters `b` in which no 2 neighbours are equal, or print NO if no such string exists; any valid string is accepted.**

```
Input:
4
3 3
4 3
2 3
1 5

Output:
YES
ababab
YES
abababa
YES
babab
NO
```

3 and 3: `ababab` (and `bababa` is fine too). 4 and 3: the extra `a` goes at both ends, `abababa`. 2 and 3: now `b` has more copies, so it starts and ends, `babab`. 1 and 5: the 5 blue beads would need 4 beads of the other colour between them, and there is only 1. NO.

## Understand The Problem

Kavya makes bead strings at her family's shop in Jaipur. For 1 string she has `x` amber beads, written `a`, and `y` blue beads, written `b`. She must use every bead, in 1 straight line, and 2 beads of the same colour may never touch.

Let's read every rule.

- **"no 2 neighbours are equal".** Positions `i` and `i + 1` must hold different letters, for every `i`. The first and the last bead are not neighbours: the line is not a circle.
- **"exactly `x` letters `a` and `y` letters `b`".** All beads are used. `abab` is not an answer for `x = 3`, `y = 2`, even though it has no equal neighbours.
- **"any valid string is accepted".** A **checker** reads your string. It tests the length, the 2 counts and every pair of neighbours.
- **"YES or NO, in any letter case".** `yes`, `Yes` and `YES` are all fine. The string goes on the next line, only after YES.
- **`0 ≤ x, y ≤ 2·10^5`, `x + y ≥ 1`, sum of `x + y` at most `4·10^5`.** 1 count may be 0. A string can be 400000 letters long, so the way we build it matters, especially in Java.

Questions about the output:

- After NO, is there a second line? No. Only after YES.
- If both orders work (equal counts), which one? Either. We start with `a`.
- Can the string be 1 letter? Yes: `x = 0`, `y = 1` gives `b`. A single bead has no neighbour, so it breaks no rule.

How does the checker read your answer? For each test it reads 1 word. If the word, in capitals, is not `YES` or `NO`, the answer is wrong. If it is `NO` but a string exists, wrong; if it is `YES` but none exists, wrong. After `YES` it reads 1 more word, the string, and checks 3 things: its length is `x + y`, it has exactly `x` letters `a` and the rest are `b`, and no 2 neighbours are equal. So for `4 3`, `abababa` is accepted, and `ababab` (too short), `abababb` (wrong counts) and `aababab` (2 `a`s touch) are not.

> **Note:** When the output is YES plus an example, the work has 2 parts with 2 different proofs: when to say NO, and how to build the example. Do them separately.

## Coming Up With The Solution

### The first question to ask

This is a **YES/NO and direct construction** problem. The first question: **"What blocks a solution? Find the quantity that must be large enough, prove it is needed, then build an answer whenever it is."**

Here the blocker is easy to see. Take the letter with more copies, say `a`, with `x` copies. Between 2 consecutive `a`s in the string there must be at least 1 `b`, or the 2 `a`s would touch. There are `x − 1` gaps between consecutive `a`s, and each needs its own `b`. So `y ≥ x − 1`. The same argument for `b` gives `x ≥ y − 1`. Together: `|x − y| ≤ 1`.

### Small cases by hand

Let's list some pairs and try to build strings.

- `1 0`: `a`. YES.
- `2 0`: `aa`. The 2 `a`s touch. NO.
- `1 1`: `ab`. YES.
- `2 1`: `aba`. YES.
- `3 1`: `a?a?a` needs 2 `b`s, we have 1. NO.
- `2 2`: `abab`. YES.
- `0 2`: `bb`. NO.

**Example 1:** `x = 4`, `y = 3`.

**Why this example?** The counts differ by exactly 1. The letter with more copies must be at both ends: `abababa`. If we started with `b`, we would get `bababa` and then the last `a` would have nowhere to go.

**Example 2:** `x = 2`, `y = 3`.

**Why this example?** Same as Example 1, but now `b` has more copies. A program that always starts with `a` writes `ababa`: that has 3 `a`s and 2 `b`s, the wrong counts. The rule is "start with the letter that has more copies", not "start with `a`".

**Example 3:** `x = 0`, `y = 1`.

**Why this example?** It is the smallest YES, and it has only 1 letter. A program that thinks "a string with no equal neighbours must use both letters" says NO here. But 1 bead touches nothing.

**Example 4:** `x = 3`, `y = 1`.

**Why this example?** The difference is 2. The string would need the `a`s in 3 places separated by `b`s: `a b a ? a`. We have only 1 `b`, so 2 `a`s must touch. NO. This case is not in the samples, and it decides between the right rule and a tempting wrong one.

Edge cases, written before the code:

- 1 count is 0 and the other is 1: YES with 1 letter.
- 1 count is 0 and the other is 2 or more: NO.
- Equal counts: YES, either letter may start.
- A difference of exactly 1, in both directions: the bigger letter must start.
- A difference of exactly 2: NO, the closest NO.
- The longest strings, `x = y = 2·10^5`: 400000 letters to build quickly.

### The guess

- If `|x − y| ≥ 2`: NO.
- Otherwise: YES. Start with the letter that has more copies (with equal counts, either), and alternate.

### The proof

**NO side.** Suppose a valid string exists, and say `x ≥ y`. Look at the `x` positions that hold `a`, from left to right. Between 2 consecutive ones there is at least 1 position, and it cannot hold `a` (that would be a nearer `a`) and it cannot be empty, so it holds a `b`. Different gaps are different stretches of the string, so these `b`s are different. That gives at least `x − 1` letters `b`: `y ≥ x − 1`, so `x − y ≤ 1`. If `y ≥ x`, the same argument with the letters swapped gives `y − x ≤ 1`. So every valid string has `|x − y| ≤ 1`.

**YES side.** Suppose `|x − y| ≤ 1`, and call the letter with more copies `F` (first) and the other `S` (second); with equal counts, `F = a`. Write `F S F S ...` for `x + y` letters. Neighbours are always `F S` or `S F`, so no 2 are equal. Count the letters: positions 1, 3, 5, ... hold `F`, which is `ceil((x + y) / 2)` letters; positions 2, 4, ... hold `S`, which is `floor((x + y) / 2)` letters.

- If the counts are equal, `x + y` is even and both are `(x + y) / 2`. Correct.
- If `F` has 1 more, `x + y` is odd, and `F` gets `(x + y + 1) / 2`, which is exactly the bigger count. Correct.

So the alternating string has the right counts and no equal neighbours.

Let's walk the NO side on Example 4 with real positions. Say the string has length 4 and 3 `a`s. The `a`s sit at 3 of the positions 1, 2, 3, 4. Between the first and the second `a` there must be a `b`, and between the second and the third `a` there must be another `b`. So the 3 `a`s need positions like 1, 3, 5: but the string has only 4 positions, because there is only 1 `b`. Any placement puts 2 `a`s side by side. Both sides are proved, so the rule `|x − y| ≤ 1` is exact.

> **Note:** The NO proof here is a counting argument: "`k` objects of 1 kind need `k − 1` separators". It shows up again and again, in seating, scheduling and string problems.

### Brute force

For short strings, try every arrangement: choose which `x` of the `x + y` positions hold `a`, and check all neighbours.

```
for each set of x positions out of x + y:
    build the string; if no 2 neighbours are equal: print YES and it; stop
print NO
```

There are `C(x + y, x)` sets, which is 924 for `x = y = 6`, but about `10^120000` for `x = y = 2·10^5`. Only for testing.

### Optimal

```
if |x - y| > 1: print NO
else:
    first = 'a' if x >= y else 'b'; second = the other
    print YES
    print first, second, first, second, ... (x + y letters)
```

On sample 1: `3 3`: equal, start with `a`, 6 letters: `ababab`. `4 3`: `a` has more, 7 letters: `abababa`. `2 3`: `b` has more: `babab`. `1 5`: difference 4: NO.

Building the string is O(x + y), and printing it is the same. With the sum of `x + y` at most `4·10^5`, that is fast in every language, as long as the string is built in O(length), not O(length²).

### A wrong turn that fits the samples

Here is a tempting argument: "The extra letters can go at the ends. A string has 2 ends, so the bigger count may be up to 2 more than the smaller one." It sounds reasonable, and it matches every sample: `3 3`, `4 3`, `2 3` and `1 5` in sample 1, and `0 1`, `1 1` and `0 3` in sample 2. No sample has a difference of exactly 2, so "`|x − y| ≤ 2`" and "`|x − y| ≤ 1`" give the same answers on all of them.

**But this gives the wrong answer!** Take Example 4, `x = 3`, `y = 1`. The argument says YES, so it builds something like `abaa`: 2 `a`s touch at the end. The mistake is counting the ends twice: in `aba`, the 2 ends are already used by the `a` letters themselves. The `a`s sit at the ends; they do not need a separator there. The gaps are only between `a`s, and there are `x − 1` of them. Our `wrong-diff-two.py` follows this argument and fails the hidden tests with a difference of 2.

So the samples did not catch the error, and only the counting proof shows the limit is 1, not 2. This is the chapter's warning in miniature: a story that explains the samples is not a proof.

### Other wrong turns

**Always start with `a`.** The YES/NO rule is right, but the string is `abab...` every time. When `y = x + 1`, it puts `x + 1` letters `a` and `x` letters `b`, swapping the counts. Our `wrong-start-a.cpp` fails sample 1 on `2 3`.

**"Both letters must appear".** A program that says NO whenever `x = 0` or `y = 0` misses `0 1` and `1 0`, where a single letter is a fine answer. Our `wrong-needs-both.py` fails sample 2.

**Building the string by `s = s + c` in Java.** The answer is right, but each `+` creates a new `String` and copies all the old letters. For a string of length `L` that is about `L² / 2` copies: `8·10^10` for `L = 4·10^5`. Our `wrong-concat.java` ran for more than 12 seconds on such a test, against a limit of 2. Use 1 `StringBuilder` and `append`, as our reference does. In C++, `out += c` on a `std::string` is amortised O(1), so it is fine; `s = s + c` would copy the whole string each time, the same trap as in Java. In Python, building with `*` (`"ab" * k`) or `"".join` is O(length).

> **Note:** A loop that adds 1 character to an immutable string is quadratic. In Java and C#, and with `s = s + c` in C++, use a builder.

## Writing The Solution

Checks before typing:

- Is the test `|x − y| > 1` for NO (so a difference of 2 is NO)?
- Does the bigger count start?
- Does `x = 0, y = 1` print YES and `b`?
- Is the string built with a builder, in 1 output buffer?

[[code-tabs]]

The C++ code appends each letter to 1 output `string`. The Java code appends to 1 `StringBuilder`. The Python code makes the string with `(first + second) * (n // 2)` and adds the last letter when `n` is odd.

## Testing / Reflection

Let's watch the code on sample 1.

[[visual:bead-line-dry-run]]

The variable `d` is `x − y`, and the code only asks whether it lies between −1 and 1. For `3 3` the difference is 0, so the answer is YES with `ababab`. For `4 3` it is 1: `abababa`. For `2 3` it is −1, so `b` starts: `babab`. For `1 5` it is −4: NO.

Many strings can be right, so the test loop uses the checker:

```
for i in $(seq 1 300); do
  echo "$i 50 7 mixed" | python3 gen.py > t.in
  python3 reference.py < t.in > r.out
  python3 brute.py < t.in > b.out
  python3 checker.py t.in r.out r.out > /dev/null || { echo "reference bad on $i"; break; }
  python3 checker.py t.in r.out b.out > /dev/null || { echo "brute bad on $i"; break; }
done
```

The brute tries every arrangement, so when it says NO, no string exists; when it says YES, its string is often different from ours, and the checker accepts both.

How we tested it:

- Tests with a difference of exactly 2 catch the "2 ends" argument.
- Tests with `y = x + 1` catch "always start with `a`".
- Tests with 1 count equal to 0 catch "both letters must appear".
- 1 test with `x = y = 2·10^5` catches quadratic string building.

Hand checks:

- `1 0`: YES, `a`.
- `2 0`: NO, the 2 `a`s would touch.
- `5 6`: YES, `bababababab`: 11 letters, starting and ending with `b`.
- `5 7`: NO, a difference of 2.

**Time complexity:** O(x + y) per test, so O(sum of `x + y`) in total.

**Space complexity:** O(x + y) for the output.

Interesting observations:

- **The answer is forced.** With a difference of 1, the string is unique: the bigger letter at both ends. With equal counts there are exactly 2 strings, `abab...` and `baba...`.
- **Why is the string unique when the counts differ by 1?** Say `x = y + 1`. Any valid string alternates, because each letter is followed by the other one, so the string is fixed once its first letter is chosen. If it starts with `b`, then `b` fills the odd positions: that is `(x + y + 1) / 2 = x` places, but there are only `y = x − 1` letters `b`. So it must start with `a`, and the only valid string is `abab...a`. With equal counts both first letters work, so there are exactly 2 strings.
- **The ends are not extra slots.** They are where the bigger letter sits; the separators are only needed between its copies.
- **The checker makes "print any" honest.** It tests counts, length and neighbours, exactly the 3 rules.

Common mistakes:

- Allowing a difference of 2.
- Always starting with `a`.
- Saying NO when 1 count is 0.
- Quadratic string building in Java.

Related problems in this chapter: `build-yes-array` (a YES/NO bound proved by the cheapest answer, then a direct construction) and `parity-swap-sort` (a rule that limits which arrangements are reachable).

Interview follow-ups:

- **What if the beads form a circle?** Then the first and last are neighbours too, and the alternating string must have even length with equal counts: for 2 or more beads it is possible exactly when `x = y`. Prove it with the same gap count: in a circle, `x` letters `a` have `x` gaps between them, not `x − 1`, so `y ≥ x`, and in the same way `x ≥ y`.
- **What if there are 3 colours?** Possible exactly when the largest count is at most the sum of the other 2 plus 1. Build it greedily: always place the colour with the most remaining copies that is different from the last placed bead. For counts `3 1 1` that gives `a b a c a`, and for `4 1 1` it is impossible, because 4 copies need 3 separators and there are only 2.
- **What if 2 equal beads may touch, but never 3 in a row?** Then each `a` block has length 1 or 2, and `x` letters `a` need at least `ceil(x / 2) − 1` separators: possible when `x ≤ 2(y + 1)` and `y ≤ 2(x + 1)`.

**Revision card:** YES exactly when `|x − y| ≤ 1`: `k` copies of a letter need `k − 1` separators between them. Build: start with the bigger count, alternate. Traps: a difference of 2 (fits the samples), always starting with `a`, NO for `0 1`, `s = s + c` in Java.

**Every NO needs a reason that holds for all strings, and every YES needs a string you can check: the gap count gives the first, alternating gives the second.**
