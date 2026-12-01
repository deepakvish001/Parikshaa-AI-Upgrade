## Problem

**For every student in roll-number order, count the later students with a strictly lower score: for each `i`, how many `j > i` have `a[j] < a[i]`.**

```text
Input          Output
5              3 1 2 0 0
5 2 6 1 3
```

5 is above 2, 1 and 3 after it: 3. 2 is above 1: 1. 6 is above 1 and 3: 2. Nothing after 1 or after 3 is lower: 0 and 0.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is "do you want one total or one number per student?" A total is the inversion count from two problems ago; one number per student needs a new trick.

Let's break the statement into its **key parts**:

- We get `n` scores `a[0..n-1]`, in roll-number order.
- For **each** student we print **one number**, so the output has `n` numbers.
- Student `i` counts the students **after** it (`j > i`), never before.
- Only **strictly lower** scores count. Equal scores do not.
- Scores can be **negative** (negative marking).

Before any logic, let's write the shape of the function we will fill in:

```cpp
void countSmaller(const vector<int>& a, vector<int>& idx, vector<int>& tmp, vector<int>& cnt, int lo, int hi) {
    // base case: one student, nothing to the right inside this part
    // sort both halves of idx by score, with their own counts (leap of faith)
    // merge: when a left student goes out, add the right students that already went out
}
```

We don't know every line yet. But we know the function returns nothing: it fills `cnt`, one number per student, and leaves `idx` sorted by score.

### Questions about the input

- Can `n` be 1? **Yes.** The answer is a single `0`.
- Can scores repeat? **Yes**, and equal scores must not be counted.
- Can scores be negative? **Yes**, down to `-10^9`. We only compare them, so the sign changes nothing.
- How many students? **Up to `5 · 10^4`.**

### Questions about the students

- Does a student compare with themselves? **No.** Only `j > i`.
- Does a student before me with a lower score matter? **No.** Only later students count. The direction is part of the question.
- If two students have the same score, do they get the same answer? **Not always.** `4 1 4` gives `1 0 0`: the first 4 has the 1 after it, the second 4 has nobody after it.

### Questions about the output

- How big is one answer? At most `n - 1`, when every later student is lower. **It fits in an `int`.**
- How many numbers do we print? **`n`**, on one line, in roll-number order.
- What is the last number? **Always 0**: nobody comes after the last student.
- What do all the answers add up to? **The inversion count of the list**, because every out-of-order pair `i < j`, `a[i] > a[j]` is counted exactly once, by student `i`.

> **Note:** The last answer is a free check. Add up your output and compare it with an inversion counter you already trust. If the totals differ, some pairs are lost or counted twice; if the totals agree but the samples fail, the counts are going to the wrong students.

### Choosing the data

Three arrays of size `n` carry the whole solution. `a` holds the scores and is never changed. `cnt` holds one answer per student and is only ever added to. `idx` holds student numbers and is the only thing that gets sorted. Keeping these roles separate is what makes the code safe: whatever happens inside the recursion, `a[s]` is always the score of student `s` and `cnt[s]` is always the answer of student `s`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 3   ->  0 0
```

**Why this example?** The tie rule in its smallest form. The second 3 is not lower than the first, so the first student gets 0.

```text
30 40 10 20   ->  2 2 0 0
```

**Why this example?** Every count comes from **across** the middle: 30 and 40 are on the left, 10 and 20 on the right, and each left student is above both right students. Inside the halves nothing is out of order.

```text
5 2 6 1 3   ->  3 1 2 0 0
```

**Why this example?** It is the second sample. Some counts come from inside a half (5 is above 2 on its own side) and some from across. We will run it by hand. The sum `3 + 1 + 2 + 0 + 0 = 6` is the inversion count of the list.

Some observations:

- Every out-of-order pair `(i, j)` adds 1 to the answer of the **left** student `i`. So this is the inversion count, but split by the left student of each pair.
- As before, a pair is inside the left half, inside the right half, or across. The recursion can handle the pairs inside each half; the merge must handle the pairs across.
- For the pairs across, each left student needs **its own** number: how many right students are lower. The order inside the halves still does not matter, so both halves may be sorted.
- In the merge, look at the moment a **left** student goes out. The right students that have already gone out are exactly the right students with a **lower** score (a tie would have let the left student go first). There are `j - (mid + 1)` of them.

That last observation is the whole trick. In the inversion counter we counted when a **right** number went out, and added `mid - i + 1`, the waiting left numbers. That gives the right total, but the count belongs to `mid - i + 1` different left students at once. Now we count from the other side: when a **left** student goes out, we add the right students already out to that one student.

Recap of what we need:

1. Every out-of-order pair adds 1 to its **left** student.
2. Pairs inside a half: recursion. Pairs across: the merge.
3. In the merge, a left student collects `j - (mid + 1)`, the right students already out.

### Brute force

For each student, look at everyone after them:

```python
cnt = [sum(1 for j in range(i + 1, n) if a[j] < a[i]) for i in range(n)]
```

Correct, and our checker. But it is `n(n-1)/2` comparisons: `1.25 · 10^9` for `5 · 10^4` students. That is around a second even in C++, and several seconds in Java or Python.

```text
n        scan checks n(n-1)/2    merge steps about n * log2(n)
100      4950                    664
5000     12497500                61439
50000    1249975000              780482
```

Here is a complexity check.

- `O(n^2)`: the scan. Too slow.
- `O(n log n)`: the inversion counter's shape, if each merge can give every left student its across-count in linear time. The last observation says it can.

### The trap: the numbers move

The natural first attempt takes the inversion counter, sorts the scores themselves, and keeps a `cnt` array next to them:

```python
while i <= mid and j <= hi:
    if a[i] <= a[j]:
        cnt[i] += j - (mid + 1)
        tmp[k] = a[i]
        i += 1
    else:
        tmp[k] = a[j]
        j += 1
    k += 1
```

On the second sample this prints `2 2 2 0 0` instead of `3 1 2 0 0`. Why? After the first merges, the left part `5 2 6` has become `2 5 6`. In the top merge, when 5 goes out, it is at **place 1** of the array, so the code adds to `cnt[1]`, which is the answer slot of **student 2** (score 2), not of student 1 (score 5). The scores moved; the answer slots did not.

Why is this bug hard to see? On a list of two students it is correct: nothing has moved yet when the only merge runs. On the first level of any list it is correct too. It only goes wrong when a merge works on a part that an earlier merge has already reordered. Small hand tests often miss that, which is why the stress test below uses lists of up to 12 students.

**Lesson: when you sort, anything you store by position stops meaning what it meant. Either move the extra data together with the values, or do not move the values at all.**

There are two clean fixes:

1. **Move pairs.** Sort pairs `(score, student)` and keep the counts by student number. Each merge moves both parts of a pair together.
2. **Move only student numbers.** Keep the scores where they are, and sort an array `idx` of student numbers by their scores. Then `a[idx[k]]` is the score at place `k`, and `cnt[idx[k]]` is that student's answer, wherever the student has moved.

Here is the first fix, for comparison. Each item is a pair, and Python compares pairs by score first; on equal scores we must still let the left side go first, so the merge compares only the scores:

```python
# items[k] = (score, student); counts are kept by student number
if items[i][0] <= items[j][0]:
    cnt[items[i][1]] += j - (mid + 1)
```

Both work. The second one is lighter: the array being sorted holds plain integers, and the scores and counts never move. It is a pattern worth learning: **sort indexes, not values, when the answer is per element.**

### Optimal

Merge sort on `idx`:

- **Base case:** `lo >= hi`. One student; there is nobody to their right inside this part. Nothing to add.
- **Recursive case:** `mid = (lo + hi) / 2`. By the **leap of faith**, the two calls add to `cnt` every pair inside their own halves and leave `idx[lo..mid]` and `idx[mid+1..hi]` sorted by score.
- **Combine:** merge the two halves of `idx`, comparing `a[idx[i]]` with `a[idx[j]]`. When the left student goes out (on `<=`), add `j - (mid + 1)` to `cnt[idx[i]]`. When the right half is used up, the remaining left students go out in the leftover loop; each of them also gets `j - (mid + 1)`, which is now the whole right half.

```python
def count_smaller(a, idx, tmp, cnt, lo, hi):
    if lo >= hi:
        return
    mid = (lo + hi) // 2
    count_smaller(a, idx, tmp, cnt, lo, mid)
    count_smaller(a, idx, tmp, cnt, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[idx[i]] <= a[idx[j]]:
            cnt[idx[i]] += j - (mid + 1)
            tmp[k] = idx[i]
            i += 1
        else:
            tmp[k] = idx[j]
            j += 1
        k += 1
    while i <= mid:
        cnt[idx[i]] += j - (mid + 1)
        tmp[k] = idx[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = idx[j]
        j += 1
        k += 1
    idx[lo:hi + 1] = tmp[lo:hi + 1]
```

Why is `j - (mid + 1)` right? At the moment the left student `s = idx[i]` goes out, the right students `idx[mid+1..j-1]` have already gone out. The merge outputs scores in non-decreasing order, and on equal scores the left side goes first. So every right student already out has a score `< a[s]`, and every right student still waiting has a score `>= a[s]`. The first group is exactly the right students that are lower than `s`, and all of them are after `s` in the original list (the right half comes after the left half).

Let's run it by hand on the second sample, `5 2 6 1 3`. Students are numbered 1 to 5; `idx` holds 0-based numbers, but we will write roll numbers `r1..r5` to keep it readable.

```text
[0..4]  r1=5 r2=2 r3=6 r4=1 r5=3                mid = 2
├── [0..2]  r1=5 r2=2 r3=6                      mid = 1
│   ├── [0..1]  r1=5 r2=2
│   │   merge [r1=5] + [r2=2]: r2 out first; r1 out in leftover, +1   cnt r1 = 1
│   │   idx part -> r2 r1  (scores 2 5)
│   └── [2..2]  r3=6
│   merge [r2=2 r1=5] + [r3=6]: r2 out +0, r1 out +0; r3 leftover
│   idx part -> r2 r1 r3  (scores 2 5 6)
└── [3..4]  r4=1 r5=3
    merge [r4=1] + [r5=3]: r4 out +0; r5 leftover
    idx part -> r4 r5  (scores 1 3)
merge [r2 r1 r3] + [r4 r5]   (scores 2 5 6 and 1 3)
```

The top merge, step by step:

```text
left waiting       right waiting   compare      out    adds to
r2=2 r1=5 r3=6     r4=1 r5=3       2 <= 1? no   r4     -
r2=2 r1=5 r3=6     r5=3            2 <= 3? yes  r2     cnt r2 += 1  (r4 is out)
r1=5 r3=6          r5=3            5 <= 3? no   r5     -
r1=5 r3=6          -               leftover     r1     cnt r1 += 2  (r4, r5 out)
r3=6               -               leftover     r3     cnt r3 += 2  (r4, r5 out)
```

Here is how `idx` looks after each level, written as roll numbers with their scores:

```text
start            r1(5) r2(2) r3(6) r4(1) r5(3)
after [0..1]     r2(2) r1(5) r3(6) r4(1) r5(3)
after [0..2]     r2(2) r1(5) r3(6) r4(1) r5(3)
after [3..4]     r2(2) r1(5) r3(6) r4(1) r5(3)
after [0..4]     r4(1) r2(2) r5(3) r1(5) r3(6)
```

The scores array `a` never changes. At the end `idx` lists the students from the lowest score to the highest.

Final counts: `r1 = 1 + 2 = 3`, `r2 = 1`, `r3 = 2`, `r4 = 0`, `r5 = 0`. Printed in roll order: `3 1 2 0 0`. The two biggest additions happened in the **leftover loop**: forgetting to add there is a common bug.

Look at the first merge, `[r1=5] + [r2=2]`. The left student r1 never goes out inside the main loop; the right half empties first, and r1 goes out in the leftover loop with `j - (mid + 1) = 1`. That 1 is the pair `(5, 2)`, a pair **inside** the left part of the top level, found two levels down.

The example `30 40 10 20` shows a merge where all counts come from the leftover loop. Both halves are already in order, so the bottom merges add nothing; at the top:

```text
left waiting   right waiting   compare       out   adds to
30 40          10 20           30 <= 10? no  10    -
30 40          20              30 <= 20? no  20    -
30 40          -               leftover      30    student 1 += 2
40             -               leftover      40    student 2 += 2
```

Output `2 2 0 0`. The main loop never sends a left student out here; without the addition in the leftover loop the answer would be all zeros.

Now the first sample, `4 -2 4 0 -2 1`, which has ties. Its top merge has the left part sorted as `r2=-2 r1=4 r3=4` and the right part as `r5=-2 r4=0 r6=1`:

```text
left waiting          right waiting        compare        out   adds to
r2=-2 r1=4 r3=4       r5=-2 r4=0 r6=1      -2 <= -2? yes  r2    cnt r2 += 0
r1=4 r3=4             r5=-2 r4=0 r6=1      4 <= -2? no    r5    -
r1=4 r3=4             r4=0 r6=1            4 <= 0? no     r4    -
r1=4 r3=4             r6=1                 4 <= 1? no     r6    -
r1=4 r3=4             -                    leftover       r1    cnt r1 += 3
r3=4                  -                    leftover       r3    cnt r3 += 3
```

The first row is the tie `-2 <= -2`: the left `-2` (r2) goes first and gets 0, so the later equal `-2` (r5) is not counted for r2. With `<` instead of `<=`, r5 would go out first and r2 would get 1, which is wrong. Adding the counts from the lower levels (r1 got 1 from `[4] + [-2]`, r4 got 1 from `[0] + [-2]`) gives `4 0 3 1 0 0`.

Here are the stack frames of the second sample in order, with what each call adds:

```text
call [0..4]
  call [0..2]
    call [0..1]
      [0..0] base   [1..1] base
    [0..1] merge: r1 +1
      [2..2] base
  [0..2] merge: nothing
    call [3..4]
      [3..3] base   [4..4] base
    [3..4] merge: nothing
[0..4] merge: r2 +1, r1 +2, r3 +2
```

At the deepest point the stack holds `[0..4]`, `[0..2]`, `[0..1]` and one base case: four frames. For `5 · 10^4` students the deepest chain is about 16 frames.

> **Note:** The function returns nothing; it adds into `cnt`. That is fine because every pair is counted in exactly one merge: the merge where its two students first sit in different halves. No call ever adds the same pair twice, so the additions can go straight into the shared array.

Why is it correct overall? By induction on the length of the part: a part of length 1 contains no pair. For a longer part, the two calls add every pair inside their halves (leap of faith), and the merge adds every pair across, each to its left student, exactly once. Pairs of the part are of exactly one of these kinds, so after the call every pair inside `a[lo..hi]` has been added to its left student.

**Another tempting idea: count when a right student goes out.** When a right score goes out, it is lower than all `mid - i + 1` left students still waiting, so add 1 to each of them. That is correct, but it costs up to `mid - i + 1` additions per step, and on a reversed list that is `O(n^2)` again. The left-side version does one addition per left student per merge. **Lesson: when many elements must each get +1 at once, look for the moment when each element can collect its total in one step.**

**A second wrong turn: `<` in the merge.** With `if a[idx[i]] < a[idx[j]]`, an equal right score goes out before the left one and is counted as lower. On `3 3` the output becomes `1 0`. **Lesson: the merge's tie rule decides whether equal values count. Strictly lower means the left side must win ties.**

**A third wrong turn: adding only in the main loop.** If the leftover loop for the left half does not add `j - (mid + 1)`, every left student who outlasts the right half loses its count. On `5 2 6 1 3` that loses the `+1` for r1 at the bottom and the `+2`s at the top, printing `0 1 0 0 0`. **Lesson: the leftover loop is not "just copying". Ask what each element has seen at the moment it leaves.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the array being sorted `idx`, with `idx[k] = k` at the start? Yes.
- Does the merge compare scores, `a[idx[i]] <= a[idx[j]]`, with `<=`? Yes.
- Is the count added to `cnt[idx[i]]` (the student), not `cnt[i]` (the place)? Yes.
- Is `j - (mid + 1)` added in the main loop **and** in the left leftover loop? Yes.
- Is nothing added for right students? Yes: their counts come from merges where they are on the left.
- Is the output printed by student number, `cnt[0]` to `cnt[n-1]`? Yes.
- Is `tmp` made once in `main`? Yes.

`cnt` values are at most `n - 1`, so `int` is enough everywhere here, unlike the inversion total. Their **sum** can be about `1.25 · 10^9`, so if you add them up for a self-check, use a 64-bit variable for that sum.

The output has up to `5 · 10^4` numbers on one line. Build the whole line in one string (or a `StringBuilder`) and print it once; printing number by number with flushes is slow in Java and Python.

In C, `cnt` is made with `calloc`, so every count starts at zero; with `malloc` the counts would start from leftover memory and the answers would be garbage.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: a frame every time a left student goes out and collects the lower scores that went before it.

[[visual:smaller-right-dry-run]]

While you watch, keep your eye on two things. The array `idx` changes after every merge, but `cnt` only grows at the slot of the student who is leaving the left half. And the number added is always `j - (mid + 1)`: the right students already out. In the frames from the leftover loop, `j` has passed the end of the right half, so the addition is the whole right half.

### What is the time complexity?

It is merge sort on `n` integers with one extra addition per left student per merge. Each level costs `O(n)` and there are about 16 levels. The time complexity is `O(n log n)`: about `8 · 10^5` merge steps for `5 · 10^4` students, against `1.25 · 10^9` checks for the scan.

### What is the space complexity?

`idx`, `tmp` and `cnt`, each of `n` integers, and about 16 stack frames: `O(n)` extra space.

### Interesting observations

- The sum of the output is the inversion count. The per-student version contains strictly more information than the total.
- Counting from the left side (`j - (mid + 1)` when a left element leaves) and from the right side (`mid - i + 1` when a right element leaves) give the same total. Only the left-side version gives each count to one element at a time, which is what a per-element answer needs.
- The scores never move. `a` stays exactly as read; only `idx` is sorted. After the call, `idx` is the list of students from the lowest score to the highest, with equal scores in roll order, because the merge is stable.
- The largest possible sum of the output is `n(n-1)/2`, for a strictly falling list, where the answers are `n - 1, n - 2, ..., 0`.
- The mirror question, "how many **earlier** students scored **higher**?", is answered by the same merge from the other side: when a right student goes out, the left students still waiting, `mid - i + 1` of them, are all higher and all earlier. Add that to `cnt[idx[j]]`.

### Common mistakes

- Sorting the scores and keeping counts by place: counts land on the wrong students.
- `<` in the merge: equal scores counted as lower.
- Forgetting the addition in the left leftover loop.
- Adding `mid - i + 1` to `cnt[idx[i]]`: that is the number of left students still waiting, not right students already out.
- Resetting `cnt` inside the recursion: the counts from lower levels are lost.
- Scanning to the right for each student: correct, `O(n^2)`.

### Testing against the brute force

The scan is the trusted checker. Run both on thousands of short lists with scores from a tiny range (ties everywhere) and lengths from 1 to 12. The place-instead-of-student bug fails at once on almost any list where a merge moves something. The `<` bug fails on the first tie across a merge. The leftover bug fails on any list with a big score early. Then add one sanity check that needs no brute force: the sum of your output must equal the inversion count from the earlier problem. This check works on large tests too, where the brute force is too slow. It catches lost and doubled pairs, but not counts that went to the wrong student (the place bug keeps the total right), so it complements the brute force instead of replacing it.

### How the large tests are built

The scan is correct, so it can only be caught by time: our large tests have `5 · 10^4` students, about `1.25 · 10^9` checks for the scan. The `<` bug needs many equal scores across merges, so one large test uses only 3 different scores. The place bug fails on nearly any large list. A reversed list gives the largest answers, from `n - 1` down to 0, and a "high, low, high" list makes big counts that cross the middle of the top merge.

### Edge cases our tests check

One student, a lower score after, an equal score after, the highest and lowest scores, two equal lowest scores, rising scores (all 0), falling scores, all equal, `30 40 10 20`, zigzags with ties, small and big scores in turns, equal pairs in steps, lists with only 3 or a few different scores, and lists of `5 · 10^4` students: random, reversed and "high, low, high".

### Interview follow-ups

- "Count **larger** elements to the right." Negate the scores (or flip the comparison and keep the tie rule so that equal scores still do not count) and run the same code.
- "Count smaller elements to the **left** instead." Reverse the list, run the same code, and reverse the answers: the students before you become the students after you, and "smaller" stays "smaller". Check it on `1 3 2`: the answers to the left are `0 1 1`.
- "Count elements to the right that are smaller **by at least `d`**." The condition is no longer the merge's comparison, so use a separate two-pointer pass before the merge, as in the previous problem, but add per left student.
- "The list changes: scores are added one at a time at the end." Merge sort needs the whole list. A Fenwick tree over the scores handles one student at a time; you will learn it in a later stage.
- "Also print each student's rank by score." After the call, `idx` is already the students sorted by score (ties in roll order), so the rank of `idx[k]` is `k + 1`, for free.
- "Return the actual lower students, not just how many." The output alone can be `n^2 / 2` numbers. Ask about limits before choosing a method.

**Reflection links a new idea to an old one: the inversion counter already found every out-of-order pair; counting from the left side of the merge, and sorting student numbers instead of scores, turns that single total into one answer per student without losing track of who is who.**
