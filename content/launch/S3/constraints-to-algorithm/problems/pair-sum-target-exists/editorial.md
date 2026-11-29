## Problem

**You are given `n` whole numbers, each between 0 and 10^6, and a target `T`. Print YES if two different positions i < j have a_i + a_j = T, else print NO.**

```
Input:
5 10
3 8 5 2 7

Output:
YES
```

8 + 2 = 10, and 8 and 2 sit at different positions, so the answer is YES. 3 + 7 = 10 also works. One pair is enough.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, the first question here is "how large is n?" The second is "how large are the values?" The first rules out some ideas. The second, as we will see, opens up a new one.

Break the statement into parts:

- **Two different positions.** i < j. One voucher cannot be used twice. If T = 10 and 5 appears only once, 5 + 5 does not count.
- **Values between 0 and 10^6.** Small, never negative, and they are whole numbers.
- **Target `T` between 0 and 2 · 10^6.** The largest possible sum of two values is 10^6 + 10^6 = 2 · 10^6, so every T in the range could be reached.
- **Only YES or NO.** We do not need the pair itself, or the number of pairs.

The shape of the solution, before we know it:

```
has_pair(a, T) -> true if some i < j has a[i] + a[j] == T
```

### Questions about the input

- How large is `n`? **Up to 2 · 10^5.**
- Can a value be 0? **Yes.** Then T = 0 needs two zeros.
- Can values repeat? **Yes.** Repeats matter when T is twice a value.
- Can `T` be smaller than some value? **Yes.** Then that value can never be in a pair, because the other number would have to be negative.

### Questions about the output

- One word: **YES** or **NO**.
- Does the sum fit in a 32-bit `int`? **Yes.** At most 2 · 10^6. No overflow worry in this problem.

Now let's turn the constraints into a speed limit, the way the lesson did.

| Idea | Steps at n = 2 · 10^5 | Time at 10^8 per second |
|---|---|---|
| every pair, O(n²) | about 2 · 10^10 | about 200 seconds |
| sort, O(n log n) | about 3.6 · 10^6 | about 36 ms |
| one pass, O(n) | 2 · 10^5 | about 2 ms |

The lesson's table says it plainly: n up to 10^5 to 10^6 means O(n log n) or better. A limit of 2 · 10^5 is the setter's way of saying "no pair loop".

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `T = 10`, `a = 3 8 5 2 7` → YES (8 + 2, or 3 + 7).

**Why this example?** It is the sample, and it has two answers. We will trace it step by step later, so it is good to know what to expect.

**Example 2:** `T = 10`, `a = 5 1 3 8` → NO.

**Why this example?** 5 is exactly half of 10. 5 + 5 = 10, but there is only one 5. The other sums are 6, 8, 13, 4, 9 and 11. A solution that lets a number pair with itself says YES here and is wrong.

**Example 3:** `T = 10`, `a = 5 1 5` → YES.

**Why this example?** Now 5 appears twice, at positions 1 and 3. Two different positions, so 5 + 5 counts. Examples 2 and 3 together show that the count of each value matters, not only whether it is there.

**Example 4:** `T = 4`, `a = 9 1 3` → YES (1 + 3).

**Why this example?** 9 is larger than T. Its partner would have to be 4 − 9 = −5, which can never be in the list. A solution that looks up position −5 in an array crashes here.

**Example 5:** `T = 2000000`, `a = 1000000 1000000` → YES.

**Why this example?** It is the largest sum, and the partner of 10^6 is 10^6 itself. An array of size 10^6 has positions 0 to 999999 only, so looking up 10^6 would be one past the end. The array must have 10^6 + 1 cells.

Observations:

- For a number x, its partner must be exactly **T − x**. There is no choice: the partner is fixed.
- So the question for each x is not "which pairs?" but "**have I met T − x before?**"
- T − x can be negative (when x > T) or larger than 10^6 (when T is large and x is small). Such a partner can never exist.
- The values are small: at most 10^6 + 1 different ones. That is small enough to give each value its own cell in an array.

### Brute force

Try every pair:

```
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        if a[i] + a[j] == T:
            return YES
return NO
```

This is correct. It checks each pair once, and j > i makes sure no position is used twice.

Now count its steps. The inner loop runs n − 1 times, then n − 2 times, and so on. In all that is n(n − 1) / 2 pairs. For n = 2 · 10^5 that is about 2 · 10^10. At 10^8 steps per second, that is about 200 seconds. The time limit is 1 second.

> **Note:** "It stops early when it finds a pair" does not save it. The setter only needs one test where the answer is NO, or where the only pair is at the very end. Then every pair is checked. Always count the worst case.

The brute force is still useful. On small inputs it is the referee: we compare the fast solution with it to catch mistakes.

### Optimal

The values are at most 10^6. So we can keep an array `seen` of 10^6 + 1 cells, one cell per possible value. `seen[v]` says "the value v has already appeared to the left".

Walk the list once, from left to right. For each number x:

1. Work out its partner: need = T − x.
2. If need is between 0 and 10^6 and `seen[need]` is true, the partner is somewhere to the left. Answer YES.
3. Otherwise, mark `seen[x]` = true, and move on.

If the walk ends with no YES, answer NO.

```
seen = array of 10^6 + 1 false values
for each x in a, from left to right:
    need = T - x
    if 0 <= need <= 10^6 and seen[need]:
        return YES
    seen[x] = true
return NO
```

Let's walk through Example 1, `T = 10`, `a = 3 8 5 2 7`.

- x = 3: need = 7. Nothing is seen yet. Mark 3.
- x = 8: need = 2. Not seen. Mark 8.
- x = 5: need = 5. Not seen yet: we have not marked 5 itself. Mark 5.
- x = 2: need = 8. 8 was marked at position 2. Answer YES.

And Example 2, `T = 10`, `a = 5 1 3 8`:

- x = 5: need = 5. Not seen. Mark 5.
- x = 1: need = 9. Not seen. Mark 1.
- x = 3: need = 7. Not seen. Mark 3.
- x = 8: need = 2. Not seen. Mark 8.
- The walk ends: NO.

At x = 5 we asked for 5 **before** we marked 5. That order is the whole trick.

And Example 4, `T = 4`, `a = 9 1 3`, where the range check matters:

- x = 9: need = 4 − 9 = −5. That is below 0, so no value can be the partner. We skip the lookup and mark 9.
- x = 1: need = 3. Not seen. Mark 1.
- x = 3: need = 1. 1 was marked. Answer YES.

The cell `seen[9]` was marked but never helped. That is fine: marking costs 1 step, and a later number might have needed it.

**Why is it correct?** Let's check both directions.

- If the answer is YES, the walk finds it. Take any good pair i < j. When the walk reaches position j, it computes need = T − a_j = a_i. Position i is to the left of j, so a_i was marked already. The check succeeds, at j or even earlier.
- If the walk says YES, there really is a pair. It said YES at some position j because `seen[need]` was true. That cell was set at some earlier position i < j with a_i = need. So a_i + a_j = need + a_j = T, with i < j.

Both directions hold, so the walk prints YES exactly when a pair exists.

Now the tempting wrong turn. It looks simpler to mark every value first and then ask, for each x, "is T − x anywhere in the list?" **But this gives the wrong answer!** Take Example 2 again. After marking, `seen[5]` is true. For x = 5 we ask for T − 5 = 5, and we find it. But the only 5 is x itself. The program pairs position 1 with position 1 and prints YES. The correct answer is NO.

You could fix it by counting how many times each value appears, and asking for 2 copies when need = x. That works, but the left-to-right walk needs no special case: when we look at x, the array only holds the numbers before x, so x can never meet itself.

> **Note:** The range check `0 <= need <= 10^6` is not optional. In Java, `seen[-5]` throws `ArrayIndexOutOfBoundsException` and the program crashes. In C++, `seen[-5]` reads memory that is not part of the array. It might print a wrong answer, it might crash, or it might work on your machine and fail on the judge.

### A middle road: sort first

There is a second good idea that does not need small values. Sort the list. Put one finger at the smallest number and one at the largest. If their sum is less than T, move the left finger right, to get a bigger sum. If it is more than T, move the right finger left. If it is equal, answer YES. When the fingers meet, answer NO.

Let's try it on Example 1, `T = 10`. Sorted, the list is 2 3 5 7 8.

- Fingers on 2 and 8: 2 + 8 = 10. Answer YES.

That was quick, so try Example 2, `T = 10`, sorted 1 3 5 8.

- 1 + 8 = 9, less than 10. Move the left finger: 3.
- 3 + 8 = 11, more than 10. Move the right finger: 5.
- 3 + 5 = 8, less than 10. Move the left finger: it reaches 5, the same position as the right finger. Stop: NO.

Why is it safe to move a finger? When the sum is too small, the left number cannot be in any pair with the numbers still in the window: the right finger is already on the largest of them, and even that sum is too small. So the left number can be dropped. The same reasoning drops the right number when the sum is too large. Each step drops one number, so there are at most n − 1 steps. And because the two fingers are never on the same position, no number pairs with itself.

This is O(n log n) for the sort and O(n) for the fingers. At n = 2 · 10^5 it is a few million steps, well inside the limit. It also works when values reach 10^9 and an array of size 10^9 would never fit in memory. A third way also uses the sorted list: for each position i, binary search for T − a_i among the positions after i. That is n searches of about 18 steps each, again O(n log n), and searching only to the right keeps i and j different.

We use the `seen` array here because the values are small, it is shorter to write, and it is O(n + 10^6) without a sort.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Does `seen` have **10^6 + 1** cells, so that `seen[1000000]` is a real cell?
- Do we check the range of `need` **before** reading `seen[need]`?
- Do we check `seen[need]` **before** marking `seen[x]`?
- Is the input read fast? 2 · 10^5 numbers: in C++ use `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`; in Java use `BufferedReader` with `StreamTokenizer`, not `Scanner`.

[[code-tabs]]

A few notes on the languages:

- **C++:** `vector<char>` takes 1 byte per cell, so 10^6 + 1 cells is about 1 MB. `vector<bool>` also works and uses even less, but it is a little slower to read.
- **Java:** `boolean[]` takes 1 byte per cell, also about 1 MB. `StreamTokenizer` reads numbers as `double`, which is exact for every value here (all are at most 2 · 10^6).
- **Python:** a `bytearray` of 10^6 + 1 zeros is fast to create and small. A list of `False` values works too, but it uses about 8 MB.
- **JavaScript:** `Uint8Array` is the same idea: 1 byte per cell, filled with zeros.

> **Note:** The cost of making the `seen` array is 10^6 + 1 steps, even when n = 2. That is why the time is O(n + V), where V = 10^6 is the largest value. Here it is fine. If the input had 10^4 tests, each making a fresh array of size 10^6, that alone would be 10^10 steps.

## Testing / Reflection

Let's run the code on the sample, `T = 10` and `a = 3 8 5 2 7`, and watch `need` at every step.

[[visual:pair-dry-run]]

The walk asks for 7, 2, 5 and 8. The first three are not there yet. 8 was marked when we passed position 2, so the walk stops at x = 2 with YES. It never even looks at the last number, 7.

**Time complexity:** O(n + V), where V = 10^6: about 1.2 · 10^6 steps in the worst case. The pair loop was O(n²), about 2 · 10^10 steps.

**Space complexity:** O(V) for the `seen` array, about 1 MB, plus O(n) for the input.

Interesting observations:

- **The partner is fixed.** Once you know x and T, the only partner is T − x. A problem that looks like "check every pair" became "check one value per number".
- **Small values are a gift.** "0 ≤ a_i ≤ 10^6" lets the value itself be an array index. When the values are up to 10^9, use sorting, or a hash set, which comes later in the course.
- **Order of two lines decides correctness.** Check, then mark. Swap them and every x equal to T / 2 meets itself.
- **Memory follows the same budget idea as time.** 10^6 + 1 bytes is about 1 MB, far under 256 MB. An array of 10^9 cells would be 1 GB and would not fit.

How we tested it:

- The brute force checked many small random lists against the fast solution.
- Lists where T / 2 appears once (answer NO) and twice (answer YES).
- T smaller than some values, so T − x is negative, and T near 2 · 10^6, so T − x is above 10^6.
- The largest values, 10^6 + 10^6 = 2 · 10^6, which need the last cell of the array.
- Large lists with answer NO, or with the only pair at the very end, so that the pair loop has to check everything.

Common mistakes:

- Checking every pair (too slow).
- Marking before checking, or marking all values first, so a number pairs with itself.
- Reading `seen[T - x]` without the range check.
- Making the array of size 10^6 instead of 10^6 + 1.
- Using `Scanner` in Java for 2 · 10^5 numbers.

Related problems in this chapter: `closest-two-scores` (another "every pair" problem where sorting brings it down to O(n log n)) and `triple-sum-small` (where n is small enough that a triple loop is allowed).

Interview follow-ups:

- **What if you must print the two positions?** Store the position in the array instead of true: `pos[v]` = the latest position of value v. When `pos[need]` is set, print it with the current position.
- **What if you must count the pairs?** Keep a count per value instead of true or false. For each x, add `cnt[T - x]` to the answer, then add 1 to `cnt[x]`. For `T = 10` and `a = 5 5 5`, the first 5 adds 0, the second adds 1 and the third adds 2: 3 pairs, which is right, since 3 fives give 3 · 2 / 2 = 3 pairs. Use a 64-bit answer: with 2 · 10^5 equal values and T twice that value, there are about 2 · 10^10 pairs, which passes an `int`.
- **What if values could be up to 10^9?** The array would need 10^9 cells, about 1 GB. Sort and use two fingers, or use a hash set.
- **What if values could be negative, say from −10^6 to 10^6?** Shift them: store value v at cell v + 10^6. The array then needs 2 · 10^6 + 1 cells.

**Revision card:** partner of x is T − x; walk left to right with `seen[0..10^6]`; check the range, then check `seen[need]`, then mark `seen[x]`; O(n + V) time; the pair loop is 2 · 10^10 steps and TLEs.

**When the values are small, let each value be its own address, and a search over pairs becomes one look per number.**
