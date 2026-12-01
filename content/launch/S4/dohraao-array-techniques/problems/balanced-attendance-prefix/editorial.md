## Problem

**Given a register of `n` days, each `P` (came), `A` (did not come) or `L` (no class), count the days `d` from 1 to `n` such that days 1 to `d` have as many `P` as `A`. The `L` days are ignored.**

```
Input:
7
PALAPPA

Output:
4
```

After each day, look at "P so far" and "A so far". After day 2 (`PA`) it is 1 and 1. After day 3 (`PAL`) it is still 1 and 1, because `L` does not count. After day 5 (`PALAP`) it is 2 and 2, and after day 7 it is 3 and 3. That is 4 days, so we print 4.

This is a checkpoint problem. The statement does not name a technique. You have to see which tool from this module fits.

## Understand The Problem

Let's not jump to code. Let's first read every word of the rule, because a 1-letter difference changes the answer.

The question is about **prefixes**: days 1 to `d`, always starting from day 1. We do not look at any other block of days, like days 3 to 6. For each `d` from 1 to `n` we ask 1 yes/no question, "are the counts equal?", and we count the yes answers.

The details that decide the output:

- **`L` is neither `P` nor `A`.** It does not change either count. It is not an absence.
- **A prefix of only `L` days is even.** It has 0 `P` and 0 `A`, and 0 equals 0. So `LL` gives 2 even days.
- **`d` starts at 1.** The empty start, before day 1, is not a day and is never counted.
- **`d` ends at `n`.** The whole register is 1 of the prefixes we must check.
- **We print a count,** not the days themselves. It can be 0.

The shape of the solution, before we know it:

```
read n and s -> for every d in 1..n: is (P in s[1..d]) == (A in s[1..d])? -> count the yes answers -> print
```

> **Note:** In a timed round, underline the words that describe **which part of the array** the question is about. "Days 1 to `d`" means prefixes. "Any `k` days in a row" means windows. "Any 2 days" means pairs. The part decides the tool.

### Questions about the input

- How many days? **From 1 to 8 · 10^5.**
- Which letters? **Only `P`, `A` and `L`, in capitals.** No spaces inside the string.
- Can the register have no `P` and no `A` at all? **Yes.** All `L` is allowed, and then every day is even.
- Is the input 1 string or `n` separate letters? **1 string** on the second line. Read it as a word, not letter by letter with spaces.

### Questions about the output

- What is the smallest answer? **0,** when the counts are never equal (for example `PPPP`).
- What is the largest? **`n`,** when every day is `L`.
- Does the answer fit in an `int`? **Yes,** it is at most 8 · 10^5.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `PALAPPA` → 4.

**Why this example?** It has all 3 letters, the counts become equal 4 times, the `L` keeps an even register even, and the last day itself is even. A program that never checks day `n` loses 1 here.

**Example 2:** `LLPA` → 3.

**Why this example?** The first 2 days are `L`. Many people forget that "0 `P` and 0 `A`" is equal. And if you treat `L` as an absence, day 1 already has 1 `A` and 0 `P`, so you miss days 1 and 2.

**Example 3:** `PPPAA` → 0.

**Why this example?** No day works. The answer 0 is a real answer, and it catches a program that counts the empty start: that program prints 1 here.

Let's start from index 0 on Example 1 and count `P` and `A` for every prefix, from scratch each time:

- `d = 1`, `P`: 1 `P`, 0 `A`. Not equal.
- `d = 2`, `PA`: 1 and 1. Equal. Count 1.
- `d = 3`, `PAL`: 1 and 1. Equal. Count 2.
- `d = 4`, `PALA`: 1 and 2. Not equal.
- `d = 5`, `PALAP`: 2 and 2. Equal. Count 3.
- `d = 6`, `PALAPP`: 3 and 2. Not equal.
- `d = 7`, `PALAPPA`: 3 and 3. Equal. Count 4.

The answer is 4. That is the brute force in words: for every `d`, count again.

Now the recognition step. Which words point to which tool?

- **"days 1 to `d`", for every `d`**: a question about every **prefix**. The tool for prefixes is a **prefix sum**, a running total you carry from left to right.
- **"as many `P` as `A`"**: 2 counts compared for equality. Equal counts mean their **difference is 0**. So we do not need 2 numbers, only 1: `P - A`.
- **"`L` is ignored"**: it adds 0 to the difference.

Put together: give each day a value, `+1` for `P`, `-1` for `A`, `0` for `L`. Then `P - A` over days 1 to `d` is just the **prefix sum of these values**. The register is even up to day `d` exactly when that prefix sum is 0.

Observations:

- **Neighbouring prefixes differ by 1 day.** Days 1 to `d` are days 1 to `d - 1` plus day `d`. Recounting from day 1 repeats all the old work.
- **We only need the difference, not both counts.** `P = A` is the same as `P - A = 0`.
- **Only even lengths can matter if there is no `L`.** With `L` days, odd lengths can work too (`PAL` is even after 3 days). So do not skip odd `d`.

### Brute force

The plain way counts each prefix from scratch.

```
count = 0
for d = 1 to n:
    p = 0, a = 0
    for j = 1 to d:
        if s[j] == 'P': p = p + 1
        if s[j] == 'A': a = a + 1
    if p == a: count = count + 1
print count
```

It is clearly correct: it checks every `d` from 1 to `n` exactly as the statement says.

How slow is it? For `d` it looks at `d` letters, so the total is `1 + 2 + ... + n = n (n + 1) / 2`. For `n = 8 · 10^5` that is about **3.2 · 10^11 letter checks**. Even at 10^9 simple steps per second that is 5 minutes, and the limit is 1 second. Our tests have `n = 8 · 10^5`, so this really times out. On small tests it is a fine checker; it is our `brute.py`.

> **Note:** "For every prefix, recompute from scratch" is the classic O(n^2) shape. When you see a loop over `d` with an inner loop over `1..d`, ask: "what do I already know from `d - 1`?" Usually the answer is "almost everything".

### Optimal

Carry the difference from day to day. Call it `bal`, the **balance**:

```
bal = 0                     // before day 1: 0 P, 0 A
for each day d = 1..n:
    if s[d] == 'P': bal = bal + 1
    if s[d] == 'A': bal = bal - 1
    // L: no change
    if bal == 0: count = count + 1
```

After the update for day `d`, `bal` is exactly (`P` in days 1 to `d`) minus (`A` in days 1 to `d`). That is the prefix sum of the `+1 / -1 / 0` values. One pass, constant work per day.

Let's walk Example 1 from index 0. The balance starts at 0.

- Day 1, `P`: `bal = 0 + 1 = 1`. Not 0.
- Day 2, `A`: `bal = 1 - 1 = 0`. Zero, count 1.
- Day 3, `L`: `bal` stays 0. Zero, count 2.
- Day 4, `A`: `bal = 0 - 1 = -1`. Not 0.
- Day 5, `P`: `bal = -1 + 1 = 0`. Zero, count 3.
- Day 6, `P`: `bal = 0 + 1 = 1`. Not 0.
- Day 7, `A`: `bal = 1 - 1 = 0`. Zero, count 4.

We print 4, the same as the brute force. The balances `1 0 0 -1 0 1 0` are the prefix sums of the values `+1 -1 0 -1 +1 +1 -1`.

Example 2, `LLPA`: the balances are `0 0 1 0`. The first 2 zeros come from `L` days, which add nothing. Count 3.

Example 3, `PPPAA`: the balances are `1 2 3 2 1`. No zero. Count 0.

A picture helps here. Think of the balance as a person walking on a number line: 1 step right for `P`, 1 step left for `A`, standing still for `L`. The walk starts at 0 before day 1. The question "how many even days?" becomes "after how many days is the walker standing on 0?". Standing still on 0 also counts, which is exactly why `L` days after an even day are even too. For Example 1 the walk is `0 → 1 → 0 → 0 → -1 → 0 → 1 → 0`, and if we ignore the starting point, it stands on 0 four times.

The same picture explains the edge case `PLAPL` from our tests. The walk is `1 1 0 1 1`: day 2 is an `L` while the walker stands on 1, so day 2 is **not** even, even though the register so far, `PL`, has 2 letters. Only day 3 is even, and the answer is 1. If you had counted `L` as an absence, the walk would be `1 0 -1 0 -1`, with 2 zeros, and you would print 2.

It also shows what the prefix-sum array would look like if we stored it. With `pre[0] = 0` and `pre[d] = pre[d - 1] + value(s[d])`, the array for Example 1 is `0 1 0 0 -1 0 1 0`. The answer is the number of zeros in `pre[1..n]`, leaving out `pre[0]`. We never need the whole array, because each question uses only `pre[d]`, so 1 variable is enough. That is the usual step from "prefix array" to "running value": if every question looks only at the current prefix, drop the array.

**Why is it correct?** By the loop, after day `d` the balance equals the number of `P` minus the number of `A` in days 1 to `d`, because each `P` added 1, each `A` subtracted 1, and nothing else changed it. The register is even up to day `d` if and only if those 2 counts are equal, that is, if and only if the balance is 0. The loop checks every `d` from 1 to `n` once, right after its update. So it counts exactly the even days.

Now the tempting wrong turns.

The first is to treat every letter that is not `P` as an absence: `bal += (ch == 'P') ? 1 : -1`. It is a natural shortcut when you have seen many "present / absent" problems. It passes `PAPA`. **But this gives the wrong answer!** On Example 2, `LLPA`, it computes `-1 -2 -1 -2`, never 0, and prints 0 instead of 3. On `PL` it calls day 2 even, though there is 1 `P` and 0 `A`. The lesson: when the input has a third kind of item, write down what it adds. Here `L` adds 0.

The second wrong turn is **where the check sits**. If you check `bal == 0` **before** reading day `d`, you are really checking day `d - 1`. Then the loop tests the empty start (day 0), which is always 0 and gets counted, and it never tests day `n`. On Example 1 these 2 errors cancel out (day 0 is wrongly counted, day 7 is wrongly missed), so the output looks right. On Example 3 the program prints 1 instead of 0. Mistakes that cancel on 1 example are the most dangerous ones, which is why we test several.

The third is a loop that stops at `n - 1`, for example `for (i = 0; i < n - 1; i++)`. It never checks the whole register. On Example 1 it prints 3, because day 7 is even.

> **Note:** For a prefix question, the order inside the loop is **update, then check**. Update first so the balance covers day `d`; check second so you answer for day `d`. Test it with `n = 1`: for `L` the answer must be 1, for `P` it must be 0.

**C++: one pass with an `int` balance.**

```cpp
int bal = 0, count = 0;
for (int i = 0; i < n; i++) {
    if (s[i] == 'P') bal++;
    else if (s[i] == 'A') bal--;
    if (bal == 0) count++;
}
cout << count << "\n";
```

The string is 0-based, so index `i` is day `i + 1`. The balance is between `-n` and `n`, which fits an `int`.

**Java: the same with `charAt`.**

```java
int bal = 0, count = 0;
for (int i = 0; i < n; i++) {
    char ch = s.charAt(i);
    if (ch == 'P') bal++;
    else if (ch == 'A') bal--;
    if (bal == 0) count++;
}
System.out.println(count);
```

Read the string with a `BufferedReader`, not with `Scanner`: the line can be 8 · 10^5 characters long.

## Writing The Solution

The code is short, so the checks are about the small decisions:

- Does `L` leave the balance unchanged?
- Is the balance updated **before** it is checked?
- Does the loop cover all `n` days, including the last?
- Is the empty start left out of the count?
- Is the register read as 1 string, with a fast reader?

[[code-tabs]]

All 5 programs read `n` and the register, carry 1 balance, and count the days after which it is 0. C reads the string into a fixed buffer of 8 · 10^5 + 5 characters. The balance and the count fit in a 32-bit integer.

## Testing / Reflection

Let's run the code on Example 1 and watch the balance move.

[[visual:register-dry-run]]

The balance goes `1 0 0 -1 0 1 0`. It touches 0 on days 2, 3, 5 and 7, and the count ends at 4.

**Time complexity:** O(n). Each day is 1 comparison and at most 1 addition. For `n = 8 · 10^5` that is under 2 · 10^6 steps, against 3.2 · 10^11 for the brute force.

**Space complexity:** O(n) for the string itself, O(1) extra: just the balance and the count.

Interesting observations:

- **"Equal counts" is "difference 0".** Turning 2 counts into 1 difference is a trick you will use again, for example to find the longest balanced block later in the course.
- **The balance is a prefix sum in disguise.** Give each item a value (`+1`, `-1`, `0`) and the running total answers every prefix question.
- **A neutral item still matters.** `L` changes no count, but it adds a new prefix that can be even.
- **Order inside the loop is part of the logic.** Update, then check.
- **Cancelling bugs hide.** Counting day 0 and missing day `n` cancel on some inputs, so tests must include registers that end uneven.

How we tested it:

- The brute force, recounting every prefix, checked every small test.
- Registers with `L` at the start, in the middle and at the end catch "L is an absence".
- Registers that end uneven, and the answer-0 cases, catch counting the empty start.
- Registers that end even catch a loop that skips day `n`.
- All `L` (answer `n`) and all `P` (answer 0) cover both ends of the output.
- `n = 8 · 10^5` makes the recounting solution do about 3.2 · 10^11 checks.

Common mistakes:

- Treating `L` as `A`.
- Checking the balance before updating it.
- Stopping the loop before the last day.
- Counting only even lengths, which misses `PAL`.
- Reading the register with `Scanner` letter by letter, which is slow.

Related problems in this chapter: `cheapest-k-day-pass` (fixed-length windows instead of prefixes), `longest-mountain-stretch` (a single pass that tracks a run), and `farthest-cheaper-earlier-day` (prefix minimums, another running value carried from the left).

Interview follow-ups:

- **What if they ask for the longest block of days, anywhere, with as many `P` as `A`?** 2 prefixes with the same balance enclose an even block. Remember the first day each balance appeared; that needs a map or an array shifted by `n`, which comes in a later module.
- **What if they ask how many blocks (not just prefixes) are even?** Count, for each balance value, how many prefixes have it; every pair of equal balances is 1 block.
- **What if `P` counts 2 and `A` counts 1?** Use values `+1` and `-2`, or compare `P` with `2 · A`; the running-sum idea is the same.
- **What if days arrive one at a time and you must answer after each day?** The same loop works online: keep `bal` and `count`, and update both per day.
- **What if you need the days themselves?** Store `i + 1` when `bal == 0`. The list can have up to `n` entries.

**Revision card:** values `P = +1`, `A = -1`, `L = 0`; `bal` = running sum; for `d = 1..n` update then check `bal == 0`; O(n) time, O(1) extra; traps: `L` as `A`, counting day 0, missing day `n`.

**When a question is about "every prefix", carry 1 running value from the left, and turn "equal counts" into "difference is 0".**
