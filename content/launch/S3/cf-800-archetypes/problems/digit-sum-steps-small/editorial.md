## Problem

**There are `t` test cases. Each gives a number `s`. Print the smallest positive integer whose digits are all different and add up to exactly `s`, or `-1` if no such integer exists.**

```
Input:
4
5
13
17
9

Output:
5
49
89
9
```

For `s = 13` the code `49` works: 4 + 9 = 13, and the 2 digits are different. No 1-digit number has a digit sum of 13, and every 2-digit number with digit sum 13 (49, 58, 67, 76, 85, 94) is at least 49. So 49 is the smallest.

## Understand The Problem

The story: Kavya runs the locker room of a gym in Indore. Each member chooses a number `s`, and the locker code must be the smallest positive number whose digits are all different and add up to `s`. A code like `99` is not allowed, because the digit 9 appears twice. A code never starts with 0, because it is a normal positive integer.

**The first question to ask.** This chapter sorts easy problems into a few families. This one belongs to the **digits** family, and the first question for that family is: *what do the digits of the answer look like? How many digits, which digits, and in which order?* We will answer those 3 parts 1 by 1, and the answer will fall out.

The input and output, as questions:

- **What is `s`?** A whole number from 1 to 60. Each test has 1 value.
- **How many tests?** `t` is at most 100, so speed is never the problem here. The problem is to be correct.
- **What do we print?** 1 line per test: the code itself, or `-1`.
- **When is the answer `-1`?** When no set of different digits can reach `s`. We will find that limit in a moment.
- **Is the answer unique?** Yes. "The smallest" picks exactly 1 number, so the output is fixed.

> **Note:** In digit problems, write down every rule about the digits before you think about the method: may digits repeat, may the number start with 0, is 0 itself allowed? Here digits may not repeat and there is no leading 0. Each rule changes the answer.

The shape of the solution:

```
read t -> for each s: if s is too big print -1, else build the digits -> print 1 line
```

## Coming Up With The Solution

**Small cases by hand.** Before any idea, let's just compute answers for small `s` and look.

- `s = 1` to `9`: a single digit works. The answer is `s` itself. A 1-digit number is smaller than any 2-digit number, so we cannot do better.
- `s = 10`: no single digit is 10. With 2 digits, the first digit should be as small as possible. The first digit 1 needs a second digit 9: `19`. Could the first digit be 0? No, a number does not start with 0. So 19.
- `s = 13`: first digit 1 would need a 12, impossible. First digit 2 needs 11, 3 needs 10, 4 needs 9: `49`.
- `s = 17`: the only way with 2 digits is 8 + 9, so `89`.
- `s = 18`: with 2 digits, 9 + 9 is the only way, and it repeats 9. So we need 3 digits. The smallest first digit: 1, then 17 is left for 2 digits, which is 8 + 9. Answer `189`.
- `s = 24`: 3 digits, the biggest 3 digits give 9 + 8 + 7 = 24 exactly. Answer `789`.
- `s = 25`: 3 digits give at most 24, so 4 digits. Answer `1789`.

Look at the answers: 19, 49, 89, 189, 789, 1789. The last digits are always the biggest digits: 9, then 8 9, then 7 8 9. The first digit is whatever is left over.

**The guess.** Take 9, then 8, then 7, and so on, as long as they fit. When the next digit is too big, the remainder becomes the first digit. Print the digits from smallest to biggest.

This is only a guess. It fits 7 cases, and this chapter is about the fact that fitting cases is not a proof. Below we prove it.

**Example 1:** `s = 5` → `5`.

**Why this example?** It shows that the greedy also handles small `s`: the first digit 9 is already too big, so the remainder 5 is taken at once, and the answer is 1 digit.

**Example 2:** `s = 18` → `189`.

**Why this example?** It is the first `s` where 2 digits are not enough, only because digits must be different. A program that forgets the "different" rule prints 99 here.

**Example 3:** `s = 45` → `123456789`.

**Why this example?** It is the largest `s` that has an answer. 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45 uses every non-zero digit once. 0 would add nothing.

**Example 4:** `s = 46` → `-1`.

**Why this example?** Different digits are at most 0, 1, ..., 9, and their total is 45. So any `s` above 45 has no answer at all.

### Brute force

There are only 10 digits, and each one is either in the code or not. That is 2^10 = 1024 sets of digits. For each set whose digits add up to `s`, the smallest number made from it puts the smallest non-zero digit first and the rest in increasing order. Keep the smallest of these numbers.

```
best = none
for every set D of different digits (1024 sets):
    if sum(D) != s: skip
    first = smallest non-zero digit in D   (no non-zero digit: skip)
    number = first, then the other digits of D in increasing order
    best = min(best, number)
print best, or -1 if none
```

This is plainly correct: it looks at every possible set of digits. It costs about 1024 · 10 steps per test, so it is fast enough here. We keep it as the checker for our real solution. But it does not explain *why* the answer looks the way it does, and the greedy is shorter to write in a contest.

### Optimal

We prove the guess in 3 steps.

**Step 1: fewer digits is always smaller.** A positive number with `k` digits is at least 10^(k-1). A number with fewer digits is less than that. So first we want the fewest digits possible, and only then the smallest arrangement.

**Step 2: the fewest digits.** With `k` different digits the biggest sum we can make is the sum of the `k` biggest digits: 9, 9 + 8 = 17, 9 + 8 + 7 = 24, 30, 35, 39, 42, 44, 45. So the fewest digits for `s` is the smallest `k` whose biggest sum is at least `s`. For `s = 18`: 2 digits reach only 17, 3 digits reach 24, so `k = 3`. Note that 0 never helps: it adds a digit and adds nothing to the sum.

**Step 3: the smallest arrangement.** Once the set of digits is fixed, the smallest number writes them in increasing order. Now which set? The first digit decides the most, so we want the first (smallest) digit as small as possible. The other `k - 1` digits can add up to at most the sum of the `k - 1` biggest digits. So the first digit is at least `r = s - (9 + 8 + ...)` over those `k - 1` digits. The greedy picks exactly 9, 8, ... for the other `k - 1` digits and gives the first digit exactly `r`. So no other choice has a smaller first digit.

Is there a tie on the first digit with a different set? If the first digit is `r`, the other `k - 1` digits must add up to exactly their maximum, and the only way to reach the maximum is to take the `k - 1` biggest digits. So the set is unique, and the greedy answer is the smallest.

One more check: the greedy digits are all different. The remainder `r` is taken only when it is smaller than the next digit `d` in the line 9, 8, 7, ..., so `r` is smaller than every digit already taken. And `r` is never 0, because the loop stops as soon as nothing is left.

**The method, in steps:**

```
if s > 45: print -1
rem = s, d = 9, digits = []
while rem > 0:
    take = min(d, rem)
    add take to digits
    rem = rem - take
    d = d - 1
print digits from smallest to biggest
```

Let's walk `s = 32` with this loop. `rem = 32`: take 9, `rem = 23`. Take 8, `rem = 15`. Take 7, `rem = 8`. Take 6, `rem = 2`. Now `d = 5`, but only 2 is left, so take 2 and `rem = 0`. The digits are 9, 8, 7, 6, 2, printed as `26789`. Check: 2 + 6 + 7 + 8 + 9 = 32, all different, 5 digits, and 4 digits reach only 30. Correct.

A second walk, close to the wall: `s = 43`. Take 9, 8, 7, 6, 5, 4 and 3: that is 42, and `rem = 1`. Now `d = 2`, so take the remainder 1. The digits 1, 3, 4, 5, 6, 7, 8, 9 give `13456789`. Check with step 2: 7 digits reach at most 42, so 8 digits are needed, and the first digit must be at least 43 - 42 = 1. Our first digit is 1. Correct.

**Why does 0 never appear?** A 0 cannot be the first digit. Anywhere else it makes the number 1 digit longer and adds nothing to the sum, and by step 1 a longer number is bigger. So the best code never contains 0, and the greedy never takes it: it stops as soon as `rem` is 0.

**Wrong turn 1: "the remainder, then a 9".** From the small cases 19, 29, ..., 89 a quick guess is: for `s` from 10 up, print `s - 9` and then a 9. It matches every `s` from 10 to 17, and the samples. **But this gives the wrong answer!** For `s = 18` it prints `99`, which repeats the 9. For `s = 20` it prints `119`, whose digits add up to only 11. The guess was built from cases that all had 2 digits, and it never asked how many digits the answer needs. That is exactly the misconception of this chapter: the pattern fitted, and nobody proved it.

**Wrong turn 2: "as many nines as possible".** Another familiar trick is the smallest number with digit sum `s` when digits may repeat: `s % 9` first, then `s / 9` nines. For 13 it gives 49 and for 17 it gives 89, both right. For 18 it gives 99: wrong, because the 9 repeats. The trick solves a different problem, the one without the "different" rule.

**Wrong turn 3: forgetting `-1`.** The greedy loop above, written as `for d = 9 down to 1`, simply stops when the digits run out. For `s = 46` it ends with 1 left over and prints `123456789`, whose digit sum is 45, not 46. The check `s > 45` must come first.

> **Note:** A pattern from small cases is a guess, not an answer. The guess "remainder then 9" was right on 8 values in a row and then wrong forever after. Ask *why* the pattern holds; if you cannot say why, test the first case where your reason would break, here `s = 18`.

**C++.** Everything fits in `int`. Build the digits in a `string`, then `reverse` it, or collect them in a vector and print from the back. Do not build the answer as an `int` by multiplying by 10: it works here because the answer is at most 123456789, but the string version has no limit to worry about and prints exactly what we built.

**Java.** Use a `StringBuilder` for the digits and call `reverse()` once. Append the character `(char) ('0' + take)`, not the number `take` plus `'0'` as an `int`, or you will print numbers like 57 instead of digits. Collect all answers in 1 `StringBuilder` and print once.

**Python.** `min(d, rem)` and a list of digits are enough; join them as strings at the end.

## Writing The Solution

Before typing, check:

- Is `s > 45` handled first, with `-1`?
- Does the loop stop when `rem` becomes 0, so no 0 digit is added?
- Are the digits printed from smallest to biggest?
- Are `rem` and `d` reset for every test?

[[code-tabs]]

All 5 versions do the same thing. They check the limit 45. Then they take 9, 8, 7, ... while the remainder allows it, and the last digit taken is the remainder itself. The digits were collected biggest first, so they are reversed before printing. Each test adds 1 line, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1: `s = 5`, `13`, `17` and `9`.

[[visual:digits-dry-run]]

For `s = 5` the loop takes 5 at once, since 9 is too big. For `s = 13` it takes 9 and then the remainder 4, and prints `49`. For `s = 17` it takes 9 and then 8, and the remainder is 0, so it prints `89`. For `s = 9` it takes the 9 and stops. The output is 5, 49, 89, 9, the same as the expected output.

The edge cases by hand:

- `s = 1`: take 1, print `1`. The smallest `s`.
- `s = 9` and `s = 10`: `9` and `19`. The switch from 1 digit to 2 digits.
- `s = 17` and `s = 18`: `89` and `189`. The switch from 2 digits to 3, caused only by the "different" rule.
- `s = 45`: `123456789`, every non-zero digit once.
- `s = 46` up to `60`: `-1`.

Then a stress test against the brute force on all 60 values:

```
echo "1 0 all" | python3 gen.py > t.in
python3 brute.py < t.in > a.out
python3 reference.py < t.in > b.out
cmp a.out b.out && echo same
```

They agree on all 60 values. Both pattern versions differ from the reference, and on exactly the same values.

Let's count those exactly, because a stress test should give numbers, not feelings. The "remainder then 9" version prints a 2-digit or 3-digit string for every `s` from 18 to 45, and none of those is right, so it differs on 28 values. The "nines" version prints `s % 9` and nines; from 18 to 45 every such string has at least 2 nines, so it also differs on all 28. Both agree with the reference on `s` from 1 to 17 and from 46 to 60, which is why the samples did not catch them.

> **Note:** The samples of a problem often cover only the easy region. Here every sample has `s ≤ 17` or `s > 45`. Run your own cases right after each "turning point" of your reasoning: after 9, after 17, after 45.

**Time complexity:** O(1) per test: the loop takes at most 9 digits. O(`t`) in total.

**Space complexity:** O(1) per test, plus the output.

Interesting observations:

- **Count first, then arrange.** The number of digits matters more than any digit, so the proof first minimises the count, then the first digit.
- **The biggest digits go last.** To keep the first digit small, the other digits should carry as much of the sum as they can, so they are 9, 8, 7, ...
- **45 is a hard wall.** Different digits add up to at most 0 + 1 + ... + 9 = 45, so the `-1` case is easy once you think of it, and easy to forget if you do not.

How we tested it:

- The brute force over all 1024 digit sets checked every `s` from 1 to 60.
- Values 18 to 45 catch both pattern guesses.
- Values 46 to 60 catch the missing `-1`.
- Many tests in 1 input check that `rem` and `d` are reset.

Common mistakes:

- Guessing "remainder then 9" from 2-digit cases.
- Allowing repeated digits.
- Forgetting the `-1` for `s > 45`.
- Printing the digits biggest first, like `94` instead of `49`.
- Starting the number with 0.

Related problems in this chapter: `distinct-digit-year` (another digits question where "all digits different" is the rule) and `lucky-digits-count` (counting numbers built from a few allowed digits).

Interview follow-ups:

- **What if digits may repeat?** Then the trick of wrong turn 2 is the right answer: `s % 9` first, then `s / 9` nines, and every `s` has an answer.
- **What if we want the largest number instead?** Now more digits is better, so take the smallest digits 0, 1, 2, ... while they fit, add what is left to the biggest of them, and write the digits biggest first. For `s = 10` the digits 0, 1, 2, 3 and 4 add up to exactly 10, so the answer is `43210`.
- **What if one digit, say 9, is forbidden?** The same proof works with the digits 8, 7, 6, ... taking the place of 9, 8, 7, ...; the limit becomes 36 instead of 45.
- **What if we must use exactly `k` digits?** Then the sum must lie between the `k` smallest and the `k` biggest digits, and the same "first digit as small as possible" argument picks them 1 by 1.

**Revision card:** digits must be different, so the sum is at most 45 (`-1` above that). Take 9, 8, 7, ... while they fit, then the remainder, and print smallest first. Proof: fewer digits first, then the smallest first digit. Traps: "remainder then 9", repeated nines, no `-1`.

**First ask what the digits of the answer look like, guess from small cases, and then prove the guess before you trust it.**
