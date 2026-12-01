## Problem

**For each code `s` of `n` digits, print the lexicographically smallest code you can get with at most 1 swap of 2 digits. Codes may start with 0.**

```
Input:
4
4
3141
5
12345
4
2121
1
7

Output:
1143
12345
1122
7
```

In `3141` the best move swaps the first digit with the last `1`. In `12345` no swap helps, so the code stays as it is. In `2121` the choice of which `1` to take decides the answer.

## Understand The Problem

### Reading the statement

This problem is easy once it is read correctly, and almost every wrong solution comes from 1 misread word. Let's go through the statement with a pen.

- **"lexicographically smallest".** The statement defines it: of 2 codes of the same length, the one with the smaller digit at the first position where they differ comes first. So `0999` comes before `1000`, because at position 1 the digit 0 is smaller than 1. Nothing after the first difference matters.
- **"The code is a label, not a number, so it may start with 0, and so may the new code."** This sentence is the trap. If you read "smallest" as "smallest number", you might think a number cannot start with 0 and refuse to move a 0 to the front. On `301` that gives `103`. The real answer is `031`. For codes of the same length, lexicographic order and numeric order are the same thing, but only when leading zeros are allowed. The statement allows them, so there is no special case at all.
- **"at most once".** 0 swaps is allowed. If the code is already the smallest, we print it unchanged. The misreading "exactly 1 swap" makes a program swap something anyway: on `12345` it prints `12354`.
- **"2 positions `i ≠ j`".** Any 2 positions, not only neighbours. A misreading "swap 2 adjacent digits" solves a different problem.
- **"`t` test cases", "the sum of `n` does not exceed `2·10^5`".** 1 test can have a code of 200000 digits. Trying every pair of positions is then about 2·10^10 swaps: far too slow. But sorting a copy of each code costs O(n log n) per test, and the sum over all tests is tiny.
- **"Print all `n` digits, leading zeros included."** Never read the code into an `int` or a `long long`. A code of 200000 digits does not fit, and a code like `031` would come out as `31`.

> **Note:** Whenever a statement says "lexicographically smallest", find the sentence that says what is allowed at the front: leading zeros, empty strings, or a fixed length. That sentence decides whether you need a special case.

Now in our own words. We get a string of digits. We may swap 2 of its characters once, or not at all. Among all strings we can reach, print the one that comes first in dictionary order.

Questions about the output:

- How many lines? `t`, 1 per test.
- Can the answer be missing? No. The code itself is always reachable (0 swaps).
- Is the answer unique? Yes. Several swaps may give the same string, but we print the string, not the swap.

## Coming Up With The Solution

We work examples first, list edge cases, then write a brute force, and then look for the observation that makes it fast.

**Example 1:** `3141` → `1143`.

**Why this example?** The first digit is not the smallest, so the front must change. The smallest digit is `1`, and it appears twice: at positions 2 and 4 (counting from 1). Swapping with position 2 gives `1341`. Swapping with position 4 gives `1143`. At position 2 the first one has `3` and the second has `1`, so `1143` wins. Taking the last copy put the big digit `3` at the very end, where it hurts least.

**Example 2:** `12345` → `12345`.

**Why this example?** The digits are already in order. Any swap of 2 different digits puts a bigger digit before a smaller one, so the code gets worse. "At most once" lets us do nothing, and that is the answer. A program that must swap prints `12354`, the best it can do with exactly 1 swap, and gets Wrong Answer.

**Example 3:** `301` → `031`.

**Why this example?** It is the leading-zero case. The smallest digit is 0, at position 2. Moving it to the front gives `031`, and the statement allows a code to start with 0. The "smallest number" reading moves the `1` instead and prints `103`. Both strings have 3 digits; `031` comes first because 0 < 1 at position 1.

**Example 4:** `2121` → `1122`.

**Why this example?** It is the cleanest test of "which copy". Taking the first `1` gives `1221`. Taking the last `1` gives `1122`. They first differ at position 2: `2` against `1`.

Edge cases, written down before any code:

- `n = 1`: no swap is possible; print the digit.
- All digits equal, like `000`: every swap changes nothing.
- Already sorted, like `0123` or `1122`: print unchanged.
- The wanted digit has many copies, like `900100`: the last 0 is at position 6, so the answer is `000109`.
- The first few digits are already right, like `1321`: the change happens at position 2, not at the front. The answer is `1123`.

### Brute force

Try everything the statement allows: the code itself, and every swap of 2 positions `i < j`. Keep the smallest string.

```
best = s
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        c = s with c[i] and c[j] swapped
        if c < best: best = c
print best
```

It is the definition, so it is correct. In Python the comparison `c < best` is exactly lexicographic order. But there are `n · (n − 1) / 2` swaps, and each one builds and compares a string of `n` characters: O(n^3). Even O(n^2) would be about 2·10^10 at `n = 200000`. We keep it as a checker for tiny tests.

### Optimal

Let's find the answer position by position, from the left, because the first position decides the order.

**Step 1: what is the best we could ever hope for?** With unlimited swaps we could sort the digits: `goal = sorted(s)` is the smallest string made of these digits. Our answer can never be smaller than `goal`.

**Step 2: the prefix that is already right.** Let `i` be the first position where `s[i] ≠ goal[i]`. Before `i`, `s` already equals `goal`, so those positions already hold the smallest possible digits. Changing any of them can only make the code worse or keep it the same. So the answer keeps `s[0..i−1]`.

If there is no such `i`, then `s` is sorted and is already the smallest string. We print it with 0 swaps.

**Step 3: position `i`.** The digits left from position `i` on are exactly the digits of `goal[i..]`, so the smallest of them is `goal[i]`, and `goal[i] < s[i]`. We want `goal[i]` at position `i`. It is somewhere to the right of `i`. Every swap that does this gives a code that, at position `i`, beats every code that does not. So we must swap `s[i]` with some position `j > i` where `s[j] = goal[i]`.

**Step 4: which `j`?** All these swaps give the same digits up to `j − 1`, except that position `j` now holds `s[i]`, which is bigger than `goal[i]`. Compare 2 choices `j1 < j2`. Up to `j1 − 1` they agree. At `j1`, the first choice has `s[i]` (big) and the second still has `goal[i]` (small). So the later `j` is better. The best is the **last** copy of `goal[i]`.

The whole algorithm:

```
goal = sorted(s)
i = first position with s[i] != goal[i]
if there is none: print s
else:
    j = last position with s[j] == goal[i]
    swap s[i], s[j]; print s
```

On `1321`: `goal = 1123`. Position 0 matches. At position 1, `3 ≠ 1`, so `i = 1` and we want `1`. The last `1` is at position 3. Swapping gives `1123`. On `554433`: `goal = 334455`, `i = 0`, we want `3`, and the last `3` is at position 5. The answer is `354435`.

Let's do 1 longer example fully, because it shows every step at once. Take `900100`. Sorted, the digits give `goal = 000019`. At index 0 the code has `9` and `goal` has `0`, so `i = 0` and we want a `0`. There are 4 copies of `0`, at indices 1, 2, 4 and 5. The 4 possible swaps give:

```
swap with index 1: 090100
swap with index 2: 009100
swap with index 4: 000190
swap with index 5: 000109
```

Each later choice keeps 1 more small `0` before the `9`, so each one beats the one before it. The last copy, index 5, gives `000109`, and that is the answer. Notice that the brute force would try 15 swaps here, and 11 of them do not even put a `0` at the front.

**Cost.** Sorting is O(n log n). With only 10 possible digits, a counting sort makes it O(n): count each digit, then write the digits out in order. Our C code does that. The 2 scans are O(n). In total O(n) or O(n log n) per test, and the sum of `n` is at most 200000.

**Wrong turn 1: take the first copy.** It feels natural to scan right from `i` and stop at the first digit equal to `goal[i]`. **But this gives the wrong answer!** On `2121` it swaps positions 0 and 1 and prints `1221`. The correct answer `1122` keeps the small `1` at position 1 and sends the `2` to the end. Our Java version with the first copy prints `1341` on `3141` and `090100` on `900100`, both wrong.

**Wrong turn 2: no leading zero.** The program treats the code as a number and puts the smallest non-zero digit at the front. On `301` it prints `103`. On `100` it prints `100` unchanged, while the answer is `001`. This is purely a reading mistake: the algorithm is fine, the rule it obeys is not in the statement.

> **Note:** "Lexicographically smallest" and "smallest number" agree for strings of equal length only when leading zeros are allowed. If a statement forbids them, the front digit needs its own rule. If it allows them, as here, adding such a rule is a bug.

**Wrong turn 3: exactly 1 swap.** The program does a swap even when `s` is already sorted. On `12345` it prints `12354`. Note that a smarter "exactly 1 swap" program would swap 2 equal digits when it can, and print `1122` unchanged; it only fails when all digits are different. Our tests have both kinds, and many sorted codes with distinct last digits.

**Wrong turn 4: only look at the front.** "Put the smallest digit first" is not enough. On `1321` the front is already the smallest digit, and such a program prints `1321`. The answer is `1123`. The first position that differs from `goal` can be anywhere.

**Wrong turn 5: read the code as a number.** In C++ `cin >> x` into a `long long` breaks at 20 digits and loses every leading zero. Read a `string`.

**C++.** `string s; cin >> n >> s;` then `string goal = s; sort(goal.begin(), goal.end());`. Characters `'0'` to `'9'` sort in the right order because their codes are consecutive. `swap(s[i], s[j])` works on characters.

**Java.** `char[] s = next().toCharArray();` and `Arrays.sort` on a copy. Strings in Java cannot change, so work on a `char[]` and append it to a `StringBuilder` for the output.

**Python and JavaScript.** Turn the code into a list of characters, because strings cannot be changed in place, and join it back at the end.

## Writing The Solution

Checks before typing:

- Is the code read as a string, never as a number?
- Is `goal` computed again for every test?
- When `s` equals `goal`, does the program print `s` unchanged?
- Does the search for `j` start from the right end?
- Are all `n` digits printed, including leading zeros?

[[code-tabs]]

The C++ code sorts a copy of `s`, walks `i` while `s[i] == goal[i]`, then walks `j` down from `n − 1` to the last copy of `goal[i]` and swaps. The Java code does the same on `char[]` arrays. The Python code uses a list of characters and `"".join` at the end. Every program adds 1 line per test to 1 output buffer.

## Testing / Reflection

Let's watch the code on sample 1: the codes `3141`, `12345`, `2121` and `7`.

[[visual:one-swap-dry-run]]

For `3141`, `goal` is `1134`. Position 0 already differs, so no `match` step happens: we want `1`, and the last `1` is at index 3. The swap gives `1143`. For `12345`, every position matches `goal`, `i` walks to 5, and nothing is swapped. For `2121`, `goal` is `1122`, the first difference is at index 0, the last `1` is at index 3, and we get `1122`. For `7`, the only position matches, and `7` is printed.

Before submitting, run the samples and compare every character, leading zeros included. Then the edge cases by hand:

- `000`: `goal = 000`, no difference, prints `000`.
- `1000`: `goal = 0001`, `i = 0`, we want 0, the last 0 is at index 3, so `0001`.
- `9876543210`: `i = 0`, we want 0, it is at index 9: `0876543219`.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 4 8 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Each input has 4 codes of 8 digits from `0` to `2`. With only 3 different digits, the wanted digit almost always has several copies, so "which copy" is tested again and again. The reference agreed with the brute force on all 300. The first-copy version failed on the first seed.

> **Note:** For a string problem, a stress test with a tiny alphabet finds bugs much faster than one with all 10 digits. Repeated characters are where "first" and "last" start to differ.

**Time complexity:** O(n log n) per test with a sort, O(n) with a counting sort; O(sum of n) over the whole input either way, up to small factors.

**Space complexity:** O(n) for the copy `goal`.

Interesting observations:

- **The sorted string is the target.** "Smallest with swaps" problems often start by asking what the smallest string with unlimited swaps is, and then how close 1 swap gets.
- **The first difference is the only place to act.** Before it, nothing can improve; after it, nothing matters as much.
- **Last copy, not first.** The digit that leaves position `i` is big, so it should land as far right as possible.
- **"At most" includes 0.** Whenever a statement says "at most `k`" operations, check the case where 0 operations is best.

What verdict does each wrong program get? All 3 get Wrong Answer, but on different tests, which is why the tests mix all the cases. The first-copy program fails sample 1 (`3141` and `2121`). The "exactly 1 swap" program fails sample 1 too (`12345`). The "no leading zero" program passes sample 1 and fails sample 2 (`301`). A program that read the code into a `long long` would fail sample 2 as well, because `000` would print as `0`.

How we tested it:

- The brute force checked every small test, many of them with only the digits 0, 1 and 2.
- Codes with a non-zero first digit and many zeros catch the "no leading zero" reading.
- Sorted codes with different last digits catch "exactly 1 swap".
- Codes of 200000 digits check the speed and that the code is never read as a number.

Common mistakes:

- Swapping with the first copy of the wanted digit.
- Forbidding a leading zero that the statement allows.
- Swapping when no swap helps.
- Reading the code into an integer type.

Related problems in this chapter: `non-decreasing-fix` (another "fix the first place where the order breaks" problem) and `yes-in-any-case` (another output rule that is easy to over-think).

Interview follow-ups:

- **What if the largest code is wanted?** Sort `goal` in falling order, and take the last copy again, for the same reason: the small digit that leaves position `i` should land as far right as possible.
- **What if leading zeros were forbidden?** Then position 0 must hold the smallest non-zero digit, and the rest of the rule stays the same from position 1 on. That is exactly the program from wrong turn 2: right for that statement, wrong for this one.
- **What if `k` swaps are allowed?** Repeat the step: each swap fixes the next position where `s` differs from `goal`, again with the last copy of the wanted digit.

**Revision card:** `goal = sorted(s)`; find the first `i` with `s[i] ≠ goal[i]`; if none, print `s`; else swap `s[i]` with the last `j` where `s[j] = goal[i]`. Leading zeros allowed, at most 1 swap means 0 is fine, never read the code as a number.

**Compare with the sorted code, fix the first difference with the last copy of the wanted digit, and remember that "at most once" includes doing nothing.**
