## Problem

**`n` passengers stand in a line with token numbers `a_1, …, a_n`, from front to back. Count the pairs of positions i < j where the one ahead holds a strictly bigger number: a_i > a_j.**

```
Input:
5
4 2 5 1 3

Output:
6
```

The token 4 stands ahead of 2, 1 and 3, which are all smaller: 3 pairs. The token 2 stands ahead of 1: 1 pair. The token 5 stands ahead of 1 and 3: 2 pairs. The tokens 1 and 3 at the back add nothing. In all, 3 + 1 + 2 = 6 pairs are out of order.

## Understand The Problem

Let's not jump to a solution. This chapter is about reading the limits first, so let's start there.

> **Note:** In an interview, this problem is often asked to see whether you rush to a clever method. Say the limit first: "n is at most 3000, so all pairs is about 4.5 · 10^6 checks." Then offer the faster method as a follow-up, not as your first answer.

Break the statement into parts:

- **A pair of positions i < j.** We look at 2 different people, the one at position i ahead of the one at position j. Each pair of people is looked at once.
- **a_i > a_j, strictly.** The one ahead has a bigger number. If both hold the same number, the pair is **not** out of order. Families share token numbers, so ties happen.
- **The order of the line matters.** If the smaller number is ahead, the pair is fine. Swapping 2 people can change the answer.

Such pairs are often called **inversions**. The count tells how far the line is from being sorted. A sorted line has 0. A line in exact reverse order has the most.

The shape of the solution, before we know it:

```
out_of_order(a) -> number of (i, j) with i < j and a[i] > a[j]
```

### Questions about the input

- How many people? **From 1 to 3000.** With 1 person there are no pairs.
- How big is a token? **From 1 to 10^9.** It fits in a 32-bit `int`.
- Can tokens repeat? **Yes.** This is the main trap.

### Questions about the output

- What is the smallest answer? **0**, for a sorted line or a line of equal tokens.
- What is the largest? When every pair is out of order, the answer is the number of pairs, n · (n − 1) / 2. For n = 3000 that is 3000 · 2999 / 2 = 4,498,500. That fits in an `int`, but the reference uses `long long` and `long`, a habit that costs nothing.

## Coming Up With The Solution

Let's try a few lines by hand.

**Example 1:** `4 2 5 1 3` → 6.

**Why this example?** It is the sample, with no ties. We counted it above, person by person: for each person, count the smaller numbers behind them.

**Example 2:** `7 7 3 7` → 2.

**Why this example?** It has ties. The 2 front 7s are both ahead of the 3, so 2 pairs. The pairs (7, 7) are ties and do not count. The 3 is ahead of the last 7, which is the right order. A solution that counts ties gets 5 here.

**Example 3:** `10 8 6 2` → 6.

**Why this example?** The line is in exact reverse order, so every one of the 4 · 3 / 2 = 6 pairs is out of order. It is the largest answer for 4 people.

**Example 4:** `5 5 5 5` → 0.

**Why this example?** Every pair is a tie. The answer is 0, the same as for a sorted line. Strict `>` matters here most of all.

Observations:

- For each person, we count how many people **behind** them hold a **smaller** number. The answer is the total of those counts.
- Ties never count.
- The answer is at most n · (n − 1) / 2, the number of pairs.

Here is the first observation as a table for Example 1:

```
position  token  smaller tokens behind   count
0         4      2, 1, 3                 3
1         2      1                       1
2         5      1, 3                    2
3         1      -                       0
4         3      -                       0
total                                    6
```

Each row looks only backwards in the line, at the people behind. So no pair is counted twice: the pair (4, 1) is counted in the row of 4, and never in the row of 1.

### Brute force

The direct way: check every pair.

```
total = 0
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        if a[i] > a[j]:
            total = total + 1
print total
```

The inner loop starts at `i + 1`. So j is always behind i, and each pair is checked once.

Now the question of this chapter: is it fast enough? Count the steps. For i = 0 the inner loop runs n − 1 times, for i = 1 it runs n − 2 times, and so on down to 0. The total is (n − 1) + (n − 2) + … + 1 + 0 = n · (n − 1) / 2. For n = 3000 that is 4,498,500 checks, about 4.5 · 10^6.

Look at the table from the lesson: "n up to 5000 → O(n^2), check every pair". Our n is 3000, inside that row. 4.5 · 10^6 is about 1/20 of the 10^8 simple steps a computer does in about 1 second. So **the pair loop is an accepted solution**. On our machine the C++ version runs in a few milliseconds, and even the Python version takes well under a second.

How much room is left? Let's push the limit in our heads. At n = 10^4 the loop would make about 5 · 10^7 checks. C++ and Java still pass that in well under a second. Python would need about 3 seconds or more, right at its limit, because each Python step is much slower than a machine step. So the row "n up to 5000" in the table is a safe edge for every language, and n = 3000 is safely inside it. This is also why the time limit for Python is 3 times larger: the setter expects the same O(n^2) method in every language, not a different one.

> **Note:** n = 3000 is a deliberate choice by the setter. It is big enough that O(n^3) would fail (2.7 · 10^10 steps), but small enough that O(n^2) passes. When you see a limit like this, the setter is telling you: "pairs are fine, triples are not".

Now the 2 tempting wrong turns. Both change only 1 character or 1 number, and both give wrong answers.

**Wrong turn 1: counting ties.** You may write `a[i] >= a[j]`, maybe by habit, or because "the one ahead is not smaller" sounds right. **But this gives the wrong answer!** On Example 2, `7 7 3 7`, it counts these pairs:

```
(0,1): 7 >= 7  yes   <- a tie, wrongly counted
(0,2): 7 >= 3  yes
(0,3): 7 >= 7  yes   <- a tie, wrongly counted
(1,2): 7 >= 3  yes
(1,3): 7 >= 7  yes   <- a tie, wrongly counted
(2,3): 3 >= 7  no
```

It prints 5 instead of 2. On Example 4, `5 5 5 5`, it prints 6 instead of 0. Lines with few different numbers, where most pairs are ties, make this bug fail badly.

**Wrong turn 2: starting j at 0.** You may write both loops from 0 to n − 1. Then for a bigger number at position i and a smaller one at position j, the pair is counted when the outer loop is at the bigger one, **whether it is ahead or behind**. So it counts every pair of different numbers, not only the out-of-order ones. On Example 1, all 5 numbers are different, so it counts all 10 pairs and prints 10 instead of 6. It is only right by luck when the line is in exact reverse order, like Example 3.

What about starting j at i? Then the loop also checks each person against themselves. With strict `>`, `a[i] > a[i]` is always false, so the answer does not change. It wastes n checks, but it is not a bug. With `>=`, it would add n wrong pairs on top of the ties.

### Optimal

For these limits, the pair loop **is** the right answer. A faster method exists, and every interviewer will ask about it, but here it is not needed. Let's see why the pair loop is correct, then sketch the faster idea for bigger n.

**Why the pair loop is correct.** Every pair of positions {p, q} with p < q is visited exactly once: when i = p and j = q. The loop never visits j ≤ i. At that visit it adds 1 if and only if a[p] > a[q]. So the final total is the number of out-of-order pairs, no more and no less.

Let's check the rule on Example 2, `7 7 3 7`, row by row, the way the loop sees it:

```
i = 0 (7): behind are 7, 3, 7 -> only 3 is smaller -> 1
i = 1 (7): behind are 3, 7    -> only 3 is smaller -> 1
i = 2 (3): behind is 7        -> nothing smaller   -> 0
i = 3 (7): nobody behind                           -> 0
total 2
```

Each tie, 7 against 7, is looked at and rejected by the strict test. The pair (3, 7) is looked at once, from the 3, and rejected because 3 is smaller. So the loop gives 2, the right answer, and the 3 pairs it rejected as ties are exactly the ones `>=` would add.

**Cutting the constant.** We can make each step a little cheaper without changing the class. Read a[i] once into a local variable `ai` before the inner loop, so the inner loop compares `ai` with `a[j]`. The reference code does this. It matters a bit in Python, where each list read costs time. In C++ and Java the compiler usually does it for us. It does not change O(n^2), and at 4.5 · 10^6 steps it is not needed for the time limit. It just keeps the inner loop clean.

> **Note:** First choose the complexity class from the table. Only then think about constants. Here O(n^2) is already enough, so the best code is the simplest correct code.

**When n is 2 · 10^5.** Then n^2 / 2 is 2 · 10^10, far too slow. The table says O(n log n). The classic way is to count during a **merge sort**. Merge sort splits the line into 2 halves, sorts each half, and merges them. Every out-of-order pair has either both people in the left half, both in the right half, or one in each. The first 2 kinds are counted inside the halves. The third kind is counted during the merge: when a number from the right half is placed before some numbers still waiting in the left half, each of those waiting numbers is bigger and stands ahead, so each makes one out-of-order pair.

Let's see one merge. The left half is `2 4 5` (already sorted) and the right half is `1 3`:

```
take 1 from the right: 3 left numbers wait (2, 4, 5) -> 3 pairs
take 2 from the left
take 3 from the right: 2 left numbers wait (4, 5)    -> 2 pairs
take 4, take 5 from the left
cross pairs: 3 + 2 = 5
```

Check by hand: the cross pairs (left ahead, right behind, left bigger) are (2, 1), (4, 1), (5, 1), (4, 3) and (5, 3). That is 5. Ties need care: when the 2 front numbers are equal, take the left one first, so a tie is never counted. This method costs O(n log n). You will build it fully in S5. A Fenwick tree over the values gives another O(n log n) method.

For this problem, though, that machinery is extra code and extra risk for no gain.

## Writing The Solution

Sanity checks before the code:

- Does the inner loop start at **i + 1**?
- Is the test **strict**, `a[i] > a[j]`, so that ties are not counted?
- Is the count a type big enough for 4,498,500? `int` is enough; `long long` and `long` are safer for follow-ups.
- Is the input read in a simple, safe way? There are at most 3001 numbers, so even plain reading is fast. The reference still turns off sync in C++, and reads bytes by hand in Java, as a habit.

[[code-tabs]]

The C++ and Java code is the same line by line: 2 loops, 1 strict comparison, 1 counter. In Python the same 2 loops run 4.5 · 10^6 checks in well under a second. In JavaScript the tokens go into an `Int32Array`, and the count is a plain `Number`, which is exact far beyond 4,498,500.

> **Note:** When a problem is small enough for the simple loops, spend your time on the details: where each loop starts, and whether the test is `>` or `>=`. Those 2 details are what the wrong solutions here get wrong.

## Testing / Reflection

Let's run the code on the line 3, 1, 3, 2 and watch each out-of-order pair as it is found.

[[visual:tokens-dry-run]]

The first 3 is ahead of the 1 and the 2, which are smaller: 2 pairs. It is also ahead of the other 3, but that is a tie, so it is skipped. The 1 is ahead of the 3 and the 2, which are bigger: no pairs. The second 3 is ahead of the 2: 1 pair. The total is 3.

**Time complexity:** O(n^2): n · (n − 1) / 2 ≈ 4.5 · 10^6 checks for n = 3000. Merge sort counting would be O(n log n).

**Space complexity:** O(1) besides the input.

Interesting observations:

- **The limit named the method.** n ≤ 3000 sits in the O(n^2) row. There is a faster method, but it is not needed.
- **One character decides the answer.** `>` and `>=` differ on every tie.
- **One number decides the answer.** Starting j at i + 1 instead of 0 is what makes the pair ordered.

How we tested it:

- The brute force, which lists all pairs with Python's `combinations`, checked every small line.
- Lines with only 3 different values, and lines of all-equal tokens, catch `>=`.
- Lines with all different values catch the loop that starts j at 0.
- A line of 3000 tokens in exact reverse order gives the largest answer, 4,498,500.

Common mistakes:

- Counting ties with `>=`.
- Starting the inner loop at 0 and counting pairs in both directions.
- Reaching for merge sort first, and getting the tie rule or the merge count wrong.

Related problems in this chapter: `triple-sum-small` (where n ≤ 300 lets 3 nested loops pass) and `many-small-tests` (where the work must be counted over all test cases together).

Interview follow-ups:

- **What if n is 2 · 10^5?** n^2 / 2 is 2 · 10^10: too slow. Count during merge sort, in O(n log n), as sketched above. The answer can then reach about 2 · 10^10, so it **must** be `long long` or `long`.
- **What is the fewest swaps of neighbours that sort the line?** Exactly the number of inversions. Each swap of 2 neighbours that are out of order fixes exactly 1 inversion and changes no other pair. Bubble sort does this, which is why it makes exactly that many swaps.
- **What if we only want pairs where the one ahead is at least 2 bigger?** Change the test to `a[i] - a[j] >= 2`. The pair loop handles any rule about 2 numbers. Merge sort counting needs a separate pass for such rules, which is one more reason to prefer the pair loop when n is small.
- **How many pairs are in the right order, a_i < a_j?** Every pair is out of order, a tie, or in order. So in order = all pairs − out of order − ties. Ties can be counted from how often each value appears: a value that appears c times makes c · (c − 1) / 2 tie pairs. For `7 7 3 7` there are 6 pairs, 2 out of order and 3 ties (the three 7s), so 1 pair is in order: the 3 ahead of the last 7.
- **What if the tokens are only 1, 2 or 3?** Walk the line once and keep how many of each value you have seen so far. When you reach a token v, every bigger value already seen stands ahead of it and makes an out-of-order pair. That is O(n · 3) work, so the value range, not n, sets the cost.
- **What if the line keeps changing, one swap at a time, with a query after each?** That needs a data structure, like a Fenwick tree, to update the count quickly. It is a much harder problem.

**Revision card:** n ≤ 3000 → O(n^2): 4.5 · 10^6 checks. Inner loop from i + 1, strict `>`. Ties are not out of order. For n = 2 · 10^5 count inversions during merge sort, O(n log n), with a 64-bit answer.

**A faster algorithm is a tool, not a goal. When the limits say the simple loops pass, write the simple loops and get the details right.**
