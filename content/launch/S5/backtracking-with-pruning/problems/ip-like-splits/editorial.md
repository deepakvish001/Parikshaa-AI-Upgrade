## Problem

**A ticket code is four numbers from 0 to 255 with no leading zeros, written with dots. The dots are lost. For each digit string of up to 16 digits, print every code it could have been, ordered by the lengths of the numbers from left to right (shorter first), and then the count. Write the backtracking `place(part, pos, ...)` with a length prune, and `findCodes(s)`.**

```text
Input     Output
1         1.0.20.3
10203     10.2.0.3
          2
```

`1.0.20.3` and `10.2.0.3` are the only ways. `1.02.0.3` has the number `02`, which is not allowed.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, do the arithmetic on the limits before you choose a method. Here a code has 4 numbers of 1 to 3 digits, so there are at most `3^4 = 81` ways to choose the lengths. A search that walks only over lengths is tiny. The danger is a method that walks over something bigger, such as every way to cut the string.

Let's break the statement into its **key parts**:

- A code has **exactly 4** numbers.
- Every digit is used, **in order**.
- Each number is **from 0 to 255**.
- **No leading zeros**: `0` is fine, `00`, `01`, `007` are not.
- We print **all** codes, ordered by **piece lengths**, shorter first, from the left.
- Then the **count**; if there is no code, only **`0`**.

Before any logic, let's write the shape of the two functions we will fill in:

```cpp
void place(int part, int pos, const string& s, vector<string>& cur, vector<string>& found) {
    // base case: part == 4, a code only if pos == n
    // prune: the digits left must fit the numbers left
    // try the lengths 1, 2, 3 for the next number: choose, explore, unchoose
}

vector<string> findCodes(const string& s) {
    // start with no numbers at position 0
}
```

We don't know every line yet. But the state is clear: how many numbers are placed (`part`), where the next one starts (`pos`), and the numbers themselves (`cur`).

### Questions about the input

- How long is `s`? **1 to 16 digits.**
- Can a string be too short or too long for any code? **Yes.** Fewer than 4 digits or more than 12 digits give no code.
- Can `s` contain zeros anywhere? **Yes**, including at the start.
- How many strings? **Up to 1000.**

### Questions about the output

- How many codes can one string have? **At most 19**, for 8 digits. For example `11111111` has 19 codes.
- Is the order fully decided? **Yes.** Two different codes of the same string have different lists of lengths, so "compare the lengths from the left" never ties.
- What if there is none? **Print `0`.**

### Questions about the search

- What does one step choose? **The length of the next number: 1, 2 or 3.**
- How deep is the search? **4 levels**, one per number, plus the base case: 5 frames.
- How many leaves at most? **`3^4 = 81`**, and 121 calls in all.
- Can we stop a branch before the base case? **Yes**: when the digits left cannot fit the numbers left, and when a piece is not a valid number.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = 10203   ->  1.0.20.3, 10.2.0.3   (count 2)
```

**Why this example?** It is the first sample. It has two zeros, and they decide everything: a `0` can only be a number on its own, so every piece that starts with `0` and is longer than one digit is out.

```text
s = 2560    ->  2.5.6.0   (count 1)
```

**Why this example?** `256` is just above the limit, and `25.6.0` or `2.56.0` have only 3 numbers. So the only code uses single digits. Strings like this one, full of 2, 5 and 6, are where a limit that is off by one shows up.

```text
s = 1111111111111   (13 digits)  ->  0
```

**Why this example?** Four numbers of at most 3 digits hold at most 12 digits. We can say `0` before trying a single piece. A program that does not know this still tries many cuts and throws them all away.

```text
s = 1202557  ->  1.20.25.57, 1.20.255.7, 1.202.5.57, 1.202.55.7, 12.0.25.57,
                 12.0.255.7, 120.2.5.57, 120.2.55.7, 120.25.5.7   (count 9)
```

**Why this example?** It is the ticket from the statement, and it shows the order on a longer list. The lengths of the first numbers go 1, 1, 1, 1, 2, 2, 3, 3, 3, and inside each group the second lengths grow, and so on. Notice that `12.0.25.57` is there but `1.2.0.2557` is not: the last number would have 4 digits.

We will use the first sample for the hand run: it has a leading-zero cut, a too-big piece, and both kinds of length prune.

Some observations:

- A code is decided by the **lengths** of its four numbers: once we know them, we know where the dots go.
- So the search has at most `3 · 3 · 3 · 3 = 81` leaves, and `1 + 3 + 9 + 27 + 81 = 121` calls, whatever the string.
- If we try the lengths **1, 2, 3 in that order** for each number, the codes come out in exactly the order the statement asks for.

### Brute force

A first idea that a learner coming from the earlier problems often writes: try every way to cut the string. Each of the `n - 1` gaps is cut or not, so there are `2^(n-1)` cuttings. Keep those with exactly 4 pieces, check the pieces, and sort.

```python
for mask in range(1 << (n - 1)):
    pieces = cut_at(s, mask)
    if len(pieces) == 4 and all(ok(p) for p in pieces):
        good.append(pieces)
good.sort(key=lambda p: [len(x) for x in p])
```

It is correct. But it looks at cuttings with 1, 2, 3, ..., 16 pieces only to throw away everything that does not have 4. For 16 digits there are `2^15 = 32768` cuttings, and **none** of them can work, because 16 digits are too many. On our test with 1000 strings of 13 to 16 digits it builds about 1.5 · 10^7 cuttings and runs for about 18 seconds in Python.

Our `brute.py` is a smaller brute force: three nested loops over the lengths of the first three numbers, the fourth number is the rest, and all four are checked at the end. It is correct and fast, but it does not prune and it does not use recursion.

### Optimal

**Step 1: choose a length, not a gap.** A code is 4 numbers, and each number has 1, 2 or 3 digits. So the natural choice at each step is "how long is the next number?". The state is `(part, pos)`: `part` numbers are placed, and the next one starts at `pos`.

- **Base case:** `part == 4`. If `pos == n`, every digit is used and `cur` is a code. If not, digits are left over, and it is not a code.
- **Choices:** the lengths `size = 1, 2, 3`. The piece is `s[pos .. pos + size - 1]`.
- **Choose, explore, unchoose:** append the piece to `cur`, call `place(part + 1, pos + size)`, pop it.

**Step 2: check each piece the moment it is cut.** Two rules, and both can use `break`, not just `continue`:

- If `size > 1` and the piece starts with `0`, stop the loop: a longer piece starts with the same `0`.
- If the piece is above 255, stop the loop: a longer piece is at least 10 times bigger.

This is the "check rules at every step" idea from the lesson. A bad piece never gets a subtree.

**Step 3: the length prune.** Look at a call with `left = 4 - part` numbers still to place and `rest = n - pos` digits left. Each number needs at least 1 digit and at most 3. So:

- if `rest < left`, there are not enough digits: some number would be empty;
- if `rest > 3 · left`, there are too many digits: some would be left over.

In both cases no code can come out of this call, and we return at once. This is a **bound** in the sense of the lesson: no rule is broken yet, but we can prove the branch is hopeless.

```python
def place(part, pos):
    if part == 4:
        if pos == len(s):
            found.append(".".join(cur))
        return
    left = 4 - part
    rest = len(s) - pos
    if rest < left or rest > 3 * left:
        return
    for size in range(1, 4):
        if pos + size > len(s):
            break
        piece = s[pos:pos + size]
        if size > 1 and piece[0] == "0":
            break
        if int(piece) > 255:
            break
        cur.append(piece)
        place(part + 1, pos + size)
        cur.pop()
```

How much does the prune save? On single strings:

| string | calls without the prune | calls with the prune |
|---|---|---|
| `1111111111111` (13 digits) | 121 | 1 |
| `111111111111` (12 digits) | 121 | 13 |
| `25525511135` | 71 | 19 |
| `10203` | 18 | 15 |

On our test with 1000 strings of 13 to 16 digits, the search makes 34059 calls without the prune and exactly 1000 with it: one call per string, which sees at once that the string is too long. A long string is where the prune shines; on a short string the piece checks already do most of the work.

> **Note:** Here even the unpruned search is small: at most 121 calls per string. The prune is still worth writing, because it is free and because it states a fact about the problem: a branch is dead as soon as the digits left cannot fit the numbers left. In bigger problems the same kind of bound is what makes a search pass.

**Why is the prune safe?** Suppose a code exists below the call `(part, pos)`. Then its remaining `left` numbers use exactly the `rest` digits, and each of them has 1 to 3 digits. Adding up, `left ≤ rest ≤ 3 · left`. So if the test fails, no code exists below this call, and returning loses nothing. The prune only removes empty subtrees, so the set of codes and their order do not change.

How many codes can a string have? A code is a choice of four lengths from `{1, 2, 3}` that add up to `n`, and the digits may still make some of them invalid. So the most a string of `n` digits can have is the number of such length choices:

| n | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|
| length choices | 1 | 4 | 10 | 16 | 19 | 16 | 10 | 4 | 1 |

They add up to 81, the number of leaves. The peak is 19 at 8 digits, and `11111111` reaches it, because every piece of ones is a valid number.

**Why does the output come out sorted?** Take two codes and look at the first number where their lengths differ. Up to there both follow the same path in the tree, so they are in the same call. That call tries `size = 1`, then 2, then 3, and finishes the whole subtree of a smaller size before it starts a bigger one. So the code with the shorter number at that place is found first. No sort is needed.

Let's run the search by hand on the first sample, `s = 10203`, `n = 5`. Each line shows a call and what it does:

```text
place(0, 0)  left 4, rest 5: fits
  "1" -> place(1, 1)  left 3, rest 4: fits
    "0" -> place(2, 2)  left 2, rest 3: fits      ("02" is cut: leading zero)
      "2"   -> place(3, 3)  left 1, rest 2: fits
        "0"  -> place(4, 4)  part 4 but pos 4 < 5: not a code
        "03" is cut: leading zero
      "20"  -> place(3, 4)  left 1, rest 1: fits
        "3"  -> place(4, 5)  found 1.0.20.3
      "203" -> place(3, 5)  left 1, rest 0: prune
  "10" -> place(1, 2)  left 3, rest 3: fits
    "2" -> place(2, 3)  left 2, rest 2: fits
      "0"  -> place(3, 4)  left 1, rest 1: fits
        "3"  -> place(4, 5)  found 10.2.0.3
      "03" is cut: leading zero
    "20" -> place(2, 4)  left 2, rest 1: prune
    "203" -> place(2, 5)  left 2, rest 0: prune
  "102" -> place(1, 3)  left 3, rest 2: prune
```

15 calls, 2 codes, 4 prunes. Notice where the prunes fire: after `1.0.203` nothing is left for the fourth number, and after `102` only 2 digits are left for 3 numbers.

Now part of the second sample, `25525511135` with `n = 11`, to see the value check at work:

```text
place(0, 0)  left 4, rest 11: fits
  "2"   -> place(1, 1)  left 3, rest 10 > 9: prune
  "25"  -> place(1, 2)  left 3, rest 9: fits
    "5"   -> place(2, 3)  left 2, rest 8 > 6: prune
    "52"  -> place(2, 4)  left 2, rest 7 > 6: prune
    "525" is above 255: break
  "255" -> place(1, 3)  left 3, rest 8: fits
    "2"   -> place(2, 4)  left 2, rest 7 > 6: prune
    "25"  -> place(2, 5)  left 2, rest 6: fits ... no code (511135 cannot make two numbers)
    "255" -> place(2, 6)  left 2, rest 5: fits ... finds 255.255.11.135 and 255.255.111.35
```

The prune fires right at the top: after `2` there are 10 digits left for 3 numbers, which is too many. And `525` stops its loop with `break`, because `5255` would be even bigger. The whole string takes 19 calls instead of 71.

Let's list the stack frames step by step at the moment the first code is found:

1. `place(0, 0)` has chosen `1`; its loop is at `size = 1`.
2. `place(1, 1)` has chosen `0`; its loop is at `size = 1`, and it will `break` before `size = 2` because `02` starts with 0.
3. `place(2, 2)` has chosen `20`; its loop is at `size = 2`. Earlier it tried `2`, whose subtree found nothing.
4. `place(3, 4)` has chosen `3`; its loop is at `size = 1`.
5. `place(4, 5)` is the base case: 4 numbers and `pos = 5 = n`. It saves `1.0.20.3`.

When frame 5 returns, frame 4 pops `3` and tries `size = 2`, but `pos + 2 > n`, so it stops. Frame 3 pops `20` and tries `203`. Each frame only undoes its own piece. That is the whole discipline of choose, explore, unchoose: a frame changes `cur` by one piece, and before it tries anything else it puts `cur` back exactly as it found it. If one frame forgot its pop, every code found after that would carry an extra piece.

Now the wrong turns. Each one is a real mistake.

**Wrong turn 1: no leading-zero check.** Without it, `00001` gives 4 codes (`0.0.0.01`, `0.0.00.1`, `0.00.0.1` and `00.0.0.1`) instead of none, and `10203` gives 4 codes instead of 2, with `1.02.0.3` and `1.0.2.03` added. Every string with a 0 that is not alone gets extra codes. **Lesson: "a number" has a format. Check the format, not only the value: `01` has the value 1, but it is not written like a number.**

**Wrong turn 2: the limit off by one.** A learner writes `if value > 256: break`. Every test without a 256 in it passes. On `256256256256` it prints one code instead of `0`, and on `2562561` it prints 9 codes instead of 4, such as `2.56.256.1` and `256.2.5.61`. **Lesson: test the exact border values: 255 must pass, 256 must fail.**

**Wrong turn 3: the last number is "the rest".** A learner thinks: "after three numbers, the fourth is whatever is left; I only need its length to be 1 to 3." So the fourth piece is never checked. `1111300` gives `1.1.1.300`, and `10000` gives `1.0.0.00`. **Lesson: when you special-case the last step, it must still pass every rule the other steps pass.**

**Wrong turn 3b: comparing as text.** A learner keeps the piece as a string and writes `piece <= "255"`. Text compares letter by letter. So `"26" <= "255"` is false, because the second letters `6` and `5` decide, and the valid number 26 is rejected. `"3" <= "255"` is false too. **Lesson: compare numbers as numbers. Turn the piece into an `int` first.**

**Wrong turn 4: all cuttings.** The brute force over `2^(n-1)` cuttings is correct, and on short strings it is fast enough. On 1000 strings of 13 to 16 digits it takes about 18 seconds. **Lesson: choose the search so that every leaf can be an answer. Here the leaves should be 4-number splits, not all cuttings.**

**Wrong turn 5: half a prune.** A learner writes only `if rest > 3 * left: return`. This is still correct: a branch with too few digits fails later, at the base case or when a piece cannot be cut. It only does more work. On `1111` the half prune makes 15 calls, the full prune 10. **Lesson: a missing prune never makes the answer wrong, only slower; a wrong prune makes it wrong. When in doubt, prove the prune first, then add it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `part == 4`, and does it check `pos == n`? Yes.
- Is the prune `rest < left or rest > 3 · left`? Yes.
- Are the lengths tried in the order 1, 2, 3? Yes, so the output is already sorted.
- Do both piece checks `break`? Yes: a leading zero, and a value above 255.
- Is the piece cut only when `pos + size ≤ n`? Yes.
- Does every append to `cur` have its pop? Yes.
- Do we print the count after the codes, and `0` when there are none? Yes.

[[code-tabs]]

A few details per language. Python and JavaScript keep `cur` as a list and join it with dots at the base case. C++ joins the four strings with `+`. Java keeps `cur` in an `ArrayDeque`, adds with `addLast`, removes with `removeLast`, and joins with `String.join`. In every language the value check runs on a piece of at most 3 digits, so `stoi`, `Integer.parseInt` and `Number` never see anything bigger than 999.

In C the pieces are not copied: `place` stores where each piece starts and how long it is, and builds the value digit by digit as `size` grows, so the check `value > 255` costs nothing. It prints a code the moment it finds it; the count comes after.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the codes it finds, and the branches the length prune stops at once.

[[visual:ticket-codes-dry-run]]

### What is the time complexity?

At most 121 calls per string, each doing a constant amount of work, so the time complexity is `O(1)` per string and `O(t)` in total, with a constant of at most 121 calls. With the prune a string of 13 or more digits costs 1 call. The brute force over cuttings is `O(2^(n-1) · n)` per string.

It helps to see the whole shape once. The tree for any string looks like this, before the checks cut it:

```text
place(0, 0)                         1 call
  sizes 1, 2, 3                     3 calls
    sizes 1, 2, 3 each              9 calls
      sizes 1, 2, 3 each            27 calls
        base cases                  81 calls
```

The value check and the zero check remove branches inside this shape, and the length prune removes whole levels when the string is far from 4 to 12 digits. For 1000 strings the worst case is 121000 calls, a fraction of a second even in Python; our reference takes about 20 milliseconds on the hardest test.

### What is the space complexity?

`O(1)` per string: at most 5 frames, the 4 pieces in `cur`, and at most 19 codes in `found`.

### Interesting observations

- The answer is decided by four small lengths. When the answer is decided by a few small choices, the search should be over those choices.
- The length prune works in both directions: too few digits and too many digits. Many learners write only one of them.
- Strings of 13 to 16 digits always have the answer `0`, and the prune finds that in one call. The statement allows them on purpose, so that a solution must know it.
- The recursion has a fixed depth of 4. This is the same shape as a loop nest of 4 loops, but written once, and the prune can stop it at any level.
- The checks run in a fixed order: first the length fits, then no leading zero, then the value. The cheap tests come first, and a piece that is too big is caught before any recursion starts below it.
- The answer does not depend on how we read the dots, only on where they go. That is why we can work with lengths and never build a code until the base case.
- `0.0.0.0` is the only code of `0000`, and `000000000000` has no code at all: every number must be a single `0`, so a code has exactly 4 digits when it is all zeros.

### How we checked it

We compared the reference with `brute.py` on many random strings: random digits, codes made from four real numbers, strings of `0`, `1` and `2` only (many zeros), strings of `2`, `5` and `6` only (many pieces near 255 and 256), and codes with a bad last piece. Both must print exactly the same lines. We also counted calls with and without the prune; the table above comes from those runs.

The wrong solutions were run on the same tests. The leading-zero version fails on strings like `10203` and `00001`, the 256 version on `256256256256` and on strings full of 2, 5 and 6, the version that does not check the last number on `1111300`, `10000` and a test of 1000 codes with a bad tail, and the all-cuttings version runs out of time on 1000 strings of 13 to 16 digits.

### Common mistakes

- Allowing `00`, `01` or `010`.
- Allowing `256`, or comparing the digits as text (`"30" > "255"` is true as text).
- Not checking the last number.
- Forgetting the base case check `pos == n`, so codes that do not use every digit are printed.
- Trying the lengths 3, 2, 1 (longest first), which prints the codes in the reverse order.
- Printing nothing instead of `0` when there is no code.

### Edge cases our tests check

1 to 3 digits; exactly 4 digits; `0000`; 12 zeros; 13 to 16 digits; `255255255255` and `256256256256`; `2560`; a last number of `00`, `01`, `256` or `300`; strings with many zeros; strings full of 2, 5 and 6; `1202557` with 9 codes; `11111111` with 19 codes, also 200 times in one test; and 1000 random strings at once.

### Interview follow-ups

- "Print the codes in dictionary order of the text instead." Surprise: it is the same order. Two codes of one string agree up to the first number whose length differs; there the shorter one already has a dot while the other has a digit, and a dot sorts before every digit. So sorting the texts gives exactly our list. The same holds for the values: at that first place the shorter piece is a prefix of the longer one, so it is also the smaller number. Three different ways to state the order, and they all agree, because there are no leading zeros.
- "Only count the codes." Drop `cur` and return the number of leaves that are codes. The search stays the same.
- "The code has `k` numbers, each from 0 to `M`." Then each number has 1 to `d` digits, where `d` is the number of digits of `M`. The prune becomes `rest < left` or `rest > d · left`, and the tree has at most `d^k` leaves.
- "Leading zeros are allowed." Then remove that check. The tree is the same, but more leaves become codes; `00001` would have 4.
- "Give each code a score and print the best one." Keep the best so far instead of the list; the search and the prune stay the same.
- "The dots may also be missing in the middle of a longer text, find all codes inside it." Try every start and end, and run the same search on each part.

**Reflection: count the leaves of your search before you write it. Here the right leaves are the 81 ways to choose four lengths, and the length prune removes even those that cannot fit; the wrong leaves are all `2^(n-1)` cuttings.**
