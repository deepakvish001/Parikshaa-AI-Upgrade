## Problem

**For each test, print `n` different positive integers whose sum is exactly `s`, or `-1` if no such list exists; any valid list is accepted.**

```
Input:
4
3 10
4 10
4 3
1 5

Output:
1 2 7
1 2 3 4
-1
5
```

3 winners and 10 rupees: `1 + 2 + 7 = 10`, and `2 3 5` or `1 4 5` would be accepted too. 4 winners and 10 rupees: the only way is `1 2 3 4`. 4 winners and 3 rupees: not even 1 rupee each, so `-1`. 1 winner gets all 5 rupees.

## Understand The Problem

Mrs. Kulkarni is the principal of a school in Nagpur. The quiz has `n` winners, and she has exactly `s` rupees of prize money. Every winner must get a positive whole number of rupees, no 2 winners may get the same amount, and all `s` rupees must be given out.

Let's read the rules one by one.

- **"different positive integers".** Each amount is at least 1, and all `n` amounts are different. So `1 1 8` is not allowed for 3 winners and 10 rupees, even though the sum is right.
- **"sum is exactly `s`".** Not at most `s`. Every rupee is used.
- **"any valid list is accepted".** There can be many answers, so a **checker** reads your list. It tests 3 things: there are exactly `n` numbers, they are all different positive integers, and they add up to `s`. The order of the numbers does not matter.
- **"or `-1`".** When no list exists, the line is exactly `-1`.
- **`1 ≤ n ≤ 10^5`, `1 ≤ s ≤ 10^18`, sum of `n` at most `10^5`.** `s` needs 64 bits. Also `n(n + 1) / 2`, which we will need, reaches about `5·10^9` for `n = 10^5`: that is above 2147483647, so it needs 64 bits too, even though `n` itself is small.

Questions about the output:

- How many lines? `t`, 1 per test.
- What is on a line? Either `n` numbers separated by spaces, or `-1`.
- Must the numbers be sorted? No. Our answers happen to be sorted.

How does the checker read a line? Take the first sample test, 3 winners and 10 rupees. It accepts `1 2 7`, `7 2 1`, `2 3 5` and `5 4 1`. It rejects `1 1 8` (2 equal amounts), `0 3 7` (0 is not positive), `1 2 6` (the sum is 9) and `1 2 3 4` (4 numbers for 3 winners). And if no list exists, it accepts only `-1`. When a list exists, `-1` is wrong, even though it is "a valid line" for some other test.

> **Note:** In a "print any" problem, the checker's 3 conditions are your to-do list. Here: count, all different and positive, exact sum. Every wrong solution in this problem breaks exactly 1 of them.

## Coming Up With The Solution

### The first question to ask

This is a **YES/NO and direct construction** problem. The first question for such a problem is: **"What is the cheapest possible answer? If even that does not fit, the answer is NO. If it fits, can I build an answer straight from it?"**

What is the smallest total that `n` different positive integers can have? Sort the amounts: `a_1 < a_2 < ... < a_n`. The smallest is at least 1. The next is bigger, so at least 2. The `k`-th is at least `k`. So the total is at least

`1 + 2 + ... + n = n(n + 1) / 2`.

Call it `need`. And `1 2 ... n` reaches it. So `need` is exactly the smallest possible total.

A small table makes it concrete:

- `n = 1`: `need = 1`. Any `s ≥ 1` works: the 1 winner gets `s`.
- `n = 2`: `need = 3`. `s = 2` fails (`1 1` repeats), `s = 3` gives `1 2`.
- `n = 3`: `need = 6`. `s = 5` fails, `s = 6` gives `1 2 3`, `s = 7` gives `1 2 4`.
- `n = 4`: `need = 10`.
- `n = 5`: `need = 15`.

The numbers grow fast: for `n = 10^5`, `need = 5000050000`.

### Small cases by hand

**Example 1:** `n = 3`, `s = 10`.

**Why this example?** It is the normal case: more money than the minimum. `need = 6`, and there are 4 extra rupees. Give `1` and `2`, and the last winner gets the rest: `10 − 3 = 7`. The list `1 2 7` works, and so do `1 3 6`, `1 4 5` and `2 3 5`.

**Example 2:** `n = 4`, `s = 10`.

**Why this example?** Here `s = need` exactly. There is no spare rupee at all, and the only list is `1 2 3 4`. This is the tightest YES. A program that writes `s > need` instead of `s ≥ need` prints `-1` here, which is wrong.

**Example 3:** `n = 4`, `s = 9`.

**Why this example?** It is the tightest NO, 1 rupee short of `need = 10`. Many people check only "is there at least 1 rupee per winner?" Here `9 ≥ 4`, so that check says YES. But 4 different positive amounts add up to at least 10, so the right answer is `-1`. This case is not in the samples.

**Example 4:** `n = 3`, `s = 10^18`.

**Why this example?** The amounts must fit in 64 bits: `1`, `2` and `10^18 − 3`. It shows that `s` cannot be an `int`, and in JavaScript not even a plain number, since `10^18` is above `2^53`.

Edge cases, written before the code:

- `n = 1`: the only list is `s` itself.
- `s = need`: the only list is `1 2 ... n`.
- `s = need − 1`: the closest NO.
- `n ≤ s < need`: enough for 1 rupee each, but not enough for different amounts.
- `n = 10^5` and `s` near `10^18`: 64-bit everything, and a long output line.

### The guess

From the examples:

- If `s < n(n + 1) / 2`: print `-1`.
- Otherwise print `1, 2, ..., n − 1` and then `s − (1 + 2 + ... + (n − 1))`.

### The proof

**The NO side.** We showed above that any `n` different positive integers add up to at least `need`. So if `s < need`, no list exists, and `-1` is right.

**The YES side.** Suppose `s ≥ need`. Our list is `1, 2, ..., n − 1` and `last = s − (n − 1)n / 2`. We check the 3 conditions of the checker.

1. It has `n` numbers: `n − 1` small ones and `last`.
2. They are different positive integers. `1, ..., n − 1` are different and positive. And `last = s − (n − 1)n / 2 ≥ need − (n − 1)n / 2 = n`. So `last ≥ n`, which is bigger than every small number. So all `n` numbers are different.
3. The sum is `(n − 1)n / 2 + last = s`. Exactly.

So the list is valid whenever `s ≥ need`, and no list exists when `s < need`. The rule is exact in both directions. For `n = 1` it gives the list `s`, which is right: 1 winner gets everything.

> **Note:** A YES/NO construction needs 2 proofs. "Impossible when ..." needs a bound that every answer must satisfy. "Possible otherwise" needs a concrete answer that you check against every rule. Our list of `1 ... n−1` plus the rest is that concrete answer.

### Brute force

For small `n` and `s` we can search. Choose the amounts in increasing order. The next amount is at least 1 more than the previous one; the last amount must equal exactly what is left.

```
find(k, prev, rem):          # k amounts left, each > prev, sum rem
    if k == 1: return [rem] if rem > prev else none
    for v = prev + 1, prev + 2, ...  while v + (v+1) + ... + (v+k-1) <= rem:
        rest = find(k - 1, v, rem - v)
        if rest: return [v] + rest
    return none
```

The loop stops only when even the smallest possible amounts from `v` on would be too much, so the search never skips a real answer. It is fine for small numbers, and with smallest-first choices it even finds an answer quickly for large `s`. We use it to test the reference with the checker.

### Optimal

```
need = n * (n + 1) / 2          (64-bit)
if s < need: print -1
else: print 1, 2, ..., n-1, s - (need - n)
```

Note `need − n = 1 + 2 + ... + (n − 1)`, so the last number is `s − (need − n)`.

Time: O(n) per test to print the numbers, so O(sum of `n`) in total.

On sample 1: `3 10`: `need = 6 ≤ 10`, print `1 2` and `10 − 3 = 7`. `4 10`: `need = 10 ≤ 10`, print `1 2 3` and `10 − 6 = 4`. `4 3`: `need = 10 > 3`, print `-1`. `1 5`: `need = 1 ≤ 5`, no small numbers, last `5 − 0 = 5`.

### Why put the rest on the last winner?

Other splits feel fairer, so let's see why they are harder.

- **"Give everyone about `s / n`."** For `n = 3` and `s = 9` that is `3 3 3`. All amounts are equal, the opposite of what we need. Fixing it means shifting rupees around, with many small cases to get wrong.
- **"Give `1 ... n`, then share the spare rupees one by one."** It works, but it needs a loop and a proof that no 2 amounts become equal while you share.
- **"Give `1 ... n − 1`, and all the rest to the last winner."** The last amount is at least `n`, so it is always bigger than the others. Nothing can become equal, and there is nothing to loop over.

The last one is the simplest construction that is clearly correct. In "print any" problems, choose the answer that is easiest to prove, not the one that looks nicest.

### A wrong turn that fits the samples

The first idea many people have is: "each winner needs at least 1 rupee, so it is possible when `s ≥ n`". Then they print `1, 2, ..., n − 1` and the rest. Check it on the samples: `3 10`, `4 10`, `4 3` and `1 5`, and on sample 2, `2 1000000000000000000`, `6 21` and `5 4`. In every one, "`s ≥ n`" and "`s ≥ need`" give the same YES or NO. So this program passes both samples.

**But this gives the wrong answer!** On Example 3, `n = 4`, `s = 9`: `9 ≥ 4`, so it prints `1 2 3` and `9 − 6 = 3`. The list `1 2 3 3` gives 2 winners the same amount. The checker rejects it. The forgotten rule is "different". Our `wrong-at-least-n.py` is exactly this program, and it fails on every hidden test where `n ≤ s < n(n + 1) / 2`.

That is the chapter's lesson in 1 line: the samples happened not to contain a case between `n` and `n(n + 1) / 2`. The pattern "at least 1 each" fits them, and only the proof of the lower bound `need` finds the gap.

### Another wrong turn: `>` instead of `≥`

Our `wrong-strict.cpp` writes `if (s <= need) print -1`. It looks careful, but it throws away the case `s = need`, where the only answer is `1 2 ... n`. Sample 1 has `4 10`, so this program already fails the samples. When you write a bound, test the exact boundary: `need − 1`, `need` and `need + 1`.

### The size trap

`n` is at most `10^5`, so it is natural to keep it in an `int`. But `n * (n + 1)` for `n = 10^5` is about `10^10`. In Java and C++ an `int` product wraps around before the division by 2. Our `wrong-int-need.java` computes `int need = n * (n + 1) / 2`. For `n = 10^5` it gets 705082704 instead of 5000050000. The check `s < need` then says YES when it should say NO, and the last amount is wrong, so the sum is wrong.

- **C++:** `long long need = 1LL * n * (n + 1) / 2;`, or read `n` into a `long long` from the start, as our reference does.
- **Java:** `long need = (long) n * (n + 1) / 2;`. The cast must happen before the multiplication. `(long) (n * (n + 1))` is too late: the product has already wrapped.
- **JavaScript:** `need` is at most about `5·10^9`, exact as a number, but `s` up to `10^18` is not: read `s` with `BigInt`, and print `s − BigInt(need − n)`.
- **Python:** no limits.

> **Note:** A value that fits in an `int` can still make a product that does not. Look at the biggest expression you compute, not only at the input numbers.

## Writing The Solution

Checks before typing:

- Is `need` computed in 64 bits, with the cast before the multiplication?
- Is the test `s < need` (so `s = need` is a YES)?
- For `n = 1`, does the code print just `s`?
- Is the output built in 1 buffer? A test can print up to `10^5` numbers.

[[code-tabs]]

The C++ code reads `n` and `s` as `long long`, appends `1 ... n−1` and the last amount to 1 string, and prints it once. The Java code does the same with a `StringBuilder`. The Python code builds each line with `" ".join`.

## Testing / Reflection

Let's watch the code on sample 1.

[[visual:prize-list-dry-run]]

The code first computes `need` for the test, then builds the line. For `3 10` the minimum is 6, so the line is `1 2 7`: the small amounts `1 2` use 3 rupees, and the remaining 7 go to the last winner. For `4 10` the minimum is 10, exactly `s`, so the line is `1 2 3 4`. For `4 3` the minimum 10 is more than 3: `-1`. For `1 5` the minimum is 1, and the 1 winner gets 5.

Since any valid list is accepted, the test loop uses the checker, not `cmp`:

```
for i in $(seq 1 300); do
  echo "$i 20 8 mixed" | python3 gen.py > t.in
  python3 reference.py < t.in > r.out
  python3 brute.py < t.in > b.out
  python3 checker.py t.in r.out r.out > /dev/null || { echo "reference bad on $i"; break; }
  python3 checker.py t.in r.out b.out > /dev/null || { echo "brute bad on $i"; break; }
done
```

The search and the formula agree on every YES and NO for small `n` and `s`, and the checker accepts both lists.

How we tested it:

- Tests with `s = need − 1`, `need` and `need + 1` for many `n` catch `>` instead of `≥`.
- Tests with `n ≤ s < need` catch the "at least 1 each" check.
- Tests with `n = 10^5` catch an `int` `need`.
- Tests with `s` near `10^18` catch a 32-bit `s` and a JavaScript number.

Hand checks:

- `1 1`: `need = 1`, the line is `1`.
- `2 2`: `need = 3 > 2`, so `-1`. The only split into 2 positive amounts is `1 1`.
- `2 3`: `1 2`.
- `100000 5000049999`: 1 short of `need`, so `-1`.
- `100000 5000050000`: exactly `need`, the line is `1 2 ... 100000`.

**Time complexity:** O(n) per test, O(sum of `n`) for the input.

**Space complexity:** O(n) for the output line.

Interesting observations:

- **The cheapest answer decides YES or NO.** For "different positive integers", the cheapest list is `1 2 ... n`.
- **The spare money goes to 1 person.** Putting all of it on the last winner keeps the other amounts untouched and makes the last one the largest, so nothing can collide.
- **"Print any" made it easy.** We did not need a fair or balanced split, just a valid one.

Common mistakes:

- Checking `s ≥ n` instead of `s ≥ n(n + 1) / 2`.
- Writing `>` where `≥` is needed.
- Computing `n * (n + 1)` in `int`.
- Reading `s` into an `int`, or into a JavaScript number.

Related problems in this chapter: `alternating-string-make` (another construction with a YES/NO bound) and `pattern-proof-tiles` (a guess that must be proved before it is trusted).

Interview follow-ups:

- **What if the amounts must also be at most `m`?** Then the largest possible total is `m + (m − 1) + ... + (m − n + 1)`, and every `s` between the 2 bounds works: start from `1 ... n` and raise amounts 1 rupee at a time, from the largest down.
- **What if the amounts must all be even?** Divide everything by 2: possible when `s` is even and `s / 2 ≥ n(n + 1) / 2`.
- **What if we only need YES or NO, not the list?** Then there is nothing to print but the comparison `s ≥ n(n + 1) / 2`, which is O(1) per test, and `n` could even be up to `10^9` (then `need` is about `5·10^17`, still inside 64 bits).
- **What if we want the largest amount as small as possible?** Start from `1 ... n` and hand out the spare rupees 1 at a time, from the largest amount down, round after round. For `n = 4`, `s = 20`: `need = 10`, so 10 rupees are spare. 2 full rounds give `3 4 5 6` (sum 18), and the last 2 rupees go to the 2 largest: `3 4 6 7`. The largest is 7, and it cannot be 6: 4 different positive amounts of at most 6 add up to at most `3 + 4 + 5 + 6 = 18`, less than 20.

**Revision card:** possible exactly when `s ≥ n(n + 1) / 2` (the smallest total of `n` different positive integers). Answer: `1, 2, ..., n − 1` and `s − n(n − 1) / 2`, which is at least `n`. 64-bit `need` and `s`; `≥`, not `>`; `s ≥ n` is not enough.

**For a construction, find the cheapest answer first: it is both the reason for NO and the starting point for YES.**
