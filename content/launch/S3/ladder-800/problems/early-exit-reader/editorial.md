## Problem

**For each of `t` students you get `n` marks and a pass mark `p`. Print the position, counted from 1, of the first mark that is below `p`, or 0 if no mark is below `p`.**

```
Input:
3
4 33
45 67 89 12
3 40
50 60 70
1 35
20

Output:
4
0
1
```

The first student passes 45, 67 and 89, and fails with 12 in subject 4. The second student has no mark below 40. The third student has 1 subject, and 20 is below 35.

## Understand The Problem

In our own words: Verma ma'am prepares the re-exam notices. For each student she goes through the marks in order and stops at the first subject where the mark is below that student's pass mark. The notice names that subject. A student with no such subject gets no notice, and we print 0 for him.

The phrases that matter:

- **"below `p`".** Below means strictly less: `mark < p`. A mark of exactly `p` passes. So for `p = 33`, the mark 33 passes and 32 fails.
- **"the first mark".** We need the earliest position. Later failed marks do not change the answer.
- **"counted from 1".** The first subject is position 1, so the answer is 1 to `n`, or 0 when there is no failed mark. 0 can never be a real position, which is why it is safe as "none".
- **"`t` students", each with "a line `n p`" and "a line with the `n` marks".** The input is 1 long stream of numbers. The marks of student 2 come right after the last mark of student 1. Nothing in the input says where 1 student ends, except the number `n` at the start of each student.
- **The limits.** `t` is up to 10^4, `n` up to 2 · 10^5, and the sum of `n` over all students is at most 2 · 10^5. The marks are from 0 to 100.

**The clue in the statement.** "The first mark that is below `p`" asks for a scan that can stop at the first hit. "`t` students" in 1 input says that the input is a stream, read student after student. Put these 2 together and you get the real question of this problem: when we already know a student's answer after 2 marks, what do we do with the other marks of that student? The algorithm is 800 rating and easy. The trap is in the reading.

> **Note:** In a multi-test input, the only thing that separates 1 test from the next is the count at its start. If you read fewer numbers than that count says, every later test is read from the wrong place.

## Coming Up With The Solution

**The first question to ask:** when can we stop looking at a student's marks, and when can we stop reading them?

These are 2 different things. Looking is about our answer: once we see the first failed mark, the answer is fixed. Reading is about the input stream: the remaining marks of the student are still in it, and they must be taken out before the next student starts.

Let us check this with small cases.

**Example 1:** `n = 4`, `p = 33`, marks `45 67 89 12`.

**Why this example?** It is the first student of sample 1. The marks 45, 67 and 89 are all at least 33. The mark 12 is below 33, at position 4. The answer is 4. Notice that the failed mark is the last mark of the student. If a program stops reading at this mark, nothing is left behind, and the mistake stays hidden.

**Example 2:** `n = 3`, `p = 40`, marks `50 60 70`.

**Why this example?** No mark is below 40, so the answer is 0. Here every program reads all 3 marks, because it never finds a reason to stop.

**Example 3:** `n = 3`, `p = 50`, marks `10 99 98`, followed by a 2nd student `2 60` with marks `70 80`.

**Why this example?** The 1st student fails at once: 10 is below 50, so the answer is 1. Now watch a program that stops reading at the first failed mark. It has read `3 50 10`. The next numbers in the stream are `99 98 2 60 70 80`. The program now starts the 2nd student: it reads `n = 99` and `p = 98`. Then it reads marks: 2 is below 98, so it prints 1 and stops again. If there were a 3rd student, the leftover `60 70 80` would become that student, with `n = 60`. The real 2nd student has the answer 0, but the program printed 1, and everything after that is garbage too.

**Example 4:** `n = 2`, `p = 33`, marks `33 32`.

**Why this example?** It tests "below". The mark 33 is not below 33, so subject 1 passes. 32 is below 33, so the answer is 2. A program that uses `<=` prints 1.

**Example 5:** 2 students, each with `n = 1`: `1 50` / `20` and `1 50` / `80`.

**Why this example?** Each student has only 1 mark. Even a program that stops reading at the first failed mark has nothing left to skip, because the failed mark is also the last mark. So tests where every `n` is 1 can never catch the bug. A test that catches it needs a failed mark with more marks after it, in the same student.

Here is the stream of Example 3 as the 2 programs see it. Each column is 1 number of the input, in order:

| number in the input | 2 | 3 | 50 | 10 | 99 | 98 | 2 | 60 | 70 | 80 |
|---|---|---|---|---|---|---|---|---|---|---|
| correct program reads it as | `t` | `n` | `p` | mark 1 | mark 2 | mark 3 | `n` | `p` | mark 1 | mark 2 |
| early-`break` program reads it as | `t` | `n` | `p` | mark 1 | `n` | `p` | mark 1 | (unread) | (unread) | (unread) |

The 2 rows agree for the first 4 numbers. After the `break`, 2 marks of student 1 are still in front of the wrong program, and it takes them as `n` and `p` of student 2. From then on every number has the wrong meaning.

**The tempting wrong turn.** The code below looks natural, and it even feels efficient: why read marks we do not need?

```
for each student:
    read n, p
    first = 0
    for i in 1..n:
        read x
        if x < p:
            first = i
            break          # stops READING the student's marks
    print first
```

Run it on both samples. In sample 1 the 1st student fails at the last mark, the 2nd student never fails, and the 3rd has 1 mark. In sample 2 it is the same: every failed mark is the last mark of its student. So `break` never leaves a mark behind, and the output is right. **But this gives the wrong answer!** On Example 3 it prints `1` and `1` instead of `1` and `0`, and with more students it would go on printing whatever the leftover numbers produce. The hidden tests have students whose first failed mark comes early in a long list, and after the first such student every later answer is read from the wrong place.

### Brute force

The safest way to say the statement in code: read all marks of the student, collect every position with a mark below `p`, and print the smallest one, or 0 if there is none.

```
for each student:
    read n, p, then read all n marks
    failed = [i for i in 1..n if mark[i] < p]
    print min(failed) if failed is not empty, else 0
```

It never stops early, neither in reading nor in looking, so it cannot fall into the trap. It is even fast enough: `O(n)` per student. We use it as the checker in the stress test, because it computes the answer in a different way from the solution.

### Optimal

The clean rule: **first read the whole test, then compute.** In Python, read all tokens of the input at once, take the `n` marks of the student as 1 slice, and move the position `pos` past all of them **before** the scan. In C++ and Java, read the `n` marks into an array first. Then scan the array and stop at the first mark below `p`. That `break` is safe, because it stops only the looking, not the reading.

```
for each student:
    read n, p
    read all n marks into marks[]        # the input is now at the next student
    first = 0
    for i in 1..n:
        if marks[i] < p:
            first = i
            break                        # safe: only stops looking
    print first
```

Why is it correct? For each student, the program reads exactly `n + 2` numbers: `n`, `p` and the `n` marks. So when the next student starts, the stream stands exactly at that student's `n`. By induction, every student is read from the right place. Inside 1 student, the scan goes from position 1 upwards and stops at the first `i` with `marks[i] < p`, which is by definition the first failed subject. If no `i` works, `first` stays 0.

There is a 2nd correct style that does not store the marks: read every mark in the loop, never `break`, and only remember the first failed position, for example with `if (first == 0 && x < p) first = i;`. It reads all `n` marks too. Both styles are fine. The store-then-scan style makes the rule visible, which is why our code uses it.

**The same trap with `return`.** Many people put the work for 1 test into a function, which is a good habit. But a function that reads its own input and returns as soon as it knows the answer has exactly the same bug:

```
int solve() {
    int n, p; cin >> n >> p;
    for (int i = 1; i <= n; i++) {
        int x; cin >> x;
        if (x < p) return i;     // the other marks are never read
    }
    return 0;
}
```

The fix is the same as before: let the function read all `n` marks into a vector first, and only then look for the answer, or keep reading after the answer is known. A `return` is only safe after the last number of the test is read.

The cost is `O(n)` per student and `O(sum of n)` in total, at most 2 · 10^5 numbers.

> **Note:** `break` inside a loop that reads input is almost always a bug in a multi-test problem. Read first, then `break` in a separate loop over the stored values, or keep reading and use a flag.

**C++ details.** Read with `cin` after `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`. A `vector<int> marks(n)` filled by `for (auto &x : marks) cin >> x;` reads exactly `n` numbers. Note that a C++ program with the early `break` does not crash: `cin` happily reads the next student's numbers as marks. That is what makes this bug dangerous: no error, only wrong answers.

**Java details.** Use a fast reader, read the marks into an `int[]`, then scan. Declare `first` **inside** the loop over students. If it lives outside and is only set when a failed mark is found, a student who passes everything prints the answer of the student before.

## Writing The Solution

A checklist from the statement, before typing:

- Do we read exactly `n` marks for every student, also when the answer is known early?
- Is the test `mark < p`, so that a mark equal to `p` passes?
- Do we print positions counted from 1, and 0 for no failed mark?
- Does `first` start from 0 for every student?

[[code-tabs]]

All 5 versions first read the student's `n` marks, then scan them. The Python and JavaScript versions move the position past the marks before the scan. The C++ and Java versions read the marks into an array. The `break` in each version is inside the scan, never inside the reading.

## Testing / Reflection

Let us watch the code on sample 1.

[[visual:early-exit-dry-run]]

For the 1st student the position moves past all 4 marks, then the scan finds 12 at position 4. For the 2nd student the position moves past 3 marks and the scan finds nothing: 0. For the 3rd student the position moves past 1 mark, and 20 is below 35: 1.

First run the 2 samples. Then run cases built to break the wrong ideas:

- Example 3, `3 50` / `10 99 98` and `2 60` / `70 80`: expected `1` and `0`. The early `break` while reading prints `1` and `1`.
- `2 33` / `33 32`: expected 2. The `<=` version prints 1.
- A failing student followed by a passing student: the 2nd answer must be 0. A version that keeps `first` from the student before prints the old position.
- 1 student with 2 · 10^5 marks where the 1st mark fails: expected 1, and the program must still read all the other marks before it ends.

**How to build a breaking test yourself.** You need 2 things in 1 input: a student whose first failed mark has more marks after it, and at least 1 more student after him. The smallest such input has 2 students: the 1st with marks `10 99`, so the failed mark comes first, and any 2nd student. Write this test before you submit any multi-test solution that stops early; it takes 30 seconds.

Then the stress test: the brute force against the solution on many small random inputs, where `p` is from 30 to 36 and the marks are from 28 to 40, so that failed marks, marks equal to `p` and early answers are all common.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 300 rounds matched. With the early-`break` C++ program in place of the solution, the loop stopped in round 1: among 100 random students, some student always fails before his last mark.

For time: 2 · 10^5 marks take about 0.03 seconds in Python and about 0.01 seconds in C++.

**Time complexity:** O(n) per student, O(sum of `n`) in total.

**Space complexity:** O(n) for 1 student's marks; O(1) with the flag style.

Interesting observations:

- **Stopping early saves nothing here.** The marks must be read anyway, so the early `break` in reading does not even make the program faster. It only makes it wrong.
- **The samples hide this bug by their shape.** When every failed mark is the last of its student, reading stops at the right place by luck.
- **Reading and answering are 2 separate jobs.** Keeping them in 2 separate loops makes the code longer by 1 line and removes the whole class of bugs.
- **The answer 0 is safe as "none"** only because positions start from 1. With 0-based positions you would need -1.

Common mistakes:

- Using `<=` where the statement says "below".
- Printing the 0-based index instead of the position.
- Keeping `first` from the student before.
- **The trap this problem trains: returning early while reading a test.** In a multi-test problem the answer of a test is often known before its input ends: the first failed mark, a 0 in the list, a pair that already works. If your code `break`s out of the reading loop, or `return`s from a function that reads, the rest of that test stays in the input, and the next test reads it as its own `n`. The program does not crash; it just prints wrong answers for every later test. The samples here pass anyway, because their failed marks are all at the end. Before every submit of a multi-test problem, find every `break` and `return` and check that none of them skips the reading of the current test. The safe habit: read the whole test into memory first, then compute.

Related problems: `savings-target-day` in this chapter (a scan that stops at the first day that works, safe because the whole test is read first) and `many-tests-light-reset` in the chapter on reading statements (many tests in 1 input, where each test must start clean).

Interview follow-ups:

- **What if the input is huge and we cannot store a whole test?** Then read the marks 1 by 1 and do not `break`: keep a flag, remember the first failed position, and keep reading until `n` marks are read. The memory is `O(1)`.
- **What if the question were only "does the student have a mark of 0", YES or NO?** It is the same trap in another form. The answer YES is known at the first 0, but the marks after that 0 must still be read before the next student.
- **What if we must print the number of failed subjects too?** The loop must see every mark anyway, so count `mark < p` in the same pass, and keep the first position as before.
- **What if the input gave the marks with -1 at the end of each student, instead of `n` at the start?** Then you must read until that -1 for every student, and the same trap appears: stopping before the -1 leaves marks behind.

**When the answer is known early, stop looking, not reading: every multi-test program must take out all numbers of a test before the next test starts.**
