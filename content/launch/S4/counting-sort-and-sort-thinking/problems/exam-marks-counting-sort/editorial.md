## Problem

**Given the marks of `n` students, each a whole number from 0 to 100, print all of them in non-decreasing order.**

```
Input:
6
45 90 45 0 100 72

Output:
0 45 45 72 90 100
```

The 6 marks come in the order the answer sheets came back. On the notice board they must go from the lowest, 0, to the highest, 100. The mark 45 belongs to 2 students, so it is written twice. That is the whole task: sort the marks.

This is a blank-file problem. The starter has only an empty `main`. You write the reading, the solving and the printing yourself.

## Understand The Problem

Sorting sounds like a task you already know. You learnt bubble, selection and insertion sort, and every language has a library sort. So why is this a problem of its own?

Look at the second constraint. **Every mark is between 0 and 100.** There are up to 2 · 10^5 students, but only **101 possible marks**. So the list is full of repeats. With 2 · 10^5 students and 101 marks, on average every mark is shared by about 2000 students. A sort that compares marks with each other does not use this fact at all. This chapter is about a sort that does.

Let's pin down the details first.

- **Non-decreasing order** means each mark is at least the one before it. Equal marks stand next to each other. We do not say "increasing", because with repeats a strictly increasing order is impossible.
- **Every copy is printed.** If 3 students got 72, the output has 72 three times. We do not print the distinct marks.
- **The output is 1 line** with single spaces between the marks.
- **0 and 100 are both allowed.** A mark of 0 is a real mark, not "absent", and 100 is the full mark. Both ends must be handled.

The shape of the solution, before we know it:

```
read n marks -> put them in order (repeats kept) -> print them on 1 line
```

### Questions about the input

- How many students? **From 1 to 2 · 10^5.** There is always at least 1 mark.
- What can a mark be? **A whole number from 0 to 100.** That is 101 different values, counting both ends.
- Can marks repeat? **Yes, and they will, a lot.** With more than 101 students some mark must repeat.
- Is the input already sorted? **Not in general.** It can be sorted, reversed or mixed.

### Questions about the output

- Is the answer unique? **Yes.** A sorted list of the same marks is always the same list.
- Do we need the student's position? **No.** Only the marks are printed. Two students with 45 look the same on the board, so which 45 comes first does not matter here.
- How big is the output? **Up to 2 · 10^5 numbers,** about 800 KB in the worst case. So the printing must be fast too.

> **Note:** When the values have a **small range** (here 0 to 100) but there are **many of them** (here up to 2 · 10^5), ask: "can I count each value instead of comparing values?" That question turns many sorting tasks into one pass over the input and one pass over the range.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** marks `45 90 45 0 100 72` → `0 45 45 72 90 100`.

**Why this example?** It has a repeat (45 twice), both ends of the range (0 and 100), and the marks come in a mixed order. If your method keeps repeats and handles both ends, it passes this one.

**Example 2:** marks `100 100 100 100 100` → `100 100 100 100 100`.

**Why this example?** Every student got full marks. It is the case that breaks a count array with only 100 boxes, because the mark 100 needs box number 100, and boxes 0 to 99 are only 100 boxes. It also breaks an output loop that stops at 99.

**Example 3:** marks `3 0 3 0 0 99 3` → `0 0 0 3 3 3 99`.

**Why this example?** 2 marks repeat 3 times each. A program that prints each mark only once would print `0 3 99` here, which looks sorted but has lost 4 students.

Now let's do Example 1 the way a teacher with a tally sheet would. She draws 101 boxes labelled 0 to 100. Then she reads the marks from index 0 and makes a tick in the box of each mark:

- index 0, mark 45: a tick in box 45. Box 45 has 1.
- index 1, mark 90: a tick in box 90. Box 90 has 1.
- index 2, mark 45: another tick in box 45. Box 45 has 2.
- index 3, mark 0: a tick in box 0. Box 0 has 1.
- index 4, mark 100: a tick in box 100. Box 100 has 1.
- index 5, mark 72: a tick in box 72. Box 72 has 1.

Now she reads the boxes from left to right, box 0 first. Box 0 has 1 tick: she writes 0. Boxes 1 to 44 are empty: she writes nothing. Box 45 has 2 ticks: she writes 45 45. Then 72, then 90, then 100. The board says `0 45 45 72 90 100`. She never compared 2 marks with each other. The order came from the **order of the boxes**, and the boxes are already in order because their labels are 0, 1, 2, ..., 100.

Observations:

- **The label of a box is the mark itself.** So the mark `x` goes straight into box `x`, with no search.
- **The boxes are sorted by construction.** Reading them from 0 to 100 gives the marks from low to high.
- **A box holds a count, not a list.** Since equal marks look the same, the count is all we need to write them back.
- **The work is 1 pass over the `n` marks and 1 pass over the 101 boxes.** Nothing depends on how mixed the input is.

### Brute force

The first idea most of us have is to sort by comparing. The simplest sorts from the elementary sorts chapter do it like this, for example selection sort:

```
for i = 0 to n - 2:
    m = i
    for j = i + 1 to n - 1:
        if a[j] < a[m]: m = j
    swap a[i], a[m]
print a
```

It is clearly correct: each pass puts the smallest remaining mark at position `i`. But it does about `n^2 / 2` comparisons. For `n = 2 · 10^5` that is **2 · 10^10 comparisons**. A fast C++ program does maybe 10^9 simple steps per second, so this needs about 20 seconds, and the limit is 1 second. Insertion sort and bubble sort have the same `n^2` growth on a mixed list. So a hand-written elementary sort is too slow here.

What about the **library sort**? `sort` in C++, `Arrays.sort` in Java, `sorted` in Python. These are O(n log n). For `n = 2 · 10^5`, `log2 n` is about 18, so it is about `2 · 10^5 · 18 = 3.6 · 10^6` comparisons. That is fast. **So the library sort passes this problem too**, and our `brute.py` is exactly that: `sorted(marks)`. We use it to check every test.

Then why learn anything new? 3 reasons. First, counting is faster still: about `2 · 10^5 + 101` steps, with no comparisons. Second, the library sort cannot use the small range, and some later problems are only solvable in time if you do (for example, when you must sort many short lists, or when there are 10^7 values). Third, the counting idea is the base for radix sort, bucket sort and the "largest gap" trick later in this chapter. This problem is where we practise it on the easiest case.

> **Note:** A comparison sort can never beat about `n log n` comparisons in general. Counting sort is not a comparison sort, so it is not bound by that limit. The price is that it needs the values to have a small range, here 101.

### Optimal

The tally sheet is the algorithm. In code:

1. Make an array `cnt` of **101** zeros, one box for each mark 0 to 100.
2. For every mark `x`, do `cnt[x] += 1`.
3. For `v` from 0 to **100** (both ends included), write `v` exactly `cnt[v]` times.

Why 101 and not 100? The boxes are numbered 0 to 100. Count them: 0 to 9 is 10 boxes, 0 to 99 is 100 boxes, so 0 to 100 is **101 boxes**. In general, a range from `lo` to `hi` has `hi - lo + 1` values. This "+ 1" is the most common bug in counting sort.

Let's walk Example 3 with this method, from index 0. The marks are `3 0 3 0 0 99 3`.

- index 0, mark 3: `cnt[3] = 1`.
- index 1, mark 0: `cnt[0] = 1`.
- index 2, mark 3: `cnt[3] = 2`.
- index 3, mark 0: `cnt[0] = 2`.
- index 4, mark 0: `cnt[0] = 3`.
- index 5, mark 99: `cnt[99] = 1`.
- index 6, mark 3: `cnt[3] = 3`.

Now read the boxes. `v = 0`: `cnt[0] = 3`, write `0 0 0`. `v = 1` and `v = 2`: empty. `v = 3`: `cnt[3] = 3`, write `3 3 3`. Then `v = 4` to `v = 98` are empty. `v = 99`: write `99`. `v = 100`: empty. The output is `0 0 0 3 3 3 99`. The total number of writes is `3 + 3 + 1 = 7 = n`, as it must be: every student is written exactly once.

That last fact is a good self-check: **the counts add up to `n`**. If your output has fewer than `n` numbers, a box was skipped or a repeat was dropped.

**Why is it correct?** After step 2, `cnt[v]` is exactly the number of students with mark `v`, because each mark adds 1 to its own box and to no other box. Step 3 writes the values in the order 0, 1, ..., 100, so every number written is at least the one before it. And it writes `v` exactly `cnt[v]` times, so each mark appears in the output as often as in the input. A list with the same marks, the same number of times, in non-decreasing order, is the sorted list.

Now the tempting wrong turns.

The first is the box count. It feels natural to write `int cnt[100]` because "marks go up to 100". On Example 1 it already fails: the mark 100 writes `cnt[100]`, the 101st box, which does not exist. **But this gives a crash, or worse!** In Java you get an `ArrayIndexOutOfBoundsException`. In C++ there is no check: the program writes over some other memory and may print nonsense or even look fine on small tests. The lesson: size the array as `max value + 1`.

The second wrong turn is the mirror image: the array is big enough, but the output loop says `for v in range(100)` in Python or `v < 100` in C++. It stops at 99. On Example 2 it prints an empty line instead of 5 copies of 100. The loop must reach the last box: `range(101)`, or `v <= 100`.

The third wrong turn is to think of the boxes as "seen" flags. You count correctly, but then print `v` once if `cnt[v] > 0`. That is the code for "print the distinct marks", a different problem. On Example 3 it prints `0 3 99`. Every repeat must be written `cnt[v]` times.

> **Note:** For counting sort, test 3 things on tiny inputs: the **smallest value** (here 0), the **largest value** (here 100), and **a value that repeats**. Most counting sort bugs show up on one of these 3.

**C++: count, then write from the boxes.**

```cpp
vector<int> cnt(101, 0);
for (int x : marks) cnt[x]++;
string s;
for (int v = 0; v <= 100; v++) {
    for (int t = 0; t < cnt[v]; t++) {
        if (!s.empty()) s += ' ';
        s += to_string(v);
    }
}
cout << s << "\n";
```

Building 1 string and printing it once is faster than 2 · 10^5 small `cout` calls, although with `sync_with_stdio(false)` both pass.

**Java: the same with an `int[]` of size 101 and a `StringBuilder`.**

```java
int[] cnt = new int[101];
for (int x : marks) cnt[x]++;
StringBuilder sb = new StringBuilder();
for (int v = 0; v <= 100; v++) {
    for (int t = 0; t < cnt[v]; t++) {
        if (sb.length() > 0) sb.append(' ');
        sb.append(v);
    }
}
System.out.println(sb);
```

A new `int[]` in Java is already filled with 0, so no extra loop is needed to clear it. Read the input with a `BufferedReader` and a `StringTokenizer`, not `Scanner`: `Scanner` is slow for 2 · 10^5 numbers.

## Writing The Solution

Since this is a blank-file problem, here is the checklist for the whole program, not just the core:

- Do you read `n`, then exactly `n` marks, with fast input?
- Does `cnt` have **101** boxes, and do they all start at 0?
- Does the counting loop add 1 to `cnt[x]` for every mark?
- Does the output loop go from 0 **up to and including** 100?
- Is each `v` written `cnt[v]` times, not once?
- Are the marks separated by single spaces, with 1 newline at the end?
- Do the counts add up to `n`?

[[code-tabs]]

All 5 programs do the same 2 passes. C++ and Java collect the output in 1 string first, C prints with `printf` as it goes, and JavaScript and Python join a list once at the end. None of them compares 2 marks. Java reads with a small `In` reader built on `BufferedReader`.

## Testing / Reflection

Let's run the code on Example 1 and watch the boxes fill, then empty into the output.

[[visual:count-dry-run]]

The first 6 frames are the counting pass: each mark lands in its own box, and box 45 reaches 2. The next frames are the output pass: only the 5 boxes that are not empty write anything, and box 45 writes 2 copies.

**Time complexity:** O(n + 101). The counting pass touches each of the `n` marks once. The output pass looks at 101 boxes and writes `n` numbers in total. For `n = 2 · 10^5` that is about 4 · 10^5 simple steps, against about 3.6 · 10^6 comparisons for the library sort and 2 · 10^10 for selection sort.

**Space complexity:** O(101) for the boxes, plus the input and output themselves. In general counting sort needs O(range) extra space, which is why it fits a small range and not values up to 10^9.

Interesting observations:

- **Counting sort never compares 2 values.** The order comes from the order of the boxes.
- **The cost depends on the range, not on how mixed the input is.** A sorted, reversed or random input takes the same time.
- **The counts add up to `n`.** That is a free self-check.
- **The library sort also passes,** because O(n log n) is small for `n = 2 · 10^5`. Counting sort is the faster and more specialised tool.
- **When equal values look the same, a count is enough.** If each value carried a name or a roll number, we would need the stable version below.

How we tested it:

- The library sort, `sorted(marks)`, checked every test.
- Tests with only 100s, and with only 0s and 100s, catch an array of 100 boxes and a loop that stops at 99.
- Tests with many repeats, such as 5 · 10^4 copies of 37, catch printing each mark once.
- Sorted, reversed and random inputs of 2 · 10^5 marks check speed and the output size, about 800 KB.
- Tiny tests with 1 and 2 students check the smallest inputs, including a mark of 0 alone.

Common mistakes:

- Making 100 boxes instead of 101.
- Stopping the output loop at 99.
- Printing each mark once instead of `cnt[v]` times.
- Using `Scanner` in Java or many unbuffered prints, and running slowly on 2 · 10^5 numbers.
- Writing an O(n^2) elementary sort by hand.

Related problems in this chapter: `gaps-in-ticket-series` (after sorting, look at neighbours to find what is missing), `dense-rank-scoreboard` (sort with the index kept, to answer for each position), and `widest-gap-bucket-method` (the bucket idea, a cousin of counting, for values up to 10^9).

Interview follow-ups:

- **What if each mark comes with a roll number, and equal marks must keep their input order?** That is **stable** counting sort. Turn the counts into prefix sums, so `start[v]` is the first output position of mark `v`. Then go through the students in input order and put each one at `start[x]`, then add 1 to `start[x]`. It is still O(n + range), and equal marks keep their order.
- **What if marks can be from -50 to 50?** Shift them: use box `x + 50`. The range is still 101.
- **What if the values go up to 10^9?** A count array of 10^9 boxes is too big. Use the library sort, or **radix sort**, which runs counting sort digit by digit.
- **What if you only need the median, or the k-th smallest mark?** Walk the boxes and add up the counts until the sum reaches `k`. No output list is needed.
- **What if the marks arrive one by one and you must print the sorted list at the end?** The boxes work as they are: each new mark is 1 increment.

**Revision card:** marks 0..100 → `cnt` of size 101; `cnt[x]++` for each mark; for `v = 0..100` write `v` `cnt[v]` times; counts add to `n`; O(n + range); the library sort also passes.

**When the values live in a small range, stop comparing and start counting: the boxes are already in order, so 1 pass to count and 1 pass to read them is a full sort.**
