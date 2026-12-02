## Problem

**Given `n` feature masks (bits 0 to 29), print the AND of all of them, the OR of all of them, and how many features are on for exactly 1 student.**

```
Input:
4
13 7 5 12

Output:
4 15 1
```

In binary the masks are `1101`, `0111`, `0101` and `1100`. Only feature 2 is on for all 4 students, so the AND is `0100 = 4`. Every feature from 0 to 3 is on for someone, so the OR is `1111 = 15`. Feature 1 is the only feature with exactly 1 student (the second one), so the count is 1.

## Understand The Problem

Let's not jump to code. There are 3 questions hidden in 1 line, and each needs its own idea. Let's take them apart.

A mask is a row of 30 switches. **Bit `b` of `a[i]` is 1 when feature `b` is on for student `i`**, with bits numbered from 0. So it helps to picture the input as a table: `n` rows (students) and 30 columns (features), each cell 0 or 1. All 3 answers are about the **columns**:

- **The AND:** the columns that are 1 in **every** row. As a mask.
- **The OR:** the columns that are 1 in **at least 1** row. As a mask.
- **The count:** the number of columns that are 1 in **exactly 1** row. As a plain number, not a mask.

Seen this way, each column is independent. What happens in feature 3 never affects feature 7. That is the key property of AND, OR and XOR: they work **bit by bit**, with no carries between bits like in addition.

Let's check on the example, column by column:

- feature 0: students 1, 2, 3 have it. 3 students.
- feature 1: only student 2. 1 student.
- feature 2: all 4 students.
- feature 3: students 1 and 4. 2 students.

The AND has feature 2 only: 4. The OR has features 0 to 3: 15. Exactly 1 student: only feature 1. Count 1.

The shape of the solution, before we know it:

```
read the n masks
all_and = features in every mask
any_or  = features in some mask
once    = number of features in exactly 1 mask
print all_and any_or once
```

We do not know the code yet, but we know that every answer is a question about columns.

> **Note:** In an interview, say out loud what each output is: a mask or a count. Here the first 2 are masks (we print the number whose bits are the features), and the third is a count of features. Mixing them up is an easy slip.

### Questions about the input

- How many students? **From 1 to 5 · 10^4.**
- How many features? **30, numbered 0 to 29.**
- How big is a mask? **From 0 to 2^30 - 1 = 1073741823.** It fits in a 32-bit `int`, with bits 30 and 31 always 0.
- Can a mask be 0? **Yes.** A student with nothing on makes the AND 0.

### Questions about the output

- Can the AND be 0? **Yes,** often: it is 0 when every feature is off for at least 1 student.
- Can the count be 0? **Yes,** when every feature has 0 or at least 2 students.
- How big can the count be? **At most 30.**
- Is the output unique? **Yes.**

Short questions, but 1 of them matters a lot: there is always at least 1 student, so the AND can start from a real mask.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `13 7 5 12` → `4 15 1`.

**Why this example?** Each of the 4 features has a different number of students: 3, 1, 4 and 2. So it tests every case at once: "everyone", "exactly 1", "2" and "3". It is also the example that breaks the XOR idea, as we will see.

**Example 2:** `1073741823` → `1073741823 1073741823 30`.

**Why this example?** 1 student with all 30 features. With 1 student, the AND and the OR are both that mask, and every feature that is on has exactly 1 student. It also checks feature 29, the highest one, which a loop with the wrong bound misses.

**Example 3:** `0 6 6 6 1` → `0 7 1`.

**Why this example?** The first student has nothing on, so the AND must be 0 at once. Features 1 and 2 have 3 students each, an odd number, and feature 0 has 1. A solution that uses XOR counts 3 features here instead of 1.

Let's start from student 1 on Example 1 and build the 2 easy answers by hand:

- AND: start with the first mask, `1101`. `1101 & 0111 = 0101`. `0101 & 0101 = 0101`. `0101 & 1100 = 0100`. The AND is 4.
- OR: start with 0. `0 | 1101 = 1101`. `1101 | 0111 = 1111`. Then it stays `1111`. The OR is 15.

For the count, we counted the students in each column above: 3, 1, 4, 2. Exactly 1 student: 1 feature. That is the brute force, in words.

Observations:

- **AND starts from "all ones", OR starts from 0.** These are the values that do not change the result: `x & all_ones = x` and `x | 0 = x`. Starting the AND at 0 would kill every bit, because `0 & x = 0`.
- **Each feature is a separate column.** We can answer the count by looking at 1 bit at a time.
- **The count needs to tell 3 states apart for each feature:** 0 students, exactly 1, and 2 or more. A mask of 1 bit per feature can hold only 2 states. So 1 mask is not enough; 2 masks are.
- **Every number is below 2^30,** so 32-bit integers are enough everywhere.

### Brute force

The plain way is to count the students for every feature.

```
all_and = 0, any_or = 0, once = 0
for b = 0 to 29:
    users = number of i with bit b of a[i] equal to 1
    if users == n:  all_and = all_and + 2^b
    if users >= 1:  any_or = any_or + 2^b
    if users == 1:  once = once + 1
print all_and, any_or, once
```

This is clearly correct: it is the column table, read column by column.

Is it too slow? It does `30 · n` bit checks, at most `30 · 5 · 10^4 = 1.5 · 10^6`. That is fast in every language. So the brute force is not too slow; it is honest and simple. Its weak spot is the loop bound: `b < 29` or `b <= 28` quietly drops feature 29. We keep it as our checker, `brute.py`, and look for a pass that uses whole masks instead of single bits.

> **Note:** When the numbers have a small, fixed number of bits, a loop over the bits is often good enough. The bit-parallel version below is worth learning because the same trick (2 masks for "once" and "twice") comes back in harder problems.

### Optimal

The AND and the OR are 1 line each:

```
all_and = a[0]
any_or  = 0
for each mask m:
    all_and = all_and & m
    any_or  = any_or | m
```

Now the count. The first idea that comes to many people is XOR, because the chapter taught that `x ^ x = 0`: "XOR cancels the pairs, so whatever is left appeared once".

**But this gives the wrong answer!** Let's try it on Example 1: `1101 ^ 0111 = 1010`, `1010 ^ 0101 = 1111`, `1111 ^ 1100 = 0011`. The XOR is `0011`, which has 2 bits: features 0 and 1. But feature 0 has **3** students. XOR does not answer "exactly 1"; it answers "**an odd number**". A bit of the XOR is 1 when the column has 1, 3, 5, ... ones. With 3 students, 2 of them cancel and the third survives. The lesson: XOR tracks the **parity** of a count, not the count. It works for "every value appears twice except one", and fails as soon as a value can appear 3 times.

So we need to tell "1" from "2 or more" for every feature, in parallel. We keep **2 masks**:

- `seen`: the features that **at least 1** of the students so far has.
- `more`: the features that **at least 2** of the students so far have.

When a new mask `m` arrives:

```
more = more | (seen & m)
seen = seen | m
```

`seen & m` is the features that this student has **and** that someone before already had. Those features now have at least 2 students, so they join `more`. Then the student's features join `seen`. **The order matters:** if we updated `seen` first, `seen & m` would be all of `m`, and every feature would land in `more` at its first student.

At the end:

```
once = seen & ~more
```

`~more` has 1s at the features that do **not** have 2 or more students. So `seen & ~more` is the features with at least 1 student but not 2: exactly 1. The count we print is the number of 1 bits in `once`, its **popcount**. And `seen` itself is the OR of all masks, so we do not need a separate `any_or`.

Let's walk Example 1:

- start: `seen = 0000`, `more = 0000`, `all_and = 1101`.
- student 1, `m = 1101`: `seen & m = 0000`, so `more = 0000`. `seen = 1101`. `all_and = 1101`.
- student 2, `m = 0111`: `seen & m = 0101`, so `more = 0101`. `seen = 1111`. `all_and = 0101`.
- student 3, `m = 0101`: `seen & m = 0101`, so `more = 0101`. `seen = 1111`. `all_and = 0101`.
- student 4, `m = 1100`: `seen & m = 1100`, so `more = 1101`. `seen = 1111`. `all_and = 0100`.
- end: `once = 1111 & ~1101 = 0010`. 1 set bit.

We print `4 15 1`. In decimal, `more` went 0, 5, 5, 13 and `seen` went 13, 15, 15, 15, which is what the dry run below shows.

Example 3 is the one where XOR fails, so let's check the masks there too. The masks are `000`, `110`, `110`, `110`, `001`. After the first student nothing is seen and the AND is already 0. The second student puts `110` into `seen`. The third shares both features, so `more = 110`. The fourth changes nothing. The last student has `001`, which `seen` does not have yet, so `more` stays `110` and `seen` becomes `111`. At the end `once = 111 & ~110 = 001`: 1 feature, feature 0. The XOR of the same masks is `111`, 3 features, because features 1 and 2 have 3 students each, an odd number.

**Why is it correct?** Look at 1 feature `b`, since all bits are independent. Before any student, bit `b` is 0 in both masks. At the first student who has `b`, bit `b` of `seen` is still 0, so `seen & m` has 0 there and `more` does not change; then `seen` gets bit `b`. At the second such student, bit `b` of `seen` is already 1, so `seen & m` has it, and `more` gets bit `b`. After that both bits stay 1, because OR never clears a bit. So at the end: 0 students means `seen = 0`; exactly 1 means `seen = 1, more = 0`; 2 or more means `more = 1`. `seen & ~more` picks exactly the middle case.

**Counting the bits.** There are 3 good ways:

- The loop `while (x != 0) { x = x & (x - 1); count++; }`. `x - 1` turns the lowest 1 bit into 0 and the zeros below it into 1s, so `x & (x - 1)` clears exactly the lowest 1 bit. The loop runs once per set bit.
- C++: `__builtin_popcount(x)` for an `unsigned int` or `int` (and `__builtin_popcountll` for 64 bits).
- Java: `Integer.bitCount(x)` (and `Long.bitCount` for a `long`).

**C++: 3 masks in 1 pass, then 1 popcount.**

```cpp
int all_and = a[0];
int seen = 0;
int more = 0;
for (int i = 0; i < n; i++) {
    int m = a[i];
    all_and &= m;
    more |= seen & m;
    seen |= m;
}
int once = seen & ~more;
cout << all_and << ' ' << seen << ' ' << __builtin_popcount(once) << '\n';
```

`~more` sets bits 30 and 31 too, but `seen` has 0 there, so the AND clears them again. That is why `seen & ~more` never has a stray bit above 29, and `int` is safe.

**Java: the same with `Integer.bitCount`.**

```java
int all_and = a[0];
int seen = 0;
int more = 0;
for (int i = 0; i < n; i++) {
    int m = a[i];
    all_and &= m;
    more |= seen & m;
    seen |= m;
}
int once = seen & ~more;
System.out.println(all_and + " " + seen + " " + Integer.bitCount(once));
```

Starting `all_and` at `a[0]` is the same as starting it at all ones. If you prefer all ones, use `-1` in Java and C++ (every bit set), never 0.

## Writing The Solution

If the 2 masks are clear, this part is short. Sanity checks first:

- Does the AND start from the first mask (or all ones), not from 0?
- Is `more` updated **before** `seen`?
- Is the count the popcount of `seen & ~more`, not of the XOR?
- If you loop over bits, does the loop reach bit 29?
- Are the 3 numbers printed in the right order: AND, OR, count?

[[code-tabs]]

All 5 programs make 1 pass with the same 3 masks. Python counts the bits with `bin(once).count("1")`; C and JavaScript use the loop `once &= once - 1`; C++ uses `__builtin_popcount` and Java `Integer.bitCount`. JavaScript's bit operators are 32-bit, which is fine because every mask is below 2^30. Java reads the 5 · 10^4 masks with the `In` reader.

## Testing / Reflection

Let's run the code on Example 1 and watch `seen` and `more` grow.

[[visual:flags-dry-run]]

Student 1 fills `seen` with 13. Student 2 shares features 0 and 2 with it, so `more` becomes 5. Student 4 shares feature 3, and `more` becomes 13. At the end only feature 1 is in `seen` but not in `more`.

**Time complexity:** O(n). Each mask costs 4 bit operations, and the popcount at the end costs at most 30 steps. The brute force is O(30 · n), also fast, but it looks at every bit separately.

**Space complexity:** O(1) besides the input, since we keep only 3 masks. (Our programs store the masks in an array, which is O(n); reading them 1 by 1 would also work.)

Interesting observations:

- **AND, OR and XOR work column by column.** Bits never affect each other, so 1 operation answers 30 small questions at once.
- **Every operation has a neutral start.** AND starts from all ones, OR and XOR from 0. Using the wrong one (AND from 0) erases the answer.
- **XOR counts parity, not "once".** It is right only when every count is 1 or even.
- **2 masks hold 3 states per bit.** `seen` and `more` together say "0", "1" or "2 or more" for every feature.
- **`x & (x - 1)` clears the lowest set bit.** Repeating it counts the set bits.

How we tested it:

- The brute force, counting each column, checked every small test.
- Tests where many features have exactly 3 students catch the XOR idea.
- Every test with at least 1 common feature catches the AND that starts at 0.
- Tests where feature 29 has exactly 1 student catch a bit loop that stops at 28.
- Tests where everyone has the same mask check the count 0.
- Tests with many students and short numbers check speed.

Common mistakes:

- Starting the AND at 0.
- Using XOR for "exactly 1".
- Updating `seen` before `more`.
- Looping over bits with `b < 29`.
- Printing the mask `once` instead of its popcount.
- Forgetting that a student with mask 0 makes the AND 0.

Related problems in this chapter: `extra-parcel-code` (where XOR is the right tool, because every other code appears in pairs), `flip-count-between-codes` (popcount of an XOR), `lamp-row-toggle` (set, clear and flip single bits), and `best-and-pair` (the largest AND of 2 values, a harder question about AND).

Interview follow-ups:

- **How many features exactly 2 students have?** Add a third mask, `more3`, for "at least 3": update `more3 |= more & m`, then `more |= seen & m`, then `seen |= m`. Exactly 2 is `more & ~more3`.
- **What if the masks are 64 bits wide?** Use `unsigned long long` in C++ and `long` in Java, with `__builtin_popcountll` and `Long.bitCount`. Any single-bit mask must then be built with `1ULL << b` in C++ and `1L << b` in Java, because `1 << 40` on a 32-bit `int` is undefined in C++ and wraps the count in Java.
- **Which feature is the most popular?** That needs the actual count per feature, so the per-bit counting loop (30 counters) is the right tool there.
- **Every value appears 3 times except 1. Find it.** Count each bit modulo 3, or use the same 2-mask idea with states 0, 1, 2. That is `thrice-seen-but-one` later in this chapter.
- **What if students keep joining and you must answer after each one?** The 3 masks update in O(1) per student, so you can answer after every update.

**Revision card:** `all_and = a[0]`, then `&= m`; `seen |= m` is the OR; `more |= seen & m` before `seen |= m`; count = popcount(`seen & ~more`); never XOR for "exactly 1"; O(n).

**XOR knows only odd or even; when the question is "exactly once", give each bit 2 masks of memory and let them say 0, 1 or many.**
