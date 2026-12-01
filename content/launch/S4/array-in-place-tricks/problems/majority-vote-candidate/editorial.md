## Problem

**Given `n` ballots, each holding a membership number `v[i]` (up to 10^9), print the number that appears on more than half of the ballots (`2 · c > n`), or `-1` if no number does.**

```
Input:
7
41 17 41 41 8 41 17

Output:
41
```

Member 41 is on 4 of the 7 ballots. 4 is more than half of 7, because `2 · 4 = 8 > 7`. So 41 wins.

## Understand The Problem

Let's not jump to code. First, what does "more than half" mean in numbers, and how many winners can there be?

A candidate with `c` votes wins when **`2 · c > n`**. Writing it with `2 · c` avoids fractions: with `n = 7`, half is 3.5, and `c = 4` is the smallest winning count; with `n = 6`, half is 3, and `c = 3` is **not** enough, the smallest winning count is 4. "Exactly half" never wins.

**At most 1 candidate can win.** If 2 different candidates both had more than half, together they would have more than `n` ballots, which is impossible. So the answer is unique, and it is either 1 membership number or `-1`.

Details that decide the output:

- **The numbers are labels, not sizes.** A membership number can be 10^9. We never add them up or use them as indexes. That is why "index as hash" tricks do not fit here, and a vote-counting trick does.
- **1 ballot is a win.** With `n = 1`, the only candidate has 1 vote and `2 · 1 > 1`.
- **2 different ballots are a tie.** With `n = 2` and 2 different numbers, each has 1 vote, `2 · 1 = 2`, not more than 2. The answer is `-1`.

> **Note:** Turn "more than half" into an integer test before you code. `2 · c > n` is exact. `c > n / 2` with integer division is also exact, but `c >= n / 2` is a different rule, and so is `c > n / 2` with floating point when you round carelessly.

### Questions about the input

- How many ballots? **From 1 to 2 · 10^5.**
- How big is a membership number? **From 1 to 10^9.** It fits in an `int`, but it is far too big to use as an array index.
- Are the ballots in any order? **Yes,** any order. The winner's votes can be spread out, bunched at the start, or all at the end.

### Questions about the output

- Is there always an answer? **There is always an output:** the winner, or `-1`.
- Can 2 candidates win? **No,** as shown above.
- What about exactly half? **Not a win: print `-1`** (unless someone else has more than half, which is impossible when 1 candidate already holds half).

The shape of the solution:

```
read the ballots -> find the only possible winner -> count its real votes -> print it if 2*votes > n, else -1
```

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some cases by hand first.

**Example 1:** `41 17 41 41 8 41 17` → `41`.

**Why this example?** The winner has 4 of 7 votes, the smallest possible majority for 7, and its votes are mixed with others. It is the case every method must get right.

**Example 2:** `5 5 7 5 7 7` → `-1`.

**Why this example?** 2 candidates have exactly half each. A program that accepts "half or more" prints 5. A program that skips the check also prints a number, as we will see. The right answer is `-1`.

**Example 3:** `1000000000 3 1000000000 3 1000000000` → `1000000000`.

**Why this example?** The membership numbers are huge, so you cannot make an array of counts indexed by the number. And the winner's votes alternate with another candidate's.

Let's start from index 0 on Example 1 and count by hand: 41 appears at indexes 0, 2, 3 and 5, so 4 times. 17 appears at 1 and 6, 2 times. 8 appears once. Only 41 passes `2 · c > 7`.

That is the brute force in words: for each candidate, count its votes.

Observations:

- **There is at most 1 winner,** so we do not need all the counts. We only need to find 1 candidate and check it.
- **The winner's votes outnumber all other votes together.** If 41 has 4 votes, all the others together have only 3. This is the key fact.
- **Exactly half is a trap.** It is the case where "outnumber all the others" fails by a tie.

### Brute force

The most direct way counts every ballot's candidate over the whole list.

```
for i = 0 to n - 1:
    c = 0
    for j = 0 to n - 1:
        if v[j] == v[i]: c += 1
    if 2 * c > n: print v[i]; stop
print -1
```

It is clearly correct: if a winner exists, its first ballot is reached, its count is checked, and it is printed. If no winner exists, every count fails and `-1` is printed.

How slow is it? When there is no winner, every one of the `n` ballots counts over all `n` ballots: `n^2` comparisons. For `n = 2 · 10^5` that is **4 · 10^10 comparisons**. A computer does roughly 10^8 to 10^9 simple steps in a second, so this takes many seconds, against a limit of 1 to 2 seconds. Our tests have 2 · 10^5 ballots with no winner, and with the winner's votes all at the end, so this idea really times out.

A better idea is a **hash map**: 1 pass to count each number, then check the largest count. That is O(n) time and O(n) extra space, and it passes. It is also what `brute.py` does (with Python's `Counter`), because it is simple and clearly correct. Sorting the ballots and counting runs also works, in O(n log n). On Example 2 the map ends as `{5: 3, 7: 3}`. The leader has 3 votes, and `2 · 3 = 6` is not more than 6, so the answer is `-1`. Notice that the map version needs the same strict test: the "exactly half" mistake does not depend on the method you choose.

> **Note:** The extra-memory map version is accepted here; the tests cannot see your memory. The point of this chapter, and of the interview question, is the O(1)-space idea below. If an interviewer says "now without the map", that is the cue for the vote-cancelling trick.

### Optimal

Here is the trick, the **Boyer-Moore vote**. Imagine the ballots are people in a hall. Each person who supports a candidate pairs up with a person who supports a different candidate, and both leave the hall. Repeat until no 2 people with different choices are left. Who can still be in the hall?

If 41 has more than half of the votes, 41's supporters outnumber everyone else together. Every pair that leaves takes **at most 1** of 41's supporters. So even if every other person leaves paired with a 41 supporter, some 41 supporters remain. **A real majority always survives.**

We can do this pairing with 2 variables while reading left to right:

- `cand`, the candidate whose supporters are currently "standing";
- `count`, how many of them are standing and not yet paired.

For each ballot `x`:

- if `count == 0`, nobody is standing: `x` becomes the candidate, `count = 1`;
- else if `x == cand`, 1 more supporter stands: `count += 1`;
- else `x` pairs with 1 standing supporter and both leave: `count -= 1`.

Let's walk Example 1 from index 0:

- index 0, 41: count was 0, so `cand = 41`, `count = 1`.
- index 1, 17: differs, `count = 0`.
- index 2, 41: count is 0, so `cand = 41` again, `count = 1`.
- index 3, 41: same, `count = 2`.
- index 4, 8: differs, `count = 1`.
- index 5, 41: same, `count = 2`.
- index 6, 17: differs, `count = 1`.

The survivor is 41.

Example 3 shows the counter falling to 0 more than once. Ballots `1000000000 3 1000000000 3 1000000000`: index 0 makes `cand = 1000000000, count = 1`; index 1 (3) cancels it to 0; index 2 starts again with `cand = 1000000000, count = 1`; index 3 cancels to 0; index 4 starts again, `count = 1`. The survivor is 1000000000, and it has 3 of 5 real votes.

**Why is it safe to start fresh when `count` hits 0?** At that moment, the ballots read so far split completely into pairs of different votes. In such a prefix, no candidate can have more than half: each pair holds at most 1 of its votes. So if a candidate has more than half of all `n` ballots, it has at most half of the prefix, and therefore **more than half of the rest**. The rest is exactly what the algorithm reads next, starting fresh. The same argument repeats at every 0, so the winner of the whole list is the winner of the last fresh part, and that part ends with it as `cand`.

A small slip hides in the reset itself. If you write `cand = x` but forget `count = 1`, then `count` stays 0, every ballot replaces the candidate, and the survivor is just the last ballot. On Example 1 the last ballot is 17, the second pass counts 2 votes, and the program prints `-1` although 41 won. With a verify pass the bug turns into a missing winner; without it, into a random one.

Now the most important part, and the first wrong turn. A learner sees the survivor and prints it. On Example 1 it prints 41, correct. **But this gives the wrong answer!** The argument above says "if a majority exists, it survives". It does not say "the survivor is a majority". Walk Example 2, `5 5 7 5 7 7`: `cand = 5, count = 1`; 5: `count = 2`; 7: `count = 1`; 5: `count = 2`; 7: `count = 1`; 7: `count = 0`. The survivor variable still says 5 (with count 0), and 5 has only 3 of 6 votes. Or take `9 9 1 2 3`: the survivor is 3, which has 1 vote. The lesson: **the survivor is only a candidate. A second pass must count its real votes.**

So the full algorithm has 2 passes:

1. Boyer-Moore vote to get `cand`.
2. Count how many ballots equal `cand`. If `2 · votes > n`, print `cand`; else print `-1`.

**Why is it correct?** If a winner exists, pass 1 ends with `cand` equal to it (it survives the pairing), and pass 2 confirms `2 · votes > n`. If no winner exists, then whatever `cand` is, its real count fails the test, and we print `-1`. Both cases are covered, and the second pass costs just O(n).

The second wrong turn is the comparison. Writing `2 * votes >= n`, or `votes >= n / 2`, accepts exactly half. On Example 2 the survivor 5 has 3 of 6 votes, `2 · 3 >= 6` is true, and the program prints 5. The rule says "more than half", so the test must be strict.

**C++: 2 passes, O(1) extra space.**

```cpp
int cand = 0, count = 0;
for (int i = 0; i < n; i++) {
    int x = v[i];
    if (count == 0) { cand = x; count = 1; }
    else if (x == cand) count++;
    else count--;
}
int votes = 0;
for (int x : v)
    if (x == cand) votes++;
int ans = (2LL * votes > n) ? cand : -1;
cout << ans << "\n";
```

We store the ballots in a `vector` because pass 2 needs them again. That vector is the input itself; the algorithm adds only 3 integers. `2LL * votes` is safe for any size, though here `2 · 2 · 10^5` fits in an `int` anyway.

**Java: the same.**

```java
int cand = 0, count = 0;
for (int i = 0; i < n; i++) {
    int x = v[i];
    if (count == 0) { cand = x; count = 1; }
    else if (x == cand) count++;
    else count--;
}
int votes = 0;
for (int x : v)
    if (x == cand) votes++;
int ans = (2L * votes > n) ? cand : -1;
System.out.println(ans);
```

Membership numbers up to 10^9 fit in `int` (the limit is about 2.1 · 10^9), so `in.nextInt()` is fine.

## Writing The Solution

Sanity checks before you submit:

- When `count` is 0, do you set `cand = x` **and** `count = 1`?
- Is there a second pass that counts the real votes of `cand`?
- Is the final test strict, `2 · votes > n`?
- Do you print `-1`, not 0, when nobody wins?
- Do you keep the ballots (or re-read them) for pass 2?

[[code-tabs]]

All 5 programs run the vote pass, then a counting pass, and print the survivor only if it holds more than half. Java reads 2 · 10^5 numbers with the `In` reader. JavaScript keeps the tokens as strings and converts each one to a number while counting.

## Testing / Reflection

Let's run the code on Example 1 and watch the counter rise and fall.

[[visual:majority-vote-dry-run]]

The counter touches 0 once, after the first 17, and 41 is taken again at once. The survivor 41 then passes the check with 4 of 7 votes.

**Time complexity:** O(n). Pass 1 and pass 2 each read the `n` ballots once, so about 4 · 10^5 steps for `n = 2 · 10^5`, against 4 · 10^10 for the brute force.

**Space complexity:** O(1) extra, just `cand`, `count` and `votes`. The hash map version is O(n) extra.

Interesting observations:

- **Cancelling in pairs never destroys a majority.** Each pair removes at most 1 of its votes, and it has more votes than everyone else together.
- **The survivor is a candidate, not an answer.** "If a majority exists, it survives" is a one-way promise.
- **`count` can hit 0 many times.** Each time, the next ballot starts fresh, and that is fine: the part before was fully cancelled.
- **Exactly half is the boundary.** With `n` even, a candidate with `n / 2` votes can survive pass 1 and still lose pass 2.
- **The same idea extends to `n / 3`.** At most 2 values can have more than `n / 3` votes, so keep 2 candidates and 2 counters; see `majority-third-votes`.

How we tested it:

- The brute force (a `Counter`) checked every small test.
- Tests where the survivor of pass 1 has no majority, like `9 9 1 2 3`, and long tests where a near-winner's votes come last, catch the missing verify pass.
- Tests where 1 candidate has exactly `n / 2` votes catch `>=`.
- Tests with 2 · 10^5 ballots, no winner, or the winner's votes all at the end, make the O(n^2) counting run about 2 · 10^10 to 4 · 10^10 comparisons.
- Tests with membership numbers near 10^9 make sure nothing uses them as indexes.

Common mistakes:

- No second pass.
- `2 * votes >= n` or `votes >= n / 2`.
- Setting `cand = x` at `count == 0` but forgetting `count = 1`.
- Printing 0 instead of `-1`.
- Using the membership number as an index into a count array of size 10^9.

Related problems in this chapter: `majority-third-votes` (all values with more than `n / 3` votes, 2 candidates and 2 counters), `three-colour-flags` (another one-pass walk with a tiny state), and `mark-visited-rooms` (a different in-place trick, marking with the sign).

Interview follow-ups:

- **What if the input is a stream you can read only once?** Pass 1 works on a stream with O(1) memory. Pass 2 needs a second read; if that is impossible, you can only say "if there is a majority, it is `cand`".
- **What if a majority is guaranteed?** Then the verify pass can be skipped, and pass 1 alone is the answer. Always ask the interviewer whether it is guaranteed.
- **What about more than `n / k` votes?** At most `k - 1` values qualify. Keep `k - 1` candidates and counters (the Misra-Gries summary), then verify each.
- **Can you do it by sorting?** Yes: after sorting, a majority must sit at index `n / 2`. Check that value's count. That is O(n log n) and changes the array.
- **What if each ballot carries a weight (a flat with 2 owners casts 2 votes)?** Add the weight instead of 1 and subtract the weight instead of 1, carrying the leftover when a heavier ballot meets a lighter one. The pairing argument still holds, with "more than half of the total weight".
- **Can the ballots be split across machines?** Run pass 1 on each part, then combine the (candidate, count) pairs the same way, and verify at the end.

**Revision card:** pass 1: `count == 0` → `cand = x, count = 1`; `x == cand` → `count++`; else `count--`. Pass 2: count `cand`; print it if `2 · votes > n`, else `-1`. O(n) time, O(1) space.

**Pairing off different votes can never wipe out a true majority, but it can leave a fake survivor: always find the candidate in 1 pass and prove it in the next.**
