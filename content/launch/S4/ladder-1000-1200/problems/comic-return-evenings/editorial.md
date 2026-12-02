## Problem

**`n` students pass comics by a fixed rule: every evening the student in room `i` gives the comic he holds to room `p[i]`, where `p` is an order of `1..n`. For every student, print after how many evenings his own comic is back with him. There are `t` test cases.**

```
Input:
2
5
2 3 1 5 4
1
1

Output:
3 3 3 2 2
1
```

In the first case the comic of student 1 goes to room 2, then room 3, then back to room 1: 3 evenings. Students 4 and 5 just swap, so their comics are home after 2 evenings. In the second case the only student keeps his comic, so the answer is 1.

## Understand The Problem

This is a ladder problem, so there is no hint about the method in the statement. Let's first read the rule very carefully and follow one comic.

Student `i` gives the comic **he is holding** to room `p[i]`. On evening 1 he holds his own comic, so after evening 1 his comic is in room `p[i]`. On evening 2 the student in room `p[i]` passes it on, to room `p[p[i]]`. So **a comic simply follows the arrows `i → p[i]`**, one arrow per evening. The answer for student `i` is the number of arrows his comic takes until it is back in room `i`.

The statement also says: every student receives exactly 1 comic each evening, because `p` holds every number from 1 to `n` once. Such a list is a **permutation**. That sentence is the most important line of the statement, and we will see why.

The details that decide the output:

- **`p[i] = i` means the student keeps his own comic.** After evening 1 it is still with him, so his answer is 1, not 0.
- **We print 1 number per student**, in room order, on 1 line per test case.
- **There are `t` test cases**, and the sum of all `n` is at most 10^5. Each test case is a fresh hostel: nothing carries over.

The shape of the solution, before we know it:

```
read t -> for each case: read p -> for each student: count arrows until home -> print the n counts
```

### Questions about the input

- How many students in total? **The sum of `n` is at most 10^5,** so the total input is small, but 1 case can have all 10^5 students.
- Can 2 students give to the same room? **No.** `p` is a permutation, so every room receives exactly 1 comic.
- Can a student give to himself? **Yes,** when `p[i] = i`.

### Questions about the output

- Does every comic come home? **Yes, always.** We will prove it below; it follows from the permutation rule.
- How big can an answer be? **Up to `n`,** when all students form 1 big round. It fits easily in an `int`.
- Can several outputs be right? **No.** Each answer is a fixed number.

> **Note:** When a statement says "every element appears exactly once" or "everyone receives exactly one", it is telling you the structure is a permutation. For a permutation, following `i → p[i]` always comes back to `i`. That fact is the whole problem.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `p = 2 3 1 5 4` → `3 3 3 2 2`.

**Why this example?** It has 2 rounds of different lengths, 3 and 2. It shows that students on the same round share the same answer.

**Example 2:** `p = 1 2 3 4` and `p = 2 1 4 3` → `1 1 1 1` and `2 2 2 2`.

**Why this example?** The first case is all students keeping their own comic: the answer is 1, not 0. The second case is all swaps. Together they also check that 2 test cases do not mix.

**Example 3:** `p = 4 6 2 1 5 3` → `2 3 3 2 1 3`.

**Why this example?** The rounds are mixed up in the room order: room 1 is on a round with room 4, and room 2 with rooms 6 and 3. It shows that a round is not a block of neighbouring rooms.

Let's start from index 0 on Example 1, but think in rooms 1 to 5, and follow each comic:

- Student 1: `1 → 2 → 3 → 1`. 3 arrows, so 3 evenings.
- Student 2: `2 → 3 → 1 → 2`. 3 evenings.
- Student 3: `3 → 1 → 2 → 3`. 3 evenings.
- Student 4: `4 → 5 → 4`. 2 evenings.
- Student 5: `5 → 4 → 5`. 2 evenings.

Look at students 1, 2 and 3. They walk around **the same circle** of rooms, `1 → 2 → 3 → 1`, just starting at different points. Of course they need the same number of evenings: the length of the circle. These circles are called **cycles** of the permutation.

Why must the walk from `i` come back to `i`, and not get stuck in a loop that does not include `i`? Suppose the walk from `i` went `i → a → b → c → b`, a loop that misses `i`. Then room `b` would receive comics from both `a` and `c`. But every room receives exactly 1 comic. So the first repeated room on the walk can only be `i` itself. This is where the permutation rule is used.

The clue in the statement that points to the tool is "**every student receives exactly 1 comic**": the array is a permutation, the walk `i → p[i]` breaks it into cycles, and each cycle can be walked once if we **mark** the rooms we have finished. Marking visited positions inside the array itself is the technique from the chapter "In-place array tricks: the index as a hash, marks, three colours and majority vote".

Observations:

- **A comic follows `i → p[i]`, 1 arrow per evening.**
- **The students split into cycles,** and every student on a cycle of length `L` has the answer `L`.
- **Each student belongs to exactly 1 cycle.**
- **If we know a student's cycle, we know the answers of everyone on it.**

### Brute force

The plain way follows every comic on its own.

```
for i = 1 to n:
    holder = p[i], days = 1
    while holder != i:
        holder = p[holder]
        days = days + 1
    print days
```

This is clearly correct; it is the story itself. How slow is it? Student `i` walks `L` steps, where `L` is the length of his cycle. A cycle of length `L` has `L` students, so it costs `L · L` steps in total. The worst case is 1 big cycle with all `n` students: `n^2` steps. With `n = 10^5` that is **10^10 steps**, and each step is a jump to a random place in memory, which is slow. Even C++ needs far more than the 1 second limit. Our `brute.py` is this idea, used on small tests, and the C++ version times out on our 1-cycle tests.

### Optimal

The waste is clear from the hand run: we walked the circle `1 → 2 → 3 → 1` 3 times, once for each of its students. Walk it **once**, count its length, and write the answer for all of its students at the same time.

To know which students are already done, we need a mark. We do not even need a separate array: the answer array itself works. Start with `ans[i] = 0` for everyone. Since every real answer is at least 1, `ans[i] == 0` means "not done yet".

```
ans[1..n] = 0
for i = 1 to n:
    if ans[i] == 0:
        length = 0, j = i
        repeat: j = p[j], length = length + 1   until j == i
        j = i
        while ans[j] == 0: ans[j] = length, j = p[j]
```

The first inner loop measures the cycle. The second walks it again and writes the length into every room of the cycle. When it reaches `i` again, `ans[i]` is no longer 0, so it stops.

Let's walk Example 1, `p = 2 3 1 5 4`:

- `i = 1`: `ans[1] = 0`, so a new cycle. Walk: `j = 2` (length 1), `j = 3` (length 2), `j = 1` (length 3). Back at 1. Write 3 into rooms 1, 2, 3.
- `i = 2`: `ans[2] = 3`, done already. Skip.
- `i = 3`: `ans[3] = 3`. Skip.
- `i = 4`: a new cycle. Walk: `j = 5` (length 1), `j = 4` (length 2). Write 2 into rooms 4 and 5.
- `i = 5`: skip.

We print `3 3 3 2 2`. Each room was visited by the measuring walk once and by the writing walk once.

Example 3, `p = 4 6 2 1 5 3`, as a second check:

- `i = 1`: walk `4, 1`, length 2. Rooms 1 and 4 get 2.
- `i = 2`: walk `6, 3, 2`, length 3. Rooms 2, 6 and 3 get 3.
- `i = 3, 4`: done. `i = 5`: walk `5`, length 1. Room 5 gets 1. `i = 6`: done.

We print `2 3 3 2 1 3`. Note that the student with `p[5] = 5` gets 1: the measuring loop does 1 step (`j = p[5] = 5`) before it sees that it is home. That is why it is a "do the step, then check" loop, not "check, then step".

**Why is it correct?** Every student is on exactly 1 cycle. The first time the outer loop reaches an unmarked student of a cycle, it measures the whole cycle and writes its length into every student on it, which is the correct answer for each of them. After that, all those students are marked, so the cycle is never walked again. Every student is reached by the outer loop, so every student gets an answer.

Now the tempting wrong turns.

The first is an off-by-one in what we count. It is natural to count "how many other students the comic visits before it comes home": for `1 → 2 → 3 → 1` that is 2 (students 2 and 3). **But this gives the wrong answer!** The comic needs 3 evenings: the last hand-off, from room 3 back to room 1, is an evening too. And for `p[i] = i` this count is 0, while the comic is back after evening 1. The lesson: count **arrows**, not the rooms in between. A cycle of `L` rooms has `L` arrows.

The second is about the `t` test cases. To save work, someone keeps 1 global answer array of size 10^5 and never clears it. In the first test case of Example 1 rooms 1 to 5 get answers. In the second test case room 1 still holds the old 3, so it looks "done", and the program prints 3 instead of 1. The lesson: marks belong to one test case. Make a fresh array for each case, or clear the first `n` entries before you use them. This is an easy bug to miss, because each sample with `t = 1` passes.

> **Note:** With many test cases, list every array and counter your solution writes, and ask for each one: "Is it fresh for this case?" Global arrays are fine for speed, but only if you reset the part you use.

**C++: 1 walk to measure, 1 walk to write.**

```cpp
vector<int> ans(n + 1, 0);
for (int i = 1; i <= n; i++) {
    if (ans[i] == 0) {
        int length = 0, j = i;
        do { j = p[j]; length++; } while (j != i);
        j = i;
        while (ans[j] == 0) { ans[j] = length; j = p[j]; }
    }
}
```

The vector `ans` is made inside the test-case loop, so it is fresh for every case. Use 1-based rooms (`p` of size `n + 1`) so that `p[j]` is a room number directly.

**Java: the same.**

```java
int[] ans = new int[n + 1];
for (int i = 1; i <= n; i++) {
    if (ans[i] == 0) {
        int length = 0, j = i;
        do { j = p[j]; length++; } while (j != i);
        j = i;
        while (ans[j] == 0) { ans[j] = length; j = p[j]; }
    }
}
```

A new `int[]` in Java is all 0, which is exactly the "not done" mark. Collect the output in a `StringBuilder` and print it once at the end; up to 10^5 numbers through `System.out.println` one by one would be slow.

## Writing The Solution

If the cycle idea is clear, the code is short. Sanity checks first:

- Is the answer array (the mark) fresh for each test case?
- Does the measuring loop take a step before it checks `j == i`, so `p[i] = i` gives 1?
- Does the writing loop stop when it meets a marked room?
- Are rooms 1-based in the array, or do you convert `p[i] - 1` everywhere?
- Is the output 1 line per test case, `n` numbers separated by spaces?

[[code-tabs]]

All 5 programs build the answers cycle by cycle, with the answer array as the visited mark, then print each test case on its own line. C uses global arrays and clears the first `n` answers while it reads `p`; the other languages make fresh arrays for each case. Python, Java and JavaScript build the whole output first and print it once.

## Testing / Reflection

Let's run the code on Example 1 and watch each cycle being walked once.

[[visual:comic-dry-run]]

The walk from room 1 visits rooms 2, 3 and 1 and finds a cycle of length 3; the walk from room 4 visits rooms 5 and 4 and finds length 2. The second test case has 1 room with a cycle of length 1.

**Time complexity:** O(n) per test case, O(sum of n) overall. Each room is stepped on once by a measuring walk and once by a writing walk, and the outer loop looks at each room once. For 10^5 rooms that is about 3 · 10^5 steps, against 10^10 for the brute force on 1 big cycle.

**Space complexity:** O(n) for `p` and the answer array. The answer array is also the mark, so we need no extra array.

Interesting observations:

- **"Everyone receives exactly one" means a permutation,** and a permutation is a set of cycles.
- **All members of a cycle share the answer,** so the work is per cycle, not per member.
- **The answer array can be the visited mark**, because every real answer is at least 1. That is the in-place marking trick.
- **Fixed points (`p[i] = i`) are cycles of length 1**, and they are where off-by-one bugs show.

How we tested it:

- The brute force, following every comic, checked every small test.
- 1 big cycle of 10^5 students makes the follow-each version do 10^10 steps.
- All-fixed-point and all-swap cases catch the "count the others" bug (answers 0 and 1 instead of 1 and 2).
- Cases with many test cases, and a small identity case after a cycle, catch marks that are not cleared.
- Cycles in both directions and cycles spread out over the rooms check the walking code.

Common mistakes (the tool is from the S4 chapter "In-place array tricks: the index as a hash, marks, three colours and majority vote"):

- Following every student alone: O(n^2) on 1 big cycle.
- Counting the students in between instead of the evenings (1 too small).
- Not clearing marks between test cases.
- A "check, then step" loop that ends at once when `p[i] = i` and reports 0.
- Mixing 0-based and 1-based rooms: reading `p` into a 0-based array and then using `p[j]` as an index without subtracting 1, which jumps 1 room too far and can step past the end.

Related problems in this chapter: `equal-ends-donation-boxes` (2 pointers from both ends of an array), `three-tents-close` (a left end that follows a right end), and `calm-tomato-runs` (a fixed-length window over pairs of days).

Interview follow-ups:

- **After how many evenings is every comic home at the same time?** That is the least common multiple of all cycle lengths. It can be huge, so a contest would ask for it modulo a prime, using the prime factors of the lengths.
- **What is the fewest number of swaps that sorts the permutation?** Each cycle of length `L` needs `L - 1` swaps, so the answer is `n` minus the number of cycles.
- **What if `p` is not a permutation, so 2 students may give to the same room?** Then a walk can enter a loop that does not contain its start, and some comics never come home. The structure is a "functional graph": paths that lead into cycles. You then need to find the cycle part separately, for example with Floyd's 2-pointer cycle finding.
- **Can you do it with O(1) extra memory?** Yes, if you may change `p`: mark a finished room by making `p[j]` negative, and restore the signs at the end. That is the sign-marking trick from the same chapter.

**Revision card:** a permutation is a set of cycles; for each unmarked `i`, walk `j = p[j]` until back at `i`, count `L`, write `L` on the whole cycle; the answer array is the mark; fresh marks per test case; O(n).

**When everyone receives exactly one, follow the arrows: the array breaks into cycles, each cycle is walked once, and a mark that lives in the array itself keeps you from walking it twice.**
