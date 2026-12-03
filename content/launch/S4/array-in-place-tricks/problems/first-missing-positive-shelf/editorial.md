## Problem

**Given `n` shelf labels, which can be negative, 0, huge or repeated, print the smallest positive integer that is not one of the labels.**

```
Input:
7
5 3 7 1 3 -4 2

Output:
4
```

The positive labels are 1, 2, 3, 5 and 7 (3 is used twice). The label -4 does not count, because it is not positive. 1, 2 and 3 are taken, so the first free number is 4.

This problem looks like a small search. It is really a lesson in how to use the input array as its own notebook. By the end you will have 3 working solutions, a proof that the best one is correct, and a list of the mistakes that break it.

## Understand The Problem

Let's not jump to a solution. Let's read the task the way Neha would, and then ask questions until nothing is vague. A system like this makes mistakes rare.

Neha keeps the store room of a big school in Lucknow. She has a pile of labels. Some are junk: 0, negative numbers, numbers in the crores. Some are repeated. She wants the **first free positive number**. She checks 1, then 2, then 3, and she stops at the first number that no shelf uses.

> **Note:** In an interview, ask your questions before you write any code. The questions are cheap. A wrong assumption found after 20 minutes of coding is not. Say the questions out loud, write each answer on the board, and the interviewer will see that you work with a method.

Let's break the statement into its parts and mark the key words in bold.

- **The input** is a list of `n` integers, the labels. They can be negative, 0, huge, and repeated.
- **The output** is 1 integer.
- **"Smallest"** means we want the minimum of the free numbers, not any free number.
- **"Positive"** means 1 or more. This is important: 0 and the negatives never count, in either direction. They do not fill a number, and they are never the answer.
- **"Not one of the labels"** means a number is free if no shelf carries it. How many shelves carry it does not matter.

Here is the shape of the solution before we know how to find it:

```
read n and the n labels -> find the first k = 1, 2, 3, ... that is not a label -> print k
```

That shape is already a correct program. We do not yet know how to do the middle step quickly. But we know the input (a list of integers), the output (1 integer) and the idea (walk up from 1).

The function we need to write looks like this:

```
function firstFreeShelf(a, n) { return k }   // a has n integers, k is 1 or more
```

Now the questions. A small question can change the whole solution, so we ask all of them.

### Questions about the input

**Can the list be empty?** No. The statement says `1 ≤ n`. There is always at least 1 shelf. (If it could be empty, the answer would be 1. We would still handle it, but we do not need to.)

**How many labels are there at most?** `10^5`. This tells us how fast we must be. A loop inside a loop gives `10^10` steps, which is far too slow. We want about `n` or `n log n` steps.

**Can a label be 0?** Yes. And 0 is **not** positive, so it never blocks the number we are looking for.

**Can a label be negative?** Yes, down to `-10^9`. A negative label is junk for this problem.

**How large can a label be?** Up to `10^9`. Both ends fit in a 32-bit `int` (the limit is about 2.1 · 10^9), so `int` is enough to read every label.

**Can a label repeat?** Yes. A repeat uses 1 number, not 2. The 2nd copy of a label changes nothing.

**Are the labels sorted?** No. They come in any order. Even if they were sorted, junk and repeats would stop a plain binary search from working; we come back to this in Variant 3.

**Do I have to keep the labels in their original order?** The statement does not ask for the labels back. We only print 1 number. So we are free to rearrange the array. This one answer opens the door to the best solution, so remember it. (In a real job, you would ask whether the caller still needs the array. In an interview, you say it out loud.)

### Questions about the output

**Is there always an answer?** Yes. There are infinitely many positive numbers and only `n` labels, so at least 1 positive number is free.

**How large can the answer be?** This is the key question, so let's do it slowly. The `n` labels can use at most `n` different positive numbers. Now look at the `n + 1` numbers `1, 2, ..., n + 1`. The labels cannot cover all of them. So at least 1 of them is free. Therefore **the answer is always between 1 and n + 1**.

**When is the answer exactly n + 1?** Only when the labels are exactly the numbers `1, 2, ..., n` in some order. Every shelf holds a different number from 1 to `n`, with no junk and no repeat.

**When is the answer exactly 1?** Whenever no label equals 1. A pile with only 0s and negatives gives 1. A pile of huge numbers also gives 1.

**What if many numbers are free?** We print only the smallest. There is only 1 right answer, so we do not need to worry about ties or a "pick any" rule.

**Can the answer overflow?** The answer is at most `n + 1 = 100001`. It always fits in an `int`.

> **Note:** Saying "the answer is in 1..n + 1" out loud is the first big step in an interview. It lets you ignore every label below 1 or above `n`. Such a label can never be the answer, and it can never block a number in `1..n`. A big input becomes a small question: for each `k` from 1 to `n`, is `k` used or not?

Let's see Sample 1 as a table. We mark which of the numbers 1 to `n + 1 = 8` are used:

| number | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| used? | yes | yes | yes (twice) | no | yes | no | yes | no |

The label -4 has no column at all. The first "no" is 4, so the answer is 4. Notice that 6 and 8 are free too, but we only want the smallest.

That is enough to start. We know the input, the output, the range of the answer, and the freedom to reorder the array. If you find later that a question was missed, stop and fix your picture. Do not patch the code.

## Coming Up With The Solution

Let's work a few examples by hand before we choose a method. We want examples of different kinds: an easy one, one with junk, one at the edge of the answer range, and one that looks harmless but is not.

### Examples

**Example 1:** Sample 1, `5 3 7 1 3 -4 2` → `4`.

**Why this example?** It is the sample, so everyone has it. It also has most of the rules at once: a repeat (3), a negative label (-4), a label equal to `n` (7, the largest number we care about), and an answer in the middle of `1..n`.

**Example 2:** `2 3 1` → `4`.

**Why this example?** The labels are exactly 1 to `n`, shuffled. No number in `1..n` is free, so the answer is `n + 1`. A solution that only looks inside `1..n` and forgets this case prints the wrong number.

**Example 3:** `0 -5 1000000000 -1000000000` → `1`.

**Why this example?** Nothing is useful. Every label is 0, negative, or far beyond `n`. The answer is 1, the smallest possible. It also shows why 0 must not count as a positive label.

**Example 4:** `1 1 1 1 1` → `2`.

**Why this example?** Every shelf has the same label. It looks harmless, but it is the test that breaks a careless swap loop, as we will see. It has the smallest number of different labels that still has a positive one.

**Example 5:** `3 4 -1 1 1 2` → `5`.

**Why this example?** It mixes everything: a negative label, a repeat of 1, and a chain of labels that must be moved more than once. The labels 1, 2, 3, 4 are all there, so the answer is 5, but 5 is not `n + 1` (here `n = 6`, so `n + 1 = 7`). The junk and the repeat hide the fact that the array is not a clean permutation.

**Example 6:** `4 3 2 7 8` → `1`.

**Why this example?** Only 3 of the 5 labels (2, 3, 4) sit next to each other, and 7 and 8 are bigger than `n`, so the array looks almost full. But 1 is missing, so the answer is 1. It teaches that the smallest free number can be hidden behind many labels that look fine.

Let's run the same checks on all of them with the real program, so every answer is certain:

| labels | answer |
|---|---|
| `5 3 7 1 3 -4 2` | 4 |
| `2 3 1` | 4 |
| `0 -5 1000000000 -1000000000` | 1 |
| `1 1 1 1 1` | 2 |
| `3 4 -1 1 1 2` | 5 |
| `4 3 2 7 8` | 1 |
| `8 7 6 5 4 3 2 1` | 9 |

The last row is the reverse of `1..8`. It is the slowest input for the simple method that we meet below.

**Which example do we choose to work on?** Example 1. It has a repeat, a negative number, a label equal to `n`, and the answer is in the middle. It is not too small to hide the idea, and not too big to hold in your head: 7 numbers, and the answer 4 is easy to check by eye. When we need a second example with more movement, we use Example 5.

### Start at index 0 and do it the slow way

Let's solve Example 1 the honest way, as Neha would, starting from 1. The labels are at indexes 0 to 6: `5 3 7 1 3 -4 2`.

- Is 1 a label? Compare with `a[0] = 5`, `a[1] = 3`, `a[2] = 7`, `a[3] = 1`. Found at index 3. That was **4** comparisons.
- Is 2 a label? Compare with 5, 3, 7, 1, 3, -4, 2. Found at index 6, the very end. That was **7** comparisons.
- Is 3 a label? Compare with 5, then 3. Found at index 1. That was **2** comparisons.
- Is 4 a label? Compare with all 7 labels. Not found. That was **7** comparisons. The answer is 4.

The total is 4 + 7 + 2 + 7 = **20 comparisons** for 7 labels. We can say the slow method in words: "for each number `k` from 1 up, look at every label; stop at the first `k` that nobody carries".

Let's write down what we notice.

- **Only labels from 1 to n matter.** A label of 0, -4 or 10^9 can never be the answer and can never fill a number in `1..n`.
- **A repeat adds nothing.** The second 3 does not change which numbers are used.
- **The answer is in 1..n + 1,** so for each `k` in `1..n` we only need 1 bit: is `k` used or not?
- **Any method must read every label.** If we skip 1 label, it could be the 1 we need. So the time is at least O(n).
- **n bits fit in n slots.** And we already own `n` slots: the array itself.

Let's also write the answer as an equation. If `S` is the set of labels, then:

```
answer = the smallest k >= 1 with k not in S
```

and, by the range fact, `answer ≤ n + 1`. This sentence is the whole problem. The rest of the editorial is about finding that `k` fast and with little memory.

### What time do we need?

Let's use the constraint to guess the target. `n` is up to `10^5`. Here is how the costs look:

| time | steps for n = 10^5 | verdict |
|---|---|---|
| O(n^2) | about 5 · 10^9 | too slow for 1 second |
| O(n log n) | about 1.7 · 10^6 | fine |
| O(n) | 10^5 | fine, and the best possible |

And here is what each box suggests:

- **O(n log n)** reminds us of sorting (or a heap, if we only wanted the minimum).
- **O(n)** reminds us of one pass with a set, a map, or a table: each step costs O(1).
- **O(log n)** reminds us of binary search. That needs sorted data, and we do not have it for free.
- **O(n^2)** is a loop inside a loop. It is our first, easy idea.

> **Note:** Do not decide yet which box is the winner. Look at all of them first. A good habit in an interview is to list the tools that the time limit allows, and then see which one the problem's shape asks for.

### Brute force

The hand method, written as code: try `k = 1, 2, 3, ...`, and for each `k` scan all the labels.

```
k = 1
while k is somewhere in a[0..n-1]:
    k = k + 1
print k
```

It is clearly correct. It checks the numbers in increasing order, and it stops at the first one that is missing. It uses O(1) extra space.

How slow is it? Each try scans up to `n` labels, and there can be up to `n + 1` tries. When the labels are `1..n` in reverse order, finding 1 takes `n` steps, finding 2 takes `n - 1` steps, and so on. That is `n (n + 1) / 2 + n` comparisons in total. For `n = 10^5` that is exactly **5,000,150,000**. We ran this brute force in C++ on the reverse test with `n = 100000`. It took about 1.5 seconds on our machine, and the limit is 1 second. So it fails the time limit. It is fine as a checker for small tests.

Complexity: **O(n^2) time, O(1) space.**

Where is the waste? Every try walks the same labels again. We learn "1 is at index 3", then throw that away and walk again to find 2. We should look at each label once and write down what we learn.

### Some tempting ideas that are wrong

Before the good solution, let's try the ideas that most people think of first. Each one fails, and each failure teaches something. For every idea we show the output on Sample 1 (the correct answer is 4).

**Idea A: the answer is one more than the largest label.**

"The labels are 5 3 7 1 3 -4 2. The largest is 7, so print 8." This idea is cheap: one pass, O(n) time, O(1) space.

**But this gives the wrong answer!** On Sample 1 it prints **8**, and the answer is 4. The idea forgets the holes below the maximum. The numbers 4 and 6 are free, and they are smaller than 8.

**Lesson:** the answer is the *first* hole, not the number after the end. A maximum cannot see holes.

**Idea B: use the sum formula from the "1 to n with 1 missing" problem.**

When the labels are `1..n` with exactly 1 number missing, the missing number is `n(n+1)/2` minus the sum of the labels. Let's try it here: `n(n+1)/2 = 28`, and the labels in `1..n` add up to 5 + 3 + 7 + 1 + 3 + 2 = 21. So we print 28 - 21 = 7.

**But this gives the wrong answer!** It prints **7**, and the answer is 4. The formula only works when each of the numbers appears at most once, and exactly 1 number is missing. Here 2 numbers are missing (4 and 6) and 1 number is repeated (3), so the sum is off by a mix of these 2 mistakes, and the result has no meaning.

**Lesson:** a sum only counts. It cannot tell *which* numbers are present. If a trick needs "exactly 1 missing, no repeats", read the statement again to see whether you have that promise. Here we do not.

**Idea C: count the positive labels.**

"There are 6 positive labels, so the numbers 1 to 6 are probably taken, and the answer is 7." On Sample 1 this prints **7**. The right answer is 4.

**But this gives the wrong answer!** The 6 positive labels are 5, 3, 7, 1, 3, 2. One of them (3) is a repeat. Another (7) is beyond 6. Counting how many labels there are does not tell us which numbers they are.

**Lesson:** a count answers "how many", but we are asked "which one".

**Idea D: sort the labels and compare each one with its position.**

Sorting is a good habit. Let's sort Sample 1: `-4 1 2 3 3 5 7`. Now compare the value at index `i` with `i + 1`. At index 0 we have -4, which is not 1. So we print 1.

**But this gives the wrong answer!** It prints **1**, and the answer is 4. The junk label -4 and the repeat 3 shift every position, so "value equals index plus 1" no longer means "this number is present".

This idea is not hopeless. It only needs 1 repair: walk through the sorted labels, keep a counter `k` that starts at 1, and every time a label equals `k`, add 1 to `k`. Labels below `k` (junk, repeats) are skipped, and the first hole stops the counter. Let's check it on `-4 1 2 3 3 5 7`: `k` starts at 1; -4 is not 1; the label 1 makes `k = 2`; the label 2 makes `k = 3`; the label 3 makes `k = 4`; the second 3 is not 4; the label 5 is not 4; the label 7 is not 4. We print **4**. Correct.

That is a real solution, with **O(n log n) time**. It is easy to write and it is a good fallback in an interview. But sorting costs more than the problem needs, and the sort needs either a copy or O(log n) space of its own. Let's look for O(n).

### Better

Walk the labels **once** and write down what we see. Make an extra array `seen` of size `n + 2`, all false. For each label `v`: if `1 ≤ v ≤ n`, set `seen[v] = true`. Ignore every other label. Then the answer is the first `k` from 1 with `seen[k]` false.

Because `seen[n + 1]` is never set, the scan always stops by `n + 1`. So the `n + 1` case needs no special code. This is why the array has size `n + 2`: the indexes 0 to `n + 1`.

Let's run it on Example 1. The labels 5, 3, 7, 1, 3 (again), 2 each set a flag. The label -4 is skipped. We set 6 flags, but 3 is set twice, so 5 different flags are on: 1, 2, 3, 5, 7. The scan sees `seen[1]`, `seen[2]`, `seen[3]` true and `seen[4]` false. The answer is **4**.

Complexity: **O(n) time, O(n) extra space.** One pass to mark, one pass to scan. A hash set does the same job with a bigger constant.

This solution passes every test here. The tests cannot measure how much extra memory you use, so if you only need an accepted answer, this is enough. In an interview, the next question arrives at once: "Can you do it **without the extra array**?"

That is the real lesson of this problem and of this chapter. Think about what we have: the extra array `seen` has 1 slot for each number `1..n`. The input array also has `n` slots. Could the input array do the job of `seen`?

### Optimal

Let **index `v - 1` be the home of the number `v`**. Index 0 is the home of 1. Index 1 is the home of 2. Index `n - 1` is the home of `n`.

If we could move every label `v` in `1..n` into its home, then reading the array is easy:

- an index `i` that holds `i + 1` means "the number `i + 1` is used";
- an index `i` that holds anything else means "nobody brought `i + 1` home", so `i + 1` is free.

The first index `i` with `a[i] != i + 1` gives the answer `i + 1`. If every index holds its own number, the labels were exactly `1..n` and the answer is `n + 1`.

This is the **index as a hash** idea: the value tells you where it belongs, so the array stores its own "seen" marks. No hash function is needed, because the address is just `v - 1`.

**How do we move the labels home?** With swaps. This is the cyclic sort that you met in this chapter. Stand at index `i`. If `a[i] = v` is in `1..n`, and its home `v - 1` does not already hold `v`, swap `a[i]` with `a[v - 1]`. Now `v` is home for good. Something new landed at index `i`, so look at it again: maybe it also wants to go home. Keep swapping until the value at index `i` is out of range, or is already home, or is a repeat whose home is already taken. Then move on to `i + 1`.

```
for i = 0 .. n-1:
    while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
        v = a[i]
        j = v - 1          # target index first
        swap a[i] and a[j]
ans = n + 1
for i = 0 .. n-1:
    if a[i] != i + 1:
        ans = i + 1
        break
print ans
```

**The stop rule is the whole trick.** Look closely at the `while` condition. It does not say "while `a[i]` is not home", which would be `a[i] != i + 1`. It says "while the home of `a[i]` does not already hold the same value". The difference matters only for repeats, and repeats are exactly where loops go wrong.

There are 3 natural mistakes in this code. Each looks fine at first. Let's make each one on purpose and see the real output.

#### Wrong turn 1: stop only when a[i] is home

The first version many people write is:

```
while 1 <= a[i] <= n and a[i] != i + 1:
    swap a[i] and a[a[i] - 1]
```

"Keep swapping until index `i` holds its own number." It sounds right. Try it on Example 4, `1 1 1 1 1`. Index 0 holds 1: home, fine. Index 1 holds 1, which is not 2, so swap with index 0. Index 0 holds 1 too. The swap exchanges 1 with 1, nothing changes, index 1 still holds 1, and the loop swaps again. And again, forever.

**But this gives the wrong answer!** The program never prints anything. We ran it on this input and on Sample 1, and both runs were stopped after 100000 swaps without finishing. On Sample 1 the loop gets stuck after the second 3 reaches index 0: index 0 holds 3, its home (index 2) also holds 3, and `a[0] != 1`, so the loop swaps 3 with 3 for ever.

**Lesson:** when a value cannot go home because its home is already filled by an equal value, it must stay where it is. The stop rule has to compare with the home, `a[a[i] - 1] != a[i]`, not with the current index.

#### Wrong turn 2: the order of the swap

In C++ or Java, a hand-written swap is often:

```
int t = a[i];
a[i] = a[a[i] - 1];
a[a[i] - 1] = t;   // a[i] has already changed here!
```

The third line reads `a[i]` **after** the second line overwrote it. So it writes `t` into the wrong slot. Let's run it on Example 2, `2 3 1`. At index 0, `t = 2`. The second line copies `a[1] = 3` into `a[0]`. Now `a[0] = 3`, so the third line writes `t = 2` into `a[2]`. The array is `3 3 2`. **The label 1 is gone**: it was at `a[2]`, and we wrote over it. The labels have changed, so any answer is now based on wrong data.

**But this gives the wrong answer!** The loop then cycles between `3 3 2` and `2 3 2` for ever. On Sample 1 it also never finishes.

The same trap hides in Python's `a[i], a[a[i] - 1] = a[a[i] - 1], a[i]`. Python builds the right side first, then assigns the targets from left to right. After `a[i]` is assigned, the next target `a[a[i] - 1]` uses the new `a[i]`. We ran it on Example 2 and got the same `3 3 2`.

**Lesson:** compute the target index `j = a[i] - 1` into its own variable first, then swap `a[i]` and `a[j]`. That is why our code has the line `j = v - 1` on its own.

#### Wrong turn 3: if instead of while

A third version changes `while` to `if`:

```
for i = 0 .. n-1:
    if 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
        swap a[i] and a[a[i] - 1]
```

"Each index does 1 swap, so the total work is clear." But after the swap, a different number sits at index `i`, and it may also want to go home. With `if`, we move on and never look at it again.

Let's try `2 3 4 1` (the labels are exactly `1..4`, so the answer must be 5). Index 0 holds 2, so swap it home: `3 2 4 1`. Now index 0 holds 3, but we move on. Index 1 holds 2: home. Index 2 holds 4, so swap it home: `3 2 1 4`. Now index 2 holds 1, but we move on. Index 3 holds 4: home. The final scan sees `a[0] = 3`, which is not 1.

**But this gives the wrong answer!** It prints **1**, and the answer is 5.

**Lesson:** the new value at index `i` is a fresh problem. The loop must run until index `i` is settled. Use `while`.

Now let's use the correct code on several examples. We write `a` after each swap.

### Working the examples with the swaps

#### Example 1: `5 3 7 1 3 -4 2`, n = 7

**i = 0.** `a[0] = 5`, and the home of 5 is index 4, which holds 3, not 5. Swap: `3 3 7 1 5 -4 2`. Now `a[0] = 3`, and the home of 3 is index 2, which holds 7. Swap: `7 3 3 1 5 -4 2`. Now `a[0] = 7`, and index 6 holds 2. Swap: `2 3 3 1 5 -4 7`. Now `a[0] = 2`, and index 1 holds 3. Swap: `3 2 3 1 5 -4 7`. Now `a[0] = 3`, and its home, index 2, **already holds 3**. This 3 is a repeat. Stop, and leave it at index 0 for now.

**i = 1.** `a[1] = 2`, already home. **i = 2.** `a[2] = 3`, already home.

**i = 3.** `a[3] = 1`, and the home of 1 is index 0, which holds 3. Swap: `1 2 3 3 5 -4 7`. Now `a[3] = 3`, and index 2 already holds 3. Stop. The repeat 3 has moved to index 3. That is fine: index 3 belongs to the number 4, and nobody brought a 4.

**i = 4.** 5 is home. **i = 5.** -4 is out of range: skip. **i = 6.** 7 is home.

The scan: index 0 holds 1, index 1 holds 2, index 2 holds 3, and index 3 holds 3, which is not 4. **The answer is 4.** It matches the hand answer. There were 5 swaps in total, and each swap put 1 number home for good. The array ends as `1 2 3 3 5 -4 7`.

#### Example 5: `3 4 -1 1 1 2`, n = 6

**i = 0.** `a[0] = 3`, home index 2 holds -1. Swap: `-1 4 3 1 1 2`. Now `a[0] = -1`, out of range. Stop.

**i = 1.** `a[1] = 4`, home index 3 holds 1. Swap: `-1 1 3 4 1 2`. Now `a[1] = 1`, home index 0 holds -1. Swap: `1 -1 3 4 1 2`. Now `a[1] = -1`, out of range. Stop.

**i = 2.** 3 is home. **i = 3.** 4 is home. **i = 4.** `a[4] = 1`, and its home, index 0, already holds 1. A repeat. Stop.

**i = 5.** `a[5] = 2`, home index 1 holds -1. Swap: `1 2 3 4 1 -1`. Now `a[5] = -1`, out of range. Stop.

The scan: indexes 0, 1, 2, 3 hold 1, 2, 3, 4. Index 4 holds 1, which is not 5. **The answer is 5.** There were 4 swaps. The slow method needed 19 comparisons for this input. Notice how the junk (-1) and the repeat (1) end up at indexes 4 and 5, the homes of numbers nobody brought.

#### Example 6: `4 3 2 7 8`, n = 5

**i = 0.** `a[0] = 4`, home index 3 holds 7. Swap: `7 3 2 4 8`. Now `a[0] = 7`, which is more than `n = 5`. Out of range. Stop.

**i = 1.** `a[1] = 3`, home index 2 holds 2. Swap: `7 2 3 4 8`. Now `a[1] = 2`, home. Stop.

**i = 2, 3.** 3 and 4 are home. **i = 4.** `a[4] = 8`, out of range.

The scan: index 0 holds 7, not 1. **The answer is 1.** There were 2 swaps. The labels 2, 3, 4 went home, but home index 0 never got a visitor.

#### Example 4: `1 1 1 1 1`, n = 5

**i = 0.** 1 is home. **i = 1.** `a[1] = 1`. Its home, index 0, already holds 1. The `while` test is false at once. No swap. Same for `i = 2, 3, 4`. There are 0 swaps. The scan: index 0 holds 1, ok. Index 1 holds 1, which is not 2. **The answer is 2.**

#### Examples 2, 3 and the reverse

Example 2, `2 3 1`: index 0 sends 2 home (`3 2 1`), then 3 home (`1 2 3`), and then 1 is home. That is 2 swaps. The scan finds every index holding its own number, so the answer stays `n + 1 = 4`.

Example 3, `0 -5 1000000000 -1000000000`: every value is out of range. No swap happens. Index 0 does not hold 1, so the answer is 1.

The reverse `8 7 6 5 4 3 2 1`: index 0 sends 8 home and gets the 1 back, so `1 7 6 5 4 3 2 8`. Index 1 sends 7 home and gets 2. Index 2 sends 6 home and gets 3. Index 3 sends 5 home and gets 4. That is 4 swaps, and then the whole array is `1 2 3 4 5 6 7 8`. The answer is 9. The slow method needed 44 comparisons here, and the swap method needed 4 swaps and 8 scan steps.

### Why it finishes, and why it is O(n)

The code is a loop inside a loop, which often means O(n^2). Let's count the swaps instead. Every swap puts a value `v` into its home `v - 1`, where it was not before, because the `while` condition says `a[v - 1] != v`. Once a home holds its own value, no later swap moves that value out. So each of the `n` homes gets filled at most once, and **there are at most `n` swaps in the whole run.**

Each `while` test either does a swap or ends the `while`. So the total number of tests is at most `n` swaps plus `n` stops. The final scan is at most `n` steps. The total is O(n) time.

For Example 1, the 5 swaps are far below `n = 7`. In the reverse example the 4 swaps are below `n = 8`. In general, the swap count is at most `n`.

Extra space: a few integer variables. The swaps reorder the input array, but no new array is made. That is the O(1) extra space the interviewer asked for. The price is that the input order is destroyed. If the caller still needs the original order, either copy the array first (and then you are back to O(n) space) or say this trade-off out loud.

Complexity boxes, all together:

| solution | time | extra space |
|---|---|---|
| Brute force (try 1, 2, 3, ...) | O(n^2) | O(1) |
| Sort, then walk with a counter | O(n log n) | O(1) or O(n), by the sort |
| Better (`seen` array) | O(n) | O(n) |
| Optimal (swap home) | O(n) | O(1) |


### Proof sketch: why the answer is right

A fast program that is wrong is worth nothing. So let's prove, in short steps, that the optimal solution is correct. There are 3 facts about phase 1 (the swaps), then the conclusion.

**Fact 1: the swaps only reorder.** Each swap exchanges 2 elements. No label is created, lost, or changed. So after phase 1, the array holds exactly the same labels as before, in a new order. (This is the fact that Wrong turn 2 breaks: its "swap" loses a label.)

**Fact 2: a home that holds its own number never changes again.** Call index `j` *filled* when `a[j] = j + 1`. A swap touches index `i` and index `j = v - 1`. By the `while` condition, `a[j] != v`, so `j` is not filled before the swap. Could `i` be filled before the swap? If it were, then `a[i] = i + 1 = v`, so `j = i` and `a[j] = v`, and the condition would be false. So no swap happens. Hence both touched indexes are unfilled before a swap. After the swap, `j` is filled. So a swap never unfills anything, and it fills at least 1 new index. This is the counting argument from "Why it finishes".

**Fact 3: when the `while` ends at index `i`, the value at `i` is stuck.** "Stuck" means it is out of range, or its home already holds the same number. That is exactly the negation of the `while` condition.

Now the conclusion. We show that for every `k` in `1..n`: **after phase 1, `a[k - 1] = k` if and only if `k` is one of the labels.**

*If `a[k - 1] = k`, then `k` is a label.* This follows from Fact 1: the array holds only the original labels, and `k` is in it.

*If `k` is a label, then `a[k - 1] = k`.* Suppose not. By Fact 1, `k` is still somewhere in the array, at some index `p`, and `p != k - 1`. Look at the moment when the `while` at index `p` ended. At that time the value at `p` was stuck (Fact 3). After that, index `p` can change in only 1 way: some later swap uses `p` as its home, which writes `p + 1` there and makes `p` filled forever (Fact 2). But at the end, `a[p] = k`, and `k != p + 1` because `p != k - 1`. So index `p` did not change after its `while` ended. So at the end, `a[p] = k` is stuck: `k` is in range, so its home `k - 1` holds `k`. That means `a[k - 1] = k`, which is what we wanted. This contradicts our assumption. So the claim holds.

**The conclusion.** The smallest free positive number is the smallest `k` that is not a label. If `k` is in `1..n`, it is free exactly when `a[k - 1] != k`. So the first index `i` with `a[i] != i + 1` gives the answer `i + 1`. If there is no such index, then every `k` in `1..n` is a label, and the pigeonhole fact from the start says the answer is `n + 1`. This is exactly what the scan does.

> **Note:** A proof in an interview does not need to be this long. Say the 3 facts in one sentence each: swaps only reorder, a filled home stays filled, a stuck value stays put. If you can say those, the interviewer knows you understand why the loop is safe.

### Recap

Let's put the journey in 3 insights.

1. **The answer is in 1..n + 1.** That makes only the labels in `1..n` matter.
2. **The array has as many slots as there are numbers to track.** So the value `v` can live at index `v - 1`.
3. **Swap with a stop rule that looks at the home.** Out-of-range labels and repeats cannot go home, so they stay. Every swap fills a home for good, so the work is O(n).

### Pseudocode

Let's write the final plan in plain steps. We will turn it into code in the next section.

```
read n and the array a
phase 1: make every label v in 1..n sit at index v - 1 if it can
    for i from 0 to n - 1:
        while a[i] is in 1..n and a[a[i] - 1] is not a[i]:
            v = a[i]
            j = v - 1
            swap a[i] and a[j]
phase 2: find the first index that does not hold its own number
    answer = n + 1
    for i from 0 to n - 1:
        if a[i] is not i + 1:
            answer = i + 1
            stop
print answer
```

## Writing The Solution

If the examples and the pseudocode are clear, this part is short and easy. Most of the work was in the thinking. Before you type, here are the sanity checks:

- Is the range check `1 ≤ a[i] ≤ n` before any use of `a[a[i] - 1]`?
- Does the `while` stop when the home already holds the same value (`a[a[i] - 1] != a[i]`), and not when `a[i] == i + 1`?
- Is the target index saved in its own variable before the swap writes anything?
- Does the answer start at `n + 1`, so the "all of 1..n used" case prints `n + 1`?
- Does 0 count as junk? It is out of the range `1..n`, so the range check skips it by itself.
- Is `while` used, and not `if`, so that the value that arrives at index `i` is also checked?
- Is the input read fast? 10^5 numbers is small, but the habit costs nothing.
- Does `i` loop to `n - 1` in both loops (`i < n`, not `i <= n`)?
- Does the program print one number and a newline?

**Test it against the brute force.** Write a small loop that makes random arrays with `n` up to 8 and values from -3 to 10, runs the swap solution and the "try 1, 2, 3" brute force, and stops at the first difference. Small values make repeats very common, so a bad stop rule hangs within a few tries (put a time limit on the run). The missing `n + 1` shows up as soon as a random array happens to be a permutation. Random values rarely hit one, so also make permutations of `1..n` on purpose.

Here is the full C++ program.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Phase 1: send every label v in 1..n to its home index v - 1 by swaps.
    // A label that is out of range, or whose home already holds v, stays where it is.
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
            int v = a[i];
            int j = v - 1;               // compute the target index first
            a[i] = a[j]; a[j] = v;       // viz: swap
        }
    }
    // Phase 2: the first index whose label is not its home number gives the answer.
    int ans = n + 1;
    for (int i = 0; i < n; i++) {
        if (a[i] != i + 1) {
            ans = i + 1;   // viz: found
            break;
        }
    }
    cout << ans << '\n';
    return 0;
}
```

And the same program in Java.

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Phase 1: send every label v in 1..n to its home index v - 1 by swaps.
        // A label that is out of range, or whose home already holds v, stays where it is.
        for (int i = 0; i < n; i++) {
            while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
                int v = a[i];
                int j = v - 1;               // compute the target index first
                a[i] = a[j]; a[j] = v;       // viz: swap
            }
        }
        // Phase 2: the first index whose label is not its home number gives the answer.
        int ans = n + 1;
        for (int i = 0; i < n; i++) {
            if (a[i] != i + 1) {
                ans = i + 1;   // viz: found
                break;
            }
        }
        System.out.println(ans);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
```

> **Note:** Look how short the solution is, compared with how long the thinking was. The code is 8 lines of logic. Everything else in this editorial was the reason those 8 lines are right. That is normal for this kind of problem.

### The C++ program, line by line

- **`#include <bits/stdc++.h>` and `using namespace std;`** bring in the standard tools: `vector`, `cin`, `cout`. This is the usual shortcut for contests.
- **`ios::sync_with_stdio(false); cin.tie(nullptr);`** turn off a slow link between `cin` and the old C input. With `10^5` numbers it is not needed to pass, but it is a good habit and costs 1 line.
- **`int n; cin >> n;`** reads the number of shelves.
- **`vector<int> a(n);`** makes the array of `n` integers. A label is at most `10^9` in size, which fits in an `int` (limit about 2.1 · 10^9).
- **The reading loop** puts the labels in `a[0]` to `a[n - 1]`.
- **The outer `for (int i = 0; i < n; i++)`** visits each index once. It is the "stand at index `i`" step.
- **`while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i])`** is the heart. The 1st part, `a[i] >= 1`, throws out 0 and negative labels. The 2nd part, `a[i] <= n`, throws out the labels that are too big. Only after both are true do we compute `a[a[i] - 1]`, so the index is always valid. The 3rd part asks: does the home already hold this value? If yes, we stop. That is the repeat rule.
- **`int v = a[i];`** saves the label, because `a[i]` is about to change.
- **`int j = v - 1;`** is the home of `v`. We compute it before we write anything.
- **`a[i] = a[j]; a[j] = v;`** is the swap. The old `a[j]` goes to index `i`, and `v` goes home. The value that came to index `i` will be tested again by the `while`.
- **`int ans = n + 1;`** is the answer if no index is wrong. This line is what handles Example 2.
- **The second `for` loop** looks at each index. `if (a[i] != i + 1)` finds the first index that does not hold its own number. We set `ans = i + 1` and `break`, because we want the smallest.
- **`cout << ans << '\n';`** prints the answer once.

### The Java program, line by line

- **`public class Main`** is required by the judge: the class must be called `Main`.
- **`In in = new In();`** makes the fast reader. The class `In` is at the bottom of the file. It uses a `BufferedReader` and a `StringTokenizer`. This is much faster than `Scanner` for large inputs. You only call `in.nextInt()`.
- **`int n = in.nextInt();`** reads the number of shelves.
- **`int[] a = new int[n];`** makes the array. Every label fits in an `int`, as in C++.
- **The reading loop** fills `a`.
- **The `for` and `while` lines** are the same as in C++. Java checks every array access. If you wrote the range test in the wrong order, `a[a[i] - 1]` would crash with `ArrayIndexOutOfBoundsException` instead of silently reading junk. That is nice for finding bugs, and the correct order never crashes.
- **`int v = a[i]; int j = v - 1; a[i] = a[j]; a[j] = v;`** has no built-in swap for array elements in Java, so we do it by hand with the saved value `v`. The same rule holds: compute `j` first.
- **`int ans = n + 1;` and the scan loop** are the same as in C++.
- **`System.out.println(ans);`** prints the answer and a newline.
- **The `In` class** has `next()`, which reads the next piece of text, and `nextInt()`, which turns it into an `int`. `next()` keeps reading lines until a token is found. It does not matter if the labels are on 1 line or on many lines.

The Python and JavaScript versions below follow the same 2 phases. Python assigns the left side from left to right, so it needs the saved `j = v - 1` before the tuple assignment. In JavaScript the labels sit in an `Int32Array`, since every label fits in 32 bits, and typed arrays make the swaps cheap.

[[code-tabs]]

## Testing / Reflection

Let's run the code on Sample 1, and watch each swap send a number home and then the scan stop at the first index that holds the wrong number. In the slider below, the array is shown with index `i`, the saved value `v` and the target `j`.

[[visual:first-free-shelf-dry-run]]

The same run as a table. Each row is 1 swap. We write the array after the swap.

| swap | i | v | j | array after the swap |
|---|---|---|---|---|
| 1 | 0 | 5 | 4 | 3 3 7 1 5 -4 2 |
| 2 | 0 | 3 | 2 | 7 3 3 1 5 -4 2 |
| 3 | 0 | 7 | 6 | 2 3 3 1 5 -4 7 |
| 4 | 0 | 2 | 1 | 3 2 3 1 5 -4 7 |
| 5 | 3 | 1 | 0 | 1 2 3 3 5 -4 7 |

After swap 4, index 0 holds a 3 whose home already holds 3, so the `while` stops. Indexes 1 and 2 are home. After swap 5, index 3 holds the repeat 3. Index 5 holds the junk -4. The scan then finds `a[3] = 3`, which is not 4, so it prints 4.

**Time complexity: O(n):** see "Why it finishes" for the swap count. The final scan is at most `n` steps. For `n = 10^5` that is a few hundred thousand simple steps. The brute force needs up to 5 · 10^9 comparisons. On the biggest reverse test, our swap version ran in a few milliseconds on our machine.

**Space complexity: O(1) extra.** A handful of integers. The input array is reused as the table of marks. The `seen` array version uses O(n) extra and is just as fast.

### Interesting observations

- **The answer range shrinks the problem.** "The answer is in 1..n + 1" turns a search over all positive numbers into `n` yes/no questions.
- **The value is the address.** The number `v` lives at index `v - 1`. Once you see that, the input array can serve as its own hash table, and no hash function is needed.
- **Repeats and junk are the same thing to the method.** A repeat whose home is full, and a label like -4, both just stay where they are. Both end up in a slot whose index says "this number is missing".
- **Sorting is a fallback, not the goal.** Sorting gives a correct O(n log n) answer, and it is good to know it. But the array-as-table idea gets the same order for free: the swaps put each number at the index that its value names.
- **The trade is the input order for space.** We gain O(1) space, and we lose the original order of the labels.

### How we tested it

- The brute force checked every small test.
- Permutations of `1..n` (shuffled, and in reverse) check the `n + 1` answer, up to `n = 10^5`.
- Arrays with every label equal to 1, every label equal to 2, and "each of 1..k twice" make a swap loop without the repeat check run for ever.
- Labels that are all 0 or negative, and labels that are all bigger than `n`, give the answer 1.
- `0 1 2 3 4 5` checks that 0 never fills a number. Many tests without 0 catch counting 0 as positive.
- Large tests where the answer is close to `n`, or is `n + 1`, make the "try 1, 2, 3" scan do about 5 · 10^9 comparisons and time out.
- Labels at exactly `-10^9` and `10^9` check that big values are read and skipped correctly.

### Solved variants

Once you know the idea, you can solve its cousins. Here are 4, each with a worked answer.

#### Variant 1: the smallest missing number from 0

**Task.** The labels may now start at 0, and 0 counts. Print the smallest number `k ≥ 0` that is not a label.

**What changes?** The answer is now in `0..n`. There are 2 ways to solve it.

**Way 1: reduce it to the original.** The smallest `k ≥ 0` that is not a label is simply 0 if 0 is not a label. If 0 is a label, then 0 is used, and the answer is the smallest positive number that is not a label, which is exactly the original answer. So: scan for a 0. No 0? Print 0. Otherwise run the original solution. No new code is needed.

**Way 2: shift the homes.** There are `n + 1` candidates and only `n` labels. The home of the number `v` is index `v`, not `v - 1`. We keep labels in `0..n - 1` (a label `n` has no home). The final scan looks for the first index `i` with `a[i] != i`, and the default answer is `n`.

**Which one to pick?** Both run in O(n) time and O(1) extra space. Way 1 costs 1 extra scan for the 0 and reuses code that is already tested, so there is less to get wrong. Way 2 needs new code, and the new code has its own traps (the home is `v`, the guard is `a[i] < n`, the default is `n`). In an interview, say Way 1 first, because it shows that you see the reduction, and then show Way 2 if the interviewer asks for it.

```cpp
int smallestFromZero(vector<int> a) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        while (a[i] >= 0 && a[i] < n && a[a[i]] != a[i]) {
            int v = a[i];
            a[i] = a[v];
            a[v] = v;
        }
    }
    for (int i = 0; i < n; i++)
        if (a[i] != i) return i;
    return n;
}
```

**Worked example.** The labels are `1 0 3 3 -1 6`, so `n = 6`. Index 0 holds 1, whose home is index 1, which holds 0. Swap: `0 1 3 3 -1 6`. Index 0 now holds 0, home. Index 1 holds 1, home. Index 2 holds 3, and its home, index 3, already holds 3. Stop. Index 3 holds 3, home. Index 4 holds -1, junk. Index 5 holds 6, which is more than `n - 1 = 5`, so it has no home. The scan: index 2 holds 3, not 2. **The answer is 2.** Way 1 agrees: 0 is a label, and the original answer for these labels is 2. We also checked it against the simple "try 0, 1, 2, ..." method, which gives 2 as well.

#### Variant 2: the same answer, with signs instead of swaps

**Task.** Solve the same problem with O(1) extra space, but without moving labels around. Some interviewers ask for this "mark in place" style.

**Idea.** The sign of `a[v - 1]` will say "the number `v` is used". First turn every junk label (0, negative, or bigger than `n`) into `n + 1`, a number that is positive and out of range. Then, for each label, take its absolute value `v`. If `v` is in `1..n`, make `a[v - 1]` negative (if it is not already). At the end, the first index that is still positive gives the answer.

```cpp
int smallestBySigns(vector<int> a) {
    int n = a.size();
    for (int i = 0; i < n; i++)
        if (a[i] <= 0 || a[i] > n) a[i] = n + 1;
    for (int i = 0; i < n; i++) {
        int v = abs(a[i]);
        if (v <= n && a[v - 1] > 0) a[v - 1] = -a[v - 1];
    }
    for (int i = 0; i < n; i++)
        if (a[i] > 0) return i + 1;
    return n + 1;
}
```

**Worked example.** Sample 1, `5 3 7 1 3 -4 2`, `n = 7`. Cleaning turns -4 into 8: `5 3 7 1 3 8 2`. Now we mark, 1 index at a time, always reading the absolute value `v` of `a[i]`:

- `i = 0`: `v = 5`, so index 4 turns negative: `5 3 7 1 -3 8 2`.
- `i = 1`: `v = 3`, so index 2 turns negative: `5 3 -7 1 -3 8 2`.
- `i = 2`: the entry is `-7`, so `v = 7`, and index 6 turns negative: `5 3 -7 1 -3 8 -2`.
- `i = 3`: `v = 1`, so index 0 turns negative: `-5 3 -7 1 -3 8 -2`.
- `i = 4`: the entry is `-3`, so `v = 3`, and index 2 is already negative. Nothing changes.
- `i = 5`: `v = 8` is out of range. Nothing changes.
- `i = 6`: the entry is `-2`, so `v = 2`, and index 1 turns negative: `-5 -3 -7 1 -3 8 -2`.

The first positive entry is at index 3. **The answer is 4.** It matches.

**What is different?** We never moved a label, but we did change the values: the junk is overwritten. Every number is read with `abs`, because earlier steps may have flipped it. Compared with the swap method, the code needs the extra cleaning pass and an `abs` in every read. It is a different trade, not a free gain.

#### Variant 3: the labels are already sorted and distinct

**Task.** The labels are sorted, all positive, and all different (for example a register in order). Find the first free positive number.

**Idea.** In such an array, `a[i] == i + 1` is true for a prefix and false after that. The first index where it is false is the answer. A prefix that flips from true to false is the classic job for binary search: O(log n).

```cpp
int smallestInSorted(const vector<int>& a) {
    int lo = 0, hi = a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == mid + 1) lo = mid + 1;
        else hi = mid;
    }
    return lo + 1;
}
```

**Worked example.** The labels are `1 2 3 5 6 9`. The first check is at index 3 (`lo = 0, hi = 6, mid = 3`): `a[3] = 5`, not 4, so `hi = 3`. Next, `mid = 1`: `a[1] = 2` is right, so `lo = 2`. Next, `mid = 2`: `a[2] = 3` is right, so `lo = 3`. Now `lo = hi = 3`. **The answer is 4.** For `1 2 3`, the checks keep saying "right", `lo` climbs to 3, and the answer is 4. We checked this code against the brute force on 20000 random small arrays.

**Why is it allowed?** The `a[i] == i + 1` test is monotone only because the labels are sorted and distinct. If the labels may repeat or may be junk, it is not, and binary search would give wrong answers. We would be back to the main method.

#### Variant 4: list every free number in 1..n

**Task.** Print every number in `1..n` that is not a label, in increasing order.

**Idea.** After phase 1, the free numbers in `1..n` are exactly the numbers `i + 1` for every index `i` with `a[i] != i + 1`. This is what the proof showed: `a[k - 1] = k` if and only if `k` is a label. So one more scan lists all of them. Phase 1 stays the same.

```cpp
vector<int> allFree(vector<int> a) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
            int v = a[i];
            int j = v - 1;
            a[i] = a[j];
            a[j] = v;
        }
    }
    vector<int> free;
    for (int i = 0; i < n; i++)
        if (a[i] != i + 1) free.push_back(i + 1);
    return free;
}
```

**Worked example.** Sample 1 ends as `1 2 3 3 5 -4 7`. Index 3 holds 3 instead of 4, and index 5 holds -4 instead of 6. So the free numbers in `1..7` are **4 and 6**. This is the idea behind `all-missing-badges`. The numbers above `n` are not listed, because we did not look at them.

> **Note:** Notice that the one proof gave us 4 solved problems. When you understand why an invariant holds, new problems are small edits. When you only remember the code, each new problem looks like a new puzzle.

### Common mistakes, with verdicts

Each row is a real bug that a learner can write. The "verdict" is what the judge says. We ran the small ones, and the outputs below are real.

| mistake | what happens | verdict |
|---|---|---|
| The `while` stops only when `a[i] == i + 1` | On a repeat, the swap exchanges 2 equal numbers for ever. Sample 1 and `1 1 1 1 1` never finish. | Time limit exceeded |
| The answer starts at `n`, not `n + 1` | `2 3 1` prints 3, and the answer is 4. A permutation of `1..n` gives the wrong number. | Wrong answer |
| 0 is treated as a positive label (homes at index `v`) | `1 2 3` prints 0, and so does Sample 1. The program looks for the smallest free number from 0. | Wrong answer |
| The range check comes after `a[a[i] - 1]` | A label like -4 reads `a[-5]`. In C++ that is undefined behaviour (garbage or a crash). In Java it throws an exception. | Runtime error in Java and Python; in C++ undefined (it may print the right answer on some inputs and crash on others) |
| `if` in place of `while` | `2 3 4 1` prints 1, and the answer is 5. The value that arrives at index `i` is never moved. | Wrong answer |
| The swap writes `a[a[i] - 1]` after `a[i]` has changed | `2 3 1` becomes `3 3 2`: the label 1 is lost, and the loop cycles for ever. | Time limit exceeded |
| Answer = largest label + 1 | Sample 1 prints 8, and the answer is 4. | Wrong answer |
| Answer = `n(n+1)/2` minus the sum | Sample 1 prints 7, and the answer is 4. | Wrong answer |
| Answer = count of positive labels + 1 | Sample 1 prints 7, and the answer is 4. | Wrong answer |
| Sort, then compare `a[i]` with `i + 1`, without skipping junk and repeats | Sample 1 sorts to `-4 1 2 3 3 5 7` and prints 1, and the answer is 4. | Wrong answer |
| Try 1, 2, 3, ... with a full scan each time | Correct, but about 5 · 10^9 comparisons on the reverse test with `n = 10^5`. | Time limit exceeded |
| A `seen` array of size `n + 1` | `seen[n + 1]` is read when all of `1..n` are used. | Runtime error in Java and Python; in C++ undefined (it often passes by luck, so the bug hides) |

Two of these deserve a second look.

**The `seen` array of size `n + 1`.** The indexes are 0 to `n`. When all of `1..n` are labels, the scan reaches `seen[n + 1]`, which does not exist. The size must be `n + 2`, or you must print `n + 1` yourself when the scan ends. This is a very common off-by-one. In C++ it is worse: reading `seen[n + 1]` is undefined behaviour, and it can silently print the right answer, so tests may pass while the bug stays.

**The range check after the use.** `a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]` is not the same as `a[a[i] - 1] != a[i] && a[i] >= 1 && a[i] <= n`. In the 2nd form, a label of -4 is used as an index before it is tested. The order of `&&` parts is part of the logic. The left part guards the right part. In C++ the wrong order is undefined behaviour too: it may print the right answer on 1 sample and crash on another.

### Related problems

- **`cyclic-sort-roll-calls`** is the same swap-to-home move when the values are exactly `1..n`. Solve it first if the idea of a home index still feels new.
- **`all-missing-badges`** asks for every free number in `1..n`, as in our Variant 4: after the swaps, list the indexes that do not hold their own number.
- **`two-lost-seat-numbers`** promises all-different labels and exactly 2 missing, so the counting tricks that failed in Idea B (sums, XOR) work there. Compare the 2 promises with ours. Also note that `all-missing-badges` has its own optimal that marks with signs, which is our Variant 2.

Do them in this order: `cyclic-sort-roll-calls` (easiest), `all-missing-badges`, `two-lost-seat-numbers`. Then come back to this problem and write the solution from memory.

### Interview follow-ups

**Must the array be restored afterwards?**
With the sign method (Variant 2), a final `abs()` pass restores every value except the junk, which was overwritten. With the swap method, the original order cannot be restored without a copy, and a copy costs O(n) space.

**The labels arrive as a stream that cannot be stored. Can you use O(1) memory?**
No. The answer depends on which of `n` numbers were seen, and that is `n` bits of information, so any method needs about `n` bits. A bitset of `n + 2` bits is enough: only about 12.5 KB for `n = 10^5`.

**What if the labels can be up to 10^18?**
Nothing changes in the method. Only labels in `1..n` are ever used as an index, so read the labels in 64-bit and compare them with `n` before you use one.

**How would you find the k-th missing positive number?**
Run the swaps, then list the indexes that do not hold their own number, in increasing order (Variant 4). If there are at least `k` of them, the k-th one is the answer. If not, the answer lies above `n`, where labels bigger than `n` can still be used. Sort those big labels and keep counting.

**Labels are added one by one, and the answer is asked after each one. What do you do?**
Keep a `seen` array of size `n + 2` and a pointer `p` that starts at 1. When a label `x` in `1..n` arrives, mark it. Then move `p` up while `seen[p]` is true. The pointer only moves up and never moves back, so all moves together cost O(n), and each answer is `p`.

### Revision card

**Question:** `n` labels (negative, 0, huge, repeated). Find the smallest positive integer that is not a label, in O(n) time and O(1) extra space. What do you do, and which 3 traps break it?

**Answer:** The answer is in `1..n + 1`. Swap each `v` in `1..n` to index `v - 1` while `a[a[i] - 1] != a[i]`, and compute the target index first. Then the first `i` with `a[i] != i + 1` gives `i + 1`, and if there is none the answer is `n + 1`. Traps: stopping the swaps at `a[i] == i + 1` (a loop for ever on repeats), forgetting `n + 1`, and counting 0 as positive. A `seen` array of size `n + 2` also passes, with O(n) space.

**When the numbers you search for are 1 to n, the array already has a slot for each of them: let the value tell you its index, and the array becomes its own table.**
