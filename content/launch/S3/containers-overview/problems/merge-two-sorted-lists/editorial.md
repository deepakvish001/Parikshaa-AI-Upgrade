## Problem

**You get 2 lists, each sorted from smallest to largest. Print all their numbers in 1 sorted line, repeats included.**

```
Input:
4 3
-20 5 5 300
-7 5 1000

Output:
-20 -7 5 5 5 300 1000
```

The 2 lists start with −20 and −7. −20 is smaller, so it comes first. Now the fronts are 5 and −7, and −7 is next. Then 5 from Jaipur, 5 from Jaipur again, and 5 from Ajmer: all 3 fives stay. After that come 300 and 1000.

## Understand The Problem

Merging 2 sorted lists is one of the most useful small skills in programming. It is the heart of merge sort, and it shows up whenever 2 sorted streams of data meet. Let's read the statement slowly.

> **Note:** In an interview, ask: "Can a list be empty?" and "Can numbers repeat?" Here both answers are yes. Each one breaks a different careless solution, so it is worth knowing before you write a line.

Break the statement into parts:

- **There are 2 lists, `a` from Jaipur and `b` from Ajmer.** We know their sizes `n` and `m` before we read the numbers.
- **Each list is sorted already.** From smallest to largest. This is the gift the problem gives us.
- **We print every number of both lists.** Nothing is removed, not even repeats.
- **The output is sorted.** From smallest to largest, on 1 line.
- **A list can be empty.** Then its input line is empty, and the answer is just the other list.

The shape of the solution, before we know it:

```
read a (n numbers) and b (m numbers)
build 1 sorted line from both
print it
```

### Questions about the input

- How long are the lists? **From 0 to 4 · 10^4 each, and at least 1 number in total.**
- How big are the numbers? **From −10^9 to 10^9.** They fit in an `int`, whose limit is about 2.1 · 10^9. We never add numbers here, we only compare them, so nothing can overflow.
- Are the lists really sorted? **Yes, every time.** We can trust it.
- How is an empty list given? **As an empty line.** If we read numbers as tokens, an empty line simply gives no tokens.

### Questions about the output

- How many numbers? **Exactly `n + m`.**
- Is the answer unique? **Yes.** Equal numbers look the same when printed, so it does not matter which list a tie comes from.

So we need a fast way to combine 2 sorted lists into 1. Let's find it.

## Coming Up With The Solution

Let's merge a few small pairs by hand.

**Example 1:** a = `−20 5 5 300`, b = `−7 5 1000` → `−20 −7 5 5 5 300 1000`.

**Why this example?** It has repeats inside 1 list and across both lists. A solution that drops duplicates, or that keeps only 1 copy of a tie, fails here.

**Example 2:** a = `1 3 5`, b = `2 4 6` → `1 2 3 4 5 6`.

**Why this example?** The lists take turns. The answer switches between `a` and `b` at every single step. A solution that copies long pieces of 1 list at a time fails here.

**Example 3:** a is empty, b = `4 8 15` → `4 8 15`.

**Why this example?** 1 list has nothing in it from the start. A solution that reads `a[0]` without checking crashes before it prints anything.

How did we merge by hand? We put a finger on the first number of each list. We compared the 2 numbers under our fingers, wrote down the smaller one, and moved that finger 1 step right. When 1 finger fell off the end of its list, we copied everything after the other finger.

Why is the smaller of the 2 fronts always the right next number? Look at list `a`. It is sorted, so its front is its smallest number left. The same holds for `b`. Every number not yet written is either in `a`, so at least the front of `a`, or in `b`, so at least the front of `b`. So the smallest number left overall is the smaller of the 2 fronts. After we write it and move that finger, what is left is again 2 sorted lists, and the same argument works again. That is the whole proof.

Observations:

- We only ever look at 2 numbers: the front of what is left of `a` and of `b`.
- Each step writes exactly 1 number and moves exactly 1 finger.
- When 1 list is used up, the rest of the other list is already sorted. We copy it as it is.

### Brute force

The simplest correct code does not think about merging at all:

```
all = a + b          # put both lists together
sort(all)
print all
```

This is clearly correct: whatever order the numbers come in, sorting fixes it. In Python it is 2 lines. With n + m = 8 · 10^4 numbers, a library sort makes about 8 · 10^4 · 17 ≈ 1.4 · 10^6 comparisons. That is actually fast enough here.

So why not stop? Because it throws away what the problem gave us. Both lists are sorted, and the sort does not use that. It costs O((n + m) log (n + m)), while the finger method costs O(n + m). For huge lists, or when this merge runs millions of times inside a bigger program, that difference is real. Merge sort, for example, merges again and again. If each merge sorted from scratch, merge sort would be pointless.

Now the tempting wrong turn. Both lists are sorted, so some people think the joined list is sorted too, and they skip the sort:

```
print a, then print b
```

**But this gives the wrong answer!** In Example 1 that prints `−20 5 5 300 −7 5 1000`. The −7 comes after 300. Each half is sorted, but the whole is not. It works only in the lucky case where every number of `a` is at most every number of `b`. Tests that are written by hand often look like that, which is why this bug survives so long.

There is a second, slower brute force that people write when they want to "use" the sorted order. Start with `a`, and insert each number of `b` into its place by scanning from the start:

```
result = a
for x in b:
    k = 0
    while k < len(result) and result[k] <= x: k += 1
    insert x at index k
```

It is correct. But each scan can walk the whole result, and each insert shifts the tail. With 4 · 10^4 numbers in each list, and every `b` larger than every `a`, that is about m · (n + m) = 3 · 10^9 steps. In Python it ran for over 20 seconds. The limit is 3 seconds.

> **Note:** The insert-one-by-one idea restarts its scan from 0 for every number of `b`. But the numbers of `b` are sorted, so each one belongs after the one before. The finger never needs to go back. Keeping the finger where it was is exactly what turns O((n + m)^2) into O(n + m).

### Optimal

The finger method in code is called the **2-pointer merge**. The fingers are 2 indexes, `i` into `a` and `j` into `b`.

**Which containers?** We know both sizes before we read a single number. So each list can be 1 block of exactly that size. In C++ that is `vector<int> a(n), b(m)`, and the merged result is a `vector<int>` with `reserve(n + m)`. In Java the fitting container is a plain `int[]`: it holds raw `int` values in 1 block, with no boxing. An `ArrayList<Integer>` would also work, but every number would become a separate `Integer` object on the heap, about 16 bytes plus a 4-byte reference, instead of 4 bytes. All we need is O(1) access to `a[i]`, and the plain array gives it most cheaply.

**C++:**

```cpp
int i = 0, j = 0;
while (i < n && j < m) {
    if (a[i] <= b[j]) merged.push_back(a[i++]);
    else merged.push_back(b[j++]);
}
while (i < n) merged.push_back(a[i++]);
while (j < m) merged.push_back(b[j++]);
```

**Java:**

```java
int i = 0, j = 0;
while (i < n && j < m) {
    if (a[i] <= b[j]) out.append(a[i++]).append(' ');
    else out.append(b[j++]).append(' ');
}
while (i < n) out.append(a[i++]).append(' ');
while (j < m) out.append(b[j++]).append(' ');
```

The first loop runs only while **both** lists have numbers, so `a[i]` and `b[j]` are always safe to read. When it stops, at least 1 list is used up. Then the 2 tail loops copy what is left. At most 1 of them does any work, and we do not need to know which.

On a tie, `a[i] <= b[j]` takes from `a`. With `<` it would take from `b`. For plain numbers the output is the same either way. It matters when the items carry more data than their value: taking from the first list on ties keeps equal items in their original order, which is called a **stable** merge.

Let's run Example 2. i = 0, j = 0: 1 < 2, take 1, i = 1. 3 > 2, take 2, j = 1. 3 < 4, take 3. 5 > 4, take 4. 5 < 6, take 5, i = 3, and `a` is used up. The tail loop copies 6. Result: `1 2 3 4 5 6`.

Now Example 3, where `a` is empty. `n = 0`, so the condition `i < n && j < m` is false at once, and the main loop runs 0 times. The first tail loop also runs 0 times. The second tail loop copies `4 8 15`. Nothing reads `a[0]`, so nothing crashes. The empty list needed no special code at all.

**What does it cost?** Every step of every loop writes 1 number and moves 1 index forward. There are `n + m` numbers, so there are exactly `n + m` steps: O(n + m). The indexes never move back.

The third trap hides in a shorter way of writing the loop. Some people use 1 loop for everything:

```java
while (i < n || j < m) {
    if (a[i] <= b[j] || j == m) take a[i];   // reads b[j] before checking j == m
    else take b[j];
}
```

The idea is right: take from `a` when `b` is used up. But the order of the checks is wrong. `||` evaluates from left to right, so `a[i] <= b[j]` runs first, even when `j == m` or `i == n`. In Java that reads 1 slot past the end of an array and throws `ArrayIndexOutOfBoundsException`. In Python it raises `IndexError`. In C++ `a[n]` does not stop the program at all: it reads whatever memory comes next, which is **undefined behaviour**. You might get a wrong number, a crash, or, worst of all, the right answer on your own machine.

The fix is to check the index first: `if (j == m || (i < n && a[i] <= b[j]))`. Now `||` stops as soon as `j == m` is true, and `&&` stops as soon as `i < n` is false, so the array is never read past its end. This is how the C reference is written. The 3-loop version above avoids the question entirely, which is why we prefer it.

> **Note:** When a condition reads `a[i]`, put the check on `i` to its left. `&&` and `||` stop early from left to right in C++, Java, JavaScript and Python alike, and that early stop is what makes `i < n && a[i] > 0` safe.

**The library version.** C++ has this whole loop as 1 call. `std::merge(a.begin(), a.end(), b.begin(), b.end(), back_inserter(merged))` takes 2 sorted ranges, given as pairs of iterators, and writes the merged result through an output iterator. It uses the same 2-pointer idea, takes from the first range on ties, and is O(n + m). Java has no merge for arrays, so there we write the loop ourselves. Writing it once by hand is still worth it: you will need the same 2-index walk for problems the library does not cover.

## Writing The Solution

Check these points before you write the code:

- Are both lists read in full, even when `n` or `m` is 0?
- Does the main loop run only while **`i < n && j < m`**?
- Is the comparison `a[i] <= b[j]`, so every number is taken exactly once?
- Are there 2 tail loops, 1 for each list?
- Is the result built in 1 string and printed once, with no space before the newline?

[[code-tabs]]

The C++ and Java code match line by line: 2 indexes, 1 loop while both lists have numbers, 2 tail loops. Both read the input by hand, because up to 8 · 10^4 numbers are read: C++ with 1 `fread`, Java with a byte reader instead of `Scanner`. The C reference uses the single-loop form with the checks in the safe order, `j == m || (i < n && a[i] <= b[j])`. JavaScript and Python use the 3-loop form. All values fit easily in a JavaScript `Number`.

## Testing / Reflection

Let's run the Python reference on a = `−5 0 7` and b = `−2 0 3 9`. Watch the 2 indexes, and watch which list each number comes from.

[[visual:ledger-merge-dry-run]]

−5 < −2, so −5 comes from `a`. Then −2 < 0 and it comes from `b`. Now a[1] = 0 and b[1] = 0 tie, and `<=` takes the `a` copy first. Then the `b` copy of 0, since 0 < 7. Then 3 from `b`, as 3 < 7. Then 7 from `a`, because 7 < 9. Now `a` is used up, and the tail loop copies 9. The ledger is `−5 −2 0 0 3 7 9`.

**Time complexity:** O(n + m). Each number is compared at most once and written once. That is 8 · 10^4 steps for the largest test.

**Space complexity:** O(n + m) for the 2 lists and the output.

Let's also count the steps on the first sample, to see that the cost really is `n + m`. The main loop runs 6 times: −20, −7, 5, 5, 5 and 300. After the sixth step `a` is used up, with i = 4, and j = 2. The `b` tail loop runs 1 time, for 1000. That is 7 steps for 7 numbers.

Interesting observations:

- **Sorted input is information.** The brute force sorts again and pays log (n + m) per number for nothing. The merge uses the order and pays O(1) per number.
- **The indexes only go forward.** That is the mark of every 2-pointer method, and the reason it is linear.
- **Empty is a normal case.** With `n = 0`, the main loop runs 0 times and the `b` tail loop does all the work. No special code is needed.

How we tested it:

- The brute force, which joins and sorts, checked every small test.
- Edge tests where all of `a` comes first, where all of `b` comes first, where they take turns, and where every number is equal.
- Tests with 1 empty list on either side, and with a list of 1 number.
- Large tests with 4 · 10^4 numbers per list, including 1 where every `b` is larger than every `a`. That one catches the insert-one-by-one solution.

Common mistakes:

- Printing `a` and then `b` without merging.
- Reading `a[i]` or `b[j]` after a list is used up.
- Forgetting the tail loops, so the end of 1 list is lost.
- Using `<` in 1 place and `<=` in another, so a tie is taken 2 times or 0 times.

Related problems in this chapter: `insert-at-positions` (where inserting into a vector one by one is the right tool, unlike here) and `sort-pairs-by-second` (where we do need a full sort, because the input is not sorted by the key we want).

Interview follow-ups:

- **What if repeats must be printed only once?** Merge as before, but before writing a number, compare it with the last number written and skip it if they are equal. That gives the union of the 2 lists, still in O(n + m).
- **What if we want only the numbers that are in both lists?** Use the same 2 indexes. If a[i] < b[j], move `i`. If a[i] > b[j], move `j`. If they are equal, write the number and move both. That is the intersection, also O(n + m).
- **What if `a` has `m` free slots at its end and the merge must happen inside `a`?** Fill `a` from the back. Compare the largest numbers left, a[i] and b[j], and write the larger one at the last free slot. Going backwards never overwrites a number of `a` that has not been used yet.
- **What if the 2 lists are linked lists, not arrays?** The same 2-pointer walk works with 2 node pointers instead of 2 indexes. Even better, we do not need new memory: we can relink the existing nodes in sorted order, so the merge uses O(1) extra space. This is one of the few jobs where a linked list is really the comfortable choice.
- **What if there are 10 sorted lists?** Merging them 2 at a time works but repeats work. A better way keeps the 10 fronts in a structure that gives the smallest quickly, a heap, which comes in a later chapter.

**Revision card:** 2 sorted arrays (vector or int[]), 2 indexes; while both have numbers take the smaller front with `<=`; then copy both tails; O(n + m). Never read past an end, and never print `a` then `b` unmerged.

**When the input is already sorted, use that order instead of sorting again. 2 indexes that only move forward merge the lists in 1 pass.**
