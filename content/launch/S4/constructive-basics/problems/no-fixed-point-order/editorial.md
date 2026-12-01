## Problem

**For each class of `n` students with roll numbers 1 to `n`, give every student exactly 1 answer copy to check, so that every copy is checked by exactly 1 student and no student checks their own copy. Print any such plan, or `-1` if there is none.**

```
Input:
3
1
4
3

Output:
-1
2 3 4 1
2 3 1
```

A plan is a list `p[1..n]`: student `i` checks the copy of student `p[i]`. For the class of 1, the only copy is the student's own, so the answer is `-1`. For the class of 4, `2 3 4 1` works: student 1 checks copy 2, student 2 checks copy 3, student 3 checks copy 4, and student 4 checks copy 1. Nobody has their own copy, and every copy is used once.

This is the first problem of the chapter on construction. There is no hidden number to compute. **We have to build an object that has a property, and print it.** Many objects have the property, and the judge accepts any of them.

## Understand The Problem

Let's not jump to code. Let's first say exactly what a valid plan is.

The plan `p[1..n]` must pass 3 tests:

- **Every value is a roll number:** each `p[i]` is from 1 to `n`.
- **Every copy is checked once:** the values are all different. With `n` values from 1 to `n`, that means each roll number appears exactly once. So `p` is a **permutation** of `1..n`.
- **Nobody checks their own copy:** `p[i] ≠ i` for every `i`.

A position where `p[i] = i` is called a **fixed point**. So the task is: **print a permutation of `1..n` with no fixed point**, or `-1` if no such permutation exists.

The shape of the solution, before we know it:

```
read n -> if no plan can exist: print -1 -> else build a plan by a fixed rule -> print it
```

Note what is not in that shape: there is no search over plans and no comparison with a "correct" output. A construction problem asks for any valid answer, and the judge runs a **checker** program that tests the 3 rules above on what you print.

> **Note:** The sample output is one valid answer, not the only one. For `n = 4`, the plans `2 1 4 3`, `4 3 2 1` and `3 4 1 2` are also accepted. Do not try to copy the sample's pattern exactly; make sure your output follows the rules.

### Questions about the input

- How many classes? **Up to 10^4 tests in 1 file.** We answer each on its own line.
- How big is a class? **From 1 to 10^5 students.**
- Is there a limit on the total? **Yes, the sizes of all classes add up to at most 10^5.** So the whole output has at most 10^5 numbers.
- Can `n` be 1? **Yes.** This is the case that needs `-1`.

### Questions about the output

- What do we print for a class? **1 line: either `n` numbers separated by spaces, or `-1`.**
- Is the answer unique? **No.** For `n = 3` there are 2 plans, `2 3 1` and `3 1 2`. For larger `n` there are many more. Any one is accepted.
- When is the answer `-1`? **That is what we must find out.** We cannot print `-1` just because our first idea fails; `-1` is right only when no plan exists at all.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The best way into a construction problem is to **solve small cases by hand** and look for a pattern.

**Example 1:** `n = 1`.

**Why this example?** It is the smallest class, and it is the only case with no answer. There is 1 student and 1 copy, and the copy belongs to the student. Whatever we do, `p[1] = 1`. So the answer is `-1`.

**Example 2:** `n = 2`.

**Why this example?** It is the smallest class that has a plan, and the plan is forced: `2 1`. Student 1 must take copy 2, and then student 2 gets copy 1. The 2 students simply swap.

**Example 3:** `n = 3`.

**Why this example?** It is the first odd class, and it breaks the most natural ideas. Let's list all 6 permutations of `1 2 3` and mark the fixed points:

- `1 2 3`: all 3 are fixed.
- `1 3 2`: student 1 is fixed.
- `2 1 3`: student 3 is fixed.
- `2 3 1`: no fixed point. Valid.
- `3 1 2`: no fixed point. Valid.
- `3 2 1`: student 2 is fixed.

So `n = 3` has exactly 2 plans. Notice what they look like. In `2 3 1`, every student takes the copy of the **next** student, and the last student takes copy 1. In `3 1 2`, every student takes the copy of the **previous** student, and student 1 takes copy 3. Both are a rotation of the class by 1 place.

Let's check the rotation on `n = 4` from the start. Student 1 takes copy 2, student 2 takes copy 3, student 3 takes copy 4, and student 4, who has no next student, takes copy 1. The plan is `2 3 4 1`. Copies 2, 3, 4, 1 are all different, and no student holds their own. It works, and it is the sample's answer.

Observations:

- **`n = 1` is the only impossible case.** The only permutation of 1 element is `1`, which is fixed.
- **Shifting by 1 never leaves anyone in place,** as long as there are at least 2 students: the next roll number is always a different roll number.
- **Swapping neighbours works for even `n`,** `2 1 4 3 ...`, but for odd `n` the last student has no partner.
- **Reversing the list works for even `n`,** `n ... 2 1`, but for odd `n` the middle student stays put: in `3 2 1` student 2 checks copy 2.

The last 2 points are the wrong turns this problem is built to catch. Both ideas look right on the sample class of 4, and both fail on a class of 3.

### Brute force

The plain way is to search. Fill the students in order. For student `i`, try every copy that is not used yet and is not `i`. If we reach a student with no copy left to try, go back and change an earlier choice.

```
search(i):
    if i > n: return found
    for v = 1 to n:
        if v != i and v is unused:
            give copy v to student i
            if search(i + 1): return found
            take copy v back
    return not found
```

This is clearly correct: it tries every permutation that avoids fixed points, in dictionary order, so it finds a plan if one exists and reports `-1` otherwise. It is our `brute.py`, and the tests check our real answer against the same rules on small classes.

How slow is it? Without the early stop there are `n!` orders to look at. For `n = 10` that is already 3.6 · 10^6, and for `n = 20` it is about 2.4 · 10^18, far beyond any time limit. With the early stop, the search is lucky here and finds `2 1 4 3 ...` quickly, but you would never want to rely on that luck in a contest, and the recursion is `n` levels deep, 10^5 levels at the limit. A rule that writes the answer directly is safer and simpler.

> **Note:** A brute force is still worth writing in a construction problem, even when it is too slow. Run it on all small `n`. If it finds an answer where your rule prints `-1`, your impossibility argument is wrong. If it finds none where your rule prints something, your checker or your rule is wrong.

### Optimal

The rotation we found by hand is the whole solution:

```
p[i] = i + 1   for i = 1 .. n - 1
p[n] = 1
```

In one formula, `p[i] = i % n + 1`. For `i < n` the remainder `i % n` is `i`, so `p[i] = i + 1`. For `i = n` the remainder is 0, so `p[n] = 1`.

**Why is it valid?** Check the 3 rules for `n ≥ 2`.

- **Range:** every value is from 2 to `n`, or 1. All are roll numbers.
- **All different:** the values are `2, 3, ..., n, 1`. That is each of `1..n` exactly once.
- **No fixed point:** for `i < n`, `p[i] = i + 1 ≠ i`. For `i = n`, `p[n] = 1`, and `1 ≠ n` because `n ≥ 2`.

**Why is `-1` right only for `n = 1`?** For `n = 1` the only permutation is `1`, which is a fixed point. For every `n ≥ 2` the rotation above is a plan. So there is nothing else to check.

The condition `n ≥ 2` is the one place the proof uses, and the formula shows exactly what goes wrong without it: for `n = 1`, `1 % 1 + 1 = 1`, the fixed point we must avoid. A program that forgets the special case prints `1` for a class of 1, and the checker rejects it.

Now the wrong turns in detail.

The first is **reversing**: `p[i] = n + 1 - i`. It is a valid permutation, and for `n = 4` it gives `4 3 2 1` with no fixed point. But `p[i] = i` exactly when `i = (n + 1) / 2`, which is a whole number when `n` is odd. For `n = 3`, `p[2] = 2`. For `n = 7`, `p[4] = 4`. **This gives the wrong answer!** The lesson: test a construction on both an even and an odd size before trusting it.

The second is the **neighbour swap** `2 1 4 3 ...`. For odd `n` the last student is left alone with their own copy, `2 1 3`. A tempting "fix" is to decide that odd classes are impossible and print `-1`. That is the worst version of the mistake: it prints `-1` when a plan exists. Our list of all 6 permutations for `n = 3` shows 2 plans, so odd classes are not impossible. A correct repair of the swap idea is to swap neighbours and, for odd `n`, rotate the last 3 students: `2 1 4 3 6 7 5`. That works, but the plain rotation is shorter and has no special case except `n = 1`.

**How would you write the checker for this problem?** It is the same 3 rules. Read `n`. If `n = 1`, the only accepted output is `-1`. Otherwise read exactly `n` tokens, check that each is an integer from 1 to `n`, mark it in a `seen` array to catch repeats, and check that the `i`-th one is not `i`. Reject `-1` when `n ≥ 2`, and reject any token left over after the last test. Writing this checker yourself, even in a contest where the judge has its own, is the fastest way to test your construction on thousands of sizes.

Here is how that self-test looks in practice. Write a small loop that runs your program for every `n` from 1 to 2000, feeds each output to your checker, and stops at the first rejection. The rotation passes all 2000 sizes. The reversed order is rejected at `n = 3`, the neighbour swap at `n = 3`, and the program that forgot `n = 1` is rejected at the very first size. Each of these bugs is found in under a second, long before a judge would show you a wrong answer on a hidden test.

**C++: the rotation, built into 1 output string.**

```cpp
int t;
cin >> t;
string out;
for (int c = 1; c <= t; c++) {
    int n;
    cin >> n;
    if (n == 1) { out += "-1\n"; continue; }
    for (int i = 1; i <= n; i++) {
        out += to_string(i % n + 1);
        out += (i == n ? '\n' : ' ');
    }
}
cout << out;
```

**Java: the same with a `StringBuilder`.**

```java
int t = in.nextInt();
StringBuilder out = new StringBuilder();
for (int c = 1; c <= t; c++) {
    int n = in.nextInt();
    if (n == 1) { out.append("-1\n"); continue; }
    for (int i = 1; i <= n; i++) {
        out.append(i % n + 1).append(i == n ? '\n' : ' ');
    }
}
System.out.print(out);
```

The whole output is collected first and printed once. With up to 10^5 numbers and 10^4 lines, printing number by number with `System.out.println` in Java, or with `endl` in C++, flushes the output again and again and can be slow.

## Writing The Solution

This is a blank-file problem: you write the reading, the solving and the printing yourself. Sanity checks first:

- Do you read `t` first, then 1 number `n` per test?
- Is `n = 1` answered with `-1`, and only `n = 1`?
- Does the last student get copy 1, so that copy 1 is not lost?
- Does every test end with exactly 1 line?
- Is the output built up and printed once?

[[code-tabs]]

All 5 programs read `t`, then for each test either print `-1` for `n = 1` or print `i % n + 1` for `i` from 1 to `n`. C++ and Java collect the output in a string, C writes into a buffer, Python and JavaScript join the lines and write them in 1 call.

## Testing / Reflection

Let's run the code on the first sample and watch each student get the next copy.

[[visual:shift-dry-run]]

The class of 1 prints `-1` at once. In the class of 4, students 1, 2 and 3 get copies 2, 3 and 4, and student 4 wraps round to copy 1. In the class of 3, the same happens with copies 2, 3 and 1.

**Time complexity:** O(n) per test, so O(total of n) for the file, at most 10^5 steps. Each student's copy is 1 formula.

**Space complexity:** O(n) for the output we build. The plan itself needs no array at all; each value can be printed as soon as it is computed.

Interesting observations:

- **A construction problem has a checker, not an expected output.** Your answer may differ from the sample and still be right.
- **Small cases by hand found the pattern.** Listing the 6 permutations of 3 students showed both the answer and the trap.
- **The impossibility proof is 1 line.** 1 student has only 1 copy. Every other size has the rotation.
- **Test both parities.** Reversing and neighbour swaps work only for even `n`; the rotation works for all `n ≥ 2`.

How we tested it:

- The exhaustive search `brute.py` checked every small test.
- A class of 3, and big odd classes up to 99999, break the reverse and the neighbour swap.
- Odd classes also catch the program that prints `-1` for every odd `n`.
- Tests with many classes of 1 catch a missing `n = 1` case.
- 1 class of 10^5 students makes the largest output, about 590 KB.
- 10^4 tiny classes check that every test gets its own line.

Common mistakes:

- Reversing the order, which fixes the middle student when `n` is odd.
- Swapping neighbours and leaving the last student of an odd class alone.
- Printing `-1` for odd `n`, when only `n = 1` is impossible.
- Forgetting `n = 1`, so the formula prints `1`.
- Thinking the output must match the sample exactly.

Related problems in this chapter: `far-apart-neighbours` (a permutation where neighbouring values differ by at least 2), `spaced-ones-string` (a binary string with no 2 ones side by side) and `distinct-sum-target` (different numbers with a fixed sum).

Interview follow-ups:

- **How many plans are there?** These are called derangements. Their count `D(n)` satisfies `D(n) = (n - 1) · (D(n - 1) + D(n - 2))`, with `D(1) = 0` and `D(2) = 1`, so `D(3) = 2` as we listed, and `D(4) = 9`. About `n! / e` of all orders have no fixed point.
- **What if some students may not check some copies (friends)?** Then it becomes a matching problem on a graph, which is much harder in general and comes much later.
- **What if you want the plan that comes first in dictionary order?** Swap neighbours, and for odd `n` fix the end by using `... n-1 n n-2` on the last 3: for `n = 5` that gives `2 1 4 5 3`.
- **What if every student must check a copy at least 2 roll numbers away?** Shift by 2 instead of 1, `p[i] = (i + 1) % n + 1`, which works when `n ≥ 4`; check the small cases by hand.
- **What if the students sit in a circle and nobody may check a neighbour's copy either?** Try small `n` by hand again: the pattern, and the impossible sizes, change.

**Revision card:** a permutation with `p[i] ≠ i`; `-1` only for `n = 1`; otherwise `p[i] = i % n + 1` (2, 3, ..., n, 1); reverse and neighbour swap fail for odd `n`; any valid plan is accepted.

**In a construction problem, solve the small sizes by hand, prove the impossible ones with a 1-line reason, and then trust a checker, not the sample, to tell you your answer is right.**
