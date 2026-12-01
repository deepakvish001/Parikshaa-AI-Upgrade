## Problem

**Cut a string of up to 60 digits into at least 3 numbers, with no leading zeros, so that every number from the third on is the sum of the two before it. Print `YES` and the cut with the shortest first number (then the shortest second), or `NO`. Write the recursion `follows(a, b, pos, ...)` and the function `findSplit(s)`.**

```text
Input      Output
1          YES
1121315    11+2+13+15
```

`11 + 2 = 13` and `2 + 13 = 15`, and every digit is used.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, look for the choices that are **really** choices. A search over "where to cut" sounds like `2^(n-1)` options. But some cuts are decided by the rules before you even look at them. Finding those forced steps is the main idea of this problem.

Let's break the statement into its **key parts**:

- We cut `s` into pieces, **in order**, using **every digit**.
- There must be **at least 3** numbers.
- From the third number on, each number **equals the sum of the two before it**.
- **No leading zeros**: `0` is a number, `05` is not.
- The numbers can have up to **30 digits**: they do not fit in 64 bits.
- If several cuts work, the **shortest first number** wins, then the **shortest second number**.

Before any logic, let's write the shape of the two functions we will fill in:

```cpp
bool follows(const string& a, const string& b, int pos, const string& s, vector<string>& parts) {
    // c = a + b (as strings); does s continue with c at pos?
    // if yes and the string ends: done; else follow with b, c
}

vector<string> findSplit(const string& s) {
    // for each length l1 of the first number, shortest first
    //   for each length l2 of the second number, shortest first
    //     skip what breaks the rules; try follows(first, second, l1 + l2, ...)
}
```

We don't know every line yet. But we know the plan: two loops for the two real choices, and a short recursion for everything that is forced.

### Questions about the input

- How long is `s`? **1 to 60 digits.**
- Can `s` start with `0`? **Yes.** Then the first number must be exactly `0`.
- Can a number be `0`? **Yes**, if it is the single digit `0`. `000` is `0+0+0`.
- How many strings? **Up to 100.**
- How big can a number get? **Up to 30 digits.** We prove this below.

### Questions about the output

- How many numbers in an answer? **At least 3**, and up to 60 (for 60 zeros).
- If more than one cut works, which one? **The shortest first number, then the shortest second.**
- Is that enough to decide? **Yes**, because the first two numbers decide the rest.

### Questions about the search

- How many ways are there to cut `s`? **`2^(n-1)`**, up to `2^59`. Far too many to try.
- Are all those cuts real choices? **No.** After the first two numbers, the rules decide every cut.
- So how many real choices are there? **About `n^2 / 4` pairs** of first lengths after the bound, at most 900 for 60 digits.
- Do we need all answers? **No**, only the first in the given order, so we can stop at the first success.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = 1121315   ->  YES 11+2+13+15
```

**Why this example?** It is the first sample. The obvious start `1, 1` looks perfect at first, because `1 + 1 = 2` matches the third digit. But the chain breaks one step later. The first number must be `11`, so the search must be willing to try longer first numbers.

```text
s = 12   ->  NO
```

**Why this example?** `1` and `2` are two numbers, and there is nothing to check. It is tempting to say `YES`, but the statement needs **at least 3** numbers. A program whose base case is "all digits used" without counting the numbers falls into this.

```text
s = 10235   ->  NO        (1+02+3+5 would need the number 02)
```

**Why this example?** If leading zeros were allowed, `1 + 2 = 3` and `2 + 3 = 5` would work. The zero rule is what makes the answer `NO`.

```text
s = 1 99999999999999999999 100000000000000000000   (42 digits, no spaces)
    ->  YES 1+99999999999999999999+100000000000000000000
```

**Why this example?** The second and third numbers have 20 and 21 digits. The largest 64-bit number, `9223372036854775807`, has 19 digits. A program that uses `long long` crashes or prints nonsense here.

We will use the first sample for the hand run: it has two false starts and then a full chain.

Some observations:

- The **first two numbers are free choices**. After that nothing is free: the third number must be `a + b`, the fourth must be `b + (a + b)`, and so on.
- Once we know the next number, we know its **exact digits**, so we only have to check that `s` continues with them. No search, just a comparison.
- A sum is at least as long as each of its two parts. So the third number has at least `max(l1, l2)` digits. This gives a bound on `l1` and `l2`.

### Brute force

The most direct idea: try every way to cut the string, and check the rules at the end. A string of `n` digits has `n - 1` gaps, and each gap is cut or not, so there are `2^(n-1)` cuttings.

```python
def cut(pos, parts):
    if pos == len(s):
        return len(parts) >= 3 and all(int(parts[i]) == int(parts[i - 1]) + int(parts[i - 2])
                                       for i in range(2, len(parts)))
    for end in range(pos + 1, len(s) + 1):
        piece = s[pos:end]
        if len(piece) > 1 and piece[0] == "0":
            break
        parts.append(piece)
        if cut(end, parts):
            return True
        parts.pop()
    return False
```

It tries the first piece shortest first, then the second, so the first cutting it accepts is the one we must print. It is correct.

But it is hopeless. For a string whose answer is `NO`, it visits every cutting. We counted the calls on random digit strings: 4096 calls for 12 digits, 1048576 for 20 digits (half a second in Python), 4194304 for 22 digits (almost 2 seconds). Each extra digit doubles the work. For 60 digits it is `2^59`, about `5.8 · 10^17` cuttings.

### Optimal

**Step 1: check the rule at every step.** The brute force cuts the third number in every possible length and only checks the sum at the end. Let's check it the moment the third number is cut: if it is not `a + b`, stop. Then, for the third piece, only **one** length can survive: the length of `a + b`. The same holds for the fourth piece, and every later one.

So the search really has only two levels of choice: the length `l1` of the first number and the length `l2` of the second. Everything after that is a straight line. Instead of trying lengths for the third piece, we compute `c = a + b` and compare:

```python
def follows(a, b, pos):
    c = str(a + b)
    if not s.startswith(c, pos):
        return False
    parts.append(c)
    if pos + len(c) == len(s):
        return True
    if follows(b, a + b, pos + len(c)):
        return True
    parts.pop()
    return False
```

This is still choose, explore, unchoose, but the choice has only one option. `parts.append(c)` is the choose, the call is the explore, and `parts.pop()` is the unchoose, needed because a failed chain must not leave its numbers in `parts` for the next pair.

The base case is "the string ends right after `c`". At that moment we have at least 3 numbers (`a`, `b` and `c`), so the rule "at least 3" is built in. That is why the call `follows(first, second, l1 + l2)` must always compute a `c` before it can succeed.

**Step 2: the two loops.** Now `findSplit` tries `l1 = 1, 2, ...` and inside it `l2 = 1, 2, ...`. The first pair whose chain reaches the end of `s` is the answer. Because the loops go from short to long, the first success has the shortest first number, and among those the shortest second. That is exactly the order the statement asks for, and since the rest of the cut is forced, there is no other tie to break.

**Step 3: prune the pairs.** Two cheap rules cut the loops short:

- **Leading zeros.** If `s[0]` is `0`, the first number can only be `0`: as soon as `l1 > 1` we `break`, because every longer first number also starts with `0`. The same for the second number: if `s[l1]` is `0`, only `l2 = 1` is allowed.
- **Length bound.** The third number has at least `max(l1, l2)` digits, and only `n - l1 - l2` digits are left for it. So if `max(l1, l2) > n - l1 - l2`, this pair cannot work, and neither can any longer `l2`, so we `break`.

Why `break` and not `continue`? Because both rules are **monotone**: if a length fails them, every longer length fails them too. A longer second number still starts with the same `0`, and a longer `l2` makes `max(l1, l2)` bigger while it leaves fewer digits for the third number. When a test is monotone like this, `break` is safe and saves the rest of the loop. When it is not, only `continue` is safe.

How much does this save? For the string of sixty 9s, which has no cut, the loops without the bound try 1711 pairs. With the bound they try 580. Each pair costs one short chain check, so the whole string takes well under a millisecond.

Why is this order the statement's order, with no extra sorting? Suppose two cuts work, with first-two lengths `(p1, p2)` and `(q1, q2)`, and `(p1, p2)` is smaller: either `p1 < q1`, or `p1 = q1` and `p2 < q2`. The outer loop reaches `p1` first. If `p1 < q1`, the loop is done with all of `p1` before it ever looks at `q1`. If `p1 = q1`, the inner loop reaches `p2` before `q2`. Either way `(p1, p2)` is tried first, it succeeds, and we return. So the first success is the smallest pair.

What if `s` starts with `0`? Then the first number is `0`, `l1` is 1, and only the second number is free. For `0112358` the chain is `0, 1, 1, 2, 3, 5, 8`. If the second digit is also `0`, as in `00...`, both of the first two numbers are `0`, and the chain must be all zeros: any other digit in the string makes the answer `NO`.

**Step 4: big numbers.** How long can a number be? Let `L` be the length of the longest number in a cut. If it is the third or a later number, it is the sum of the two before it, so the one before has at least `L - 1` digits, and there is at least one more number before that: `L + (L - 1) + 1 = 2L ≤ 60`, so `L ≤ 30`. If it is one of the first two, the third number is at least as long: `2L + 1 ≤ 60`, so `L ≤ 29`. Our boundary test `1`, `99999999999999999999999999999`, `100000000000000000000000000000` has numbers of 29 and 30 digits.

30 digits is far beyond 64 bits. So we add the numbers as **strings of digits**, the way we add on paper: from the last digit to the first, with a carry.

```cpp
string addStrings(const string& a, const string& b) {
    string r;
    int i = a.size() - 1, j = b.size() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry) {
        int d = carry;
        if (i >= 0) d += a[i--] - '0';
        if (j >= 0) d += b[j--] - '0';
        r.push_back('0' + d % 10);
        carry = d / 10;
    }
    reverse(r.begin(), r.end());
    return r;
}
```

Python's `int` has no size limit, so the Python reference simply writes `a + b`. Java could use `BigInteger`, and JavaScript `BigInt`; our Java reference uses the same string addition as C++ so that the two read alike. The result of `addStrings` never has a leading zero, so when `s` continues with exactly those digits, the zero rule holds for every number after the second one automatically.

Let's run the search by hand on the first sample, `s = 1121315`, `n = 7`:

```text
l1 = 1, l2 = 1:  1, 1     -> c = 2   matches s[2]          parts 1 1 2
                            -> c = 3   s[3] is 1, fail
l1 = 1, l2 = 2:  1, 12    -> c = 13  matches s[3..4]       parts 1 12 13
                            -> c = 25  s[5..6] is 15, fail
l1 = 1, l2 = 3:  1, 121   -> c = 122 s[4..6] is 315, fail
l1 = 1, l2 = 4:  max(1, 4) = 4 > 7 - 5 = 2, break
l1 = 2, l2 = 1:  11, 2    -> c = 13  matches s[3..4]       parts 11 2 13
                            -> c = 15  matches s[5..6], the string ends: YES
```

4 pairs, 7 calls of `follows`. The brute force needs 79 calls on the same string, and the gap grows fast with the length.

Let's list the stack frames of the last, successful pair step by step:

1. `findSplit` sets `parts = [11, 2]` and calls `follows(11, 2, 3)`.
2. `follows(11, 2, 3)` computes `c = 13`. The digits at positions 3 and 4 are `1` and `3`: a match. It appends `13` and calls `follows(2, 13, 5)`.
3. `follows(2, 13, 5)` computes `c = 15`. The digits at 5 and 6 are `1` and `5`: a match. It appends `15`. Now `5 + 2 = 7 = n`: the base case. It returns `True`.
4. `follows(11, 2, 3)` gets `True` and returns `True` at once, without popping.
5. `findSplit` returns `parts = [11, 2, 13, 15]`.

And in the failed pair `1, 12`, the frame `follows(1, 12, 2)` had appended `13` before its child failed on `25`. When the child returns `False`, that frame pops `13`. If it did not, the next pair would start with a stale number inside `parts`.

Now the second sample, four short strings, to see the special cases:

```text
000:    l1 = 1, l2 = 1:  0, 0  -> c = 0 matches, the string ends: YES 0+0+0
1023:   l1 = 1, l2 = 1:  1, 0  -> c = 1, s[2] is 2, fail
        l1 = 1, l2 = 2:  s[1] is 0, so the second number can only be 0: break
        l1 = 2, l2 = 1:  max(2, 1) = 2 > 4 - 3 = 1, break
        l1 = 3:          no l2 is left: NO
12:     l1 = 1:  l2 must be below n - l1 = 1, no pair at all: NO
101:    l1 = 1, l2 = 1:  1, 0  -> c = 1 matches, the string ends: YES 1+0+1
```

Look at `1023`. Both of our prunes fire, and each one removes a pair that the brute force would have explored with all its cuttings. And look at `12`: the loop on `l2` stops before the end of the string, so a pair that leaves no digit for a third number is never even tried.

Here is one more case, where the second number is longer than the first: `199100199`. The pair `1, 9` forces `10`, but the string goes on with `91`. The pair `1, 99` forces `100`, which matches, and then `99 + 100 = 199`, which matches and ends the string. So the answer is `1+99+100+199`. The loops reach this pair after only one failure, because `l2` grows before `l1` does.

Now the wrong turns. Each one is a real mistake.

**Wrong turn 0: trust the first match.** A learner thinks: "`1 + 1 = 2` matches the third digit of `1121315`, so the first two numbers are `1` and `1`." Then the chain breaks at the fourth number, and the program prints `NO`. The mistake is to commit to a pair after one good step. A pair is only right if its **whole** chain reaches the end. **Lesson: in backtracking, a choice is good only when a full answer is built on it. A good first step proves nothing.**

**Wrong turn 1: no zero check on the first two numbers.** The chain numbers come from `a + b`, so they never have a leading zero. A learner sees that and drops the zero checks completely, also for the first two. Then `02358` gives `02+3+5+8`, and `10235` gives `1+02+3+5`. **Lesson: the pieces you choose need the rule; only the pieces that are computed get it for free.**

**Wrong turn 2: `long long`.** A learner turns the first two pieces into `long long` with `stoll`. It works on every short test. For a piece with 20 digits, `stoll` throws `out_of_range` and the program crashes. Even when the piece fits, a sum of two 19-digit numbers can pass `2^63`. **Lesson: read the length limit, and turn it into a size of number. 60 digits means numbers of up to 30 digits here.**

**Wrong turn 3: two numbers are enough.** A learner writes the base case first: "if `pos` is the end of `s`, return true", and then computes `c`. Now `follows(1, 2, 2)` on the string `12` returns `true` before any sum is checked, so `12` prints `YES 1+2`. The same learner also dropped the length bound, so the loop reaches `l2 = n - l1`, where no digit is left for a third number. **Lesson: when a rule says "at least 3", make sure the success path cannot be reached with fewer.**

**Wrong turn 4: all cuttings.** The brute force above, written as a recursion with the check at the end, is correct. On 100 strings of 40 to 60 digits with the answer `NO` it never finishes. **Lesson: when a choice is forced by the rules, do not loop over it. Compute it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do the loops go from short to long, `l1` outside and `l2` inside? Yes.
- Do we `break` on a leading zero, for the first and for the second number? Yes.
- Do we `break` when `max(l1, l2) > n - l1 - l2`? Yes; this also keeps at least one digit for the third number.
- Does `follows` compute `c` **before** it can return `true`? Yes, so every answer has at least 3 numbers.
- Do we add as strings (or big integers), never in `long long`? Yes.
- Does every `parts.append(c)` have its `parts.pop()` after a failure? Yes.
- Is the depth safe? `follows` goes at most 58 calls deep (for 60 zeros), fine everywhere.

[[code-tabs]]

Each language has one detail to watch. In C++, `s.compare(pos, c.size(), c)` compares only the part of `s` that exists, so a `c` longer than the rest of `s` simply does not match; in Java, `startsWith(c, pos)` does the same. In Python, `s.startswith(c, pos)` too. In JavaScript the numbers are `BigInt`, created once from the first two pieces with `BigInt(...)`, and `a + b` stays exact. The C version checks `pos + lc > n` before it compares, so it never reads past the end of the string.

The C version does not copy any digits: it keeps where each number starts in `s` and how long it is, and it adds the two numbers straight from the string. The other versions keep the numbers as strings or big integers.

## Testing / Reflection

Let's watch the code on the first sample, step by step: a chosen pair, the forced numbers that match, and the first mismatch that ends each wrong pair.

[[visual:additive-dry-run]]

### What is the time complexity?

There are at most about `n^2 / 4` pairs after the bound. For each pair, the chain check walks forward through `s`, and each step adds two numbers of at most 30 digits and compares at most 30 digits. Most chains fail at the first or second step, but in the worst case a chain is long, so a pair costs `O(n)` digit work. Where does `n^2 / 4` come from? The bound `max(l1, l2) ≤ n - l1 - l2` keeps both lengths below about `n / 2`, and with the sum `l1 + l2` limited too, roughly a quarter of the `n^2` grid of pairs survives: for sixty 9s we counted 580 pairs, and `60^2 / 4 = 900` is a safe ceiling. The time complexity is `O(n^3)` per string: for `n = 60` that is about 2 · 10^5 digit steps, tiny. The brute force is `O(2^(n-1) · n)`.

### What is the space complexity?

`O(n)`: the list `parts`, the strings being added, and at most 58 frames of `follows`.

### Interesting observations

Here is the same string seen by the two searches. The brute force has a branch for every cut; the pruned search has a branch only for the first two numbers:

```text
brute force for 1121315:   2^6 = 64 cuttings, 79 calls
pruned search:             4 pairs, then chains of 2, 2, 1 and 2 steps: 7 calls
```

- The search tree has a wide top (the pairs) and then turns into thin chains. Most backtracking trees are bushy everywhere; this one is only bushy at the first two levels.
- The "at least 3 numbers" rule is enforced by the shape of `follows`, not by a counter.
- The zero rule and the order rule both turn into a `break`, because once they fail for one length they fail for every longer one.
- The chain is fully forced, so the same first two numbers can never give two different cuts. That is why "shortest first, then shortest second" is a complete order.

### How we checked it

We compared the reference with the brute force on many short random strings: real chains, chains with one digit changed, chains that use 0, two numbers side by side, and random digits. They must print exactly the same lines. For long strings the brute force is too slow, so there we compared the five reference languages with each other, and we made sure the tests contain chains with numbers above `2^64`, strings of 60 digits with the answer `NO`, and 60 zeros.

We also ran every wrong solution on the tests and made sure each one fails for the reason we expect: the zero trap gives a wrong `YES`, `stoll` crashes on a long number, the two-number version says `YES` to `12`, and the all-cuttings version runs out of time on long `NO` strings.

### Common mistakes

- Allowing a leading zero in the first or second number.
- Using `long long` or `long`: 30-digit numbers do not fit.
- Accepting a cut into two numbers.
- Forgetting that `0` is a valid number, so `000` or `101` print `NO` by mistake.
- Trying every cutting instead of computing the forced next number.
- Not popping a matched number after its chain fails, so the printed cut has extra numbers.
- Committing to the first pair whose third number matches, without trying the other pairs when its chain breaks later.

### Edge cases our tests check

One digit; two digits (`12` and `11`); `123`; 60 zeros (60 numbers); a 60-digit chain with numbers of 29 and 30 digits; 60 nines (`NO`); long runs of ones; leading-zero traps (`10235`, `02358`); a first pair that matches once and then fails (`11011`, `1121315`); a first number of two digits (`12122436`); a chain that fails only at the last digit (`1123581`); numbers above `2^64` in a short string; and 100 strings of 30 to 60 digits with `YES` and `NO` answers.

### Interview follow-ups

- "Print every valid cut, not just the first." Remove the early `return`. There are at most about `n^2 / 4` of them, one per pair.
- "Each number is the sum of the **three** before it." Then the first three numbers are free, there are about `n^3` triples, and the rest is forced again.
- "Print the cut with the most numbers instead." Then you cannot stop at the first success: try every pair, and keep the chain with the most numbers. The work stays `O(n^3)`.
- "The string is 10^5 digits long." The pairs are still about `n^2 / 4`, which is too many. You need a stronger bound: for a long chain, the first two numbers must be short compared to the rest, so most pairs fail at once. Measuring how many pairs survive is a good exercise.

**Reflection: before you search, separate the real choices from the forced ones. Here only two lengths are free; every other cut follows from the sum rule, so a search over `2^(n-1)` cuttings shrinks to a loop over about `n^2 / 4` pairs.**
