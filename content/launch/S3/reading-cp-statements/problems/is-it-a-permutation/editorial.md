## Problem

**There are `t` test cases. In each one you get `n` numbers. Print `YES` if they are a permutation of 1, 2, ..., `n` (every number from 1 to `n` exactly once), and `NO` otherwise. The sum of `n` over all test cases is at most 2·10^5.**

```
Input:
4
3
2 3 1
4
1 2 2 4
3
2 2 2
1
1

Output:
YES
NO
NO
YES
```

The first list has 1, 2 and 3 once each. The second has 2 twice and no 3. The third has the right sum, 6, but it is not a permutation. The fourth, a single 1, is the smallest permutation there is.

## Understand The Problem

**Reading the statement.** This problem is easy to solve and easy to get wrong. The idea takes 1 line. The traps are all in the words and the limits, so this chapter reads them slowly, the way you should read every contest statement.

A typical contest statement has 5 parts: a story, the input format, the output format, the limits, and the examples. The story is there to make the task feel real: an eye camp in Indore, a volunteer, token slips. Read it once, then throw the story away and keep only the task. Here the task is 1 sentence: is this list a permutation of 1 to `n`?

Now the words that decide the solution:

- **"Permutation of 1, 2, ..., `n`".** The statement defines it: every integer from 1 to `n` appears **exactly once**. That is 2 conditions at the same time. No value is missing, and no value repeats. A value outside 1..`n` breaks it too.
- **"`t` test cases".** The input is not 1 list. It is `t` lists, 1 after another, and you answer each 1 on its own line.
- **"The sum of `n` over all test cases does not exceed 2·10^5".** This line is the most important line in the statement. It says that 1 test can be big, or many tests can be small, but the total number of values you read is at most 2·10^5.
- **"In any case".** `yes`, `Yes` and `YES` are all accepted. You do not have to worry about capital letters, but you must print exactly 1 word per test.

Then the limits, 1 by 1:

- `t` is up to 10^4. So anything you do once per test, no matter how small the test, happens up to 10^4 times.
- `n` is up to 2·10^5, and so is the sum of `n`. The program reads at most 2·10^5 values in total.
- `a_i` is up to 10^7. This is much bigger than `n`. A value can be far outside 1..`n`.

Here is the misreading behind each wrong solution we will meet:

- Reading "permutation" as "the numbers add up to 1 + 2 + ... + `n`". The sum is a property of a permutation, but other lists share it.
- Reading "`t` test cases" as "run the 1-test program `t` times, with the same memory, and hope". Marks left by the last test stay in the array.
- Reading "`a_i ≤ 10^7`" as "I need an array of size 10^7", and then clearing all of it for every test.

> **Note:** Read the constraints line by line, and for each line ask: "what does this number allow, and what does it forbid?" "Sum of `n` ≤ 2·10^5" allows 10^4 tests. "`t ≤ 10^4`" forbids doing big work per test.

The shape of the solution, before we know it:

```
read t -> for each test: read n and the list -> decide YES or NO -> print 1 line
```

## Coming Up With The Solution

We work small examples by hand first, list the edge cases, write a brute force, and then make it fast and safe.

**Example 1:** `2 3 1` → `YES`.

**Why this example?** It is the plain case. The values are 1, 2 and 3, each once, in a shuffled order. Order does not matter for a permutation. Only which values appear, and how often.

**Example 2:** `2 2 2` with `n = 3` → `NO`.

**Why this example?** Its sum is 6, the same as 1 + 2 + 3. If you check only the sum, you print `YES`. But 2 appears 3 times, and 1 and 3 are missing. This 1 example kills the "sum" idea.

**Example 3:** `5 1 10000000 2 3` with `n = 5` → `NO`.

**Why this example?** It has a value of 10^7, far bigger than `n`. A value above `n` can never be in a permutation of 1..`n`, so the answer is `NO` as soon as we see it. It also warns us: if our code uses the value as an array index, 10^7 must not crash it.

**Example 4:** the 2 tests `3 1 2` and then `1 3 3`.

**Why this example?** The first test is a permutation, the second is not: 3 repeats and 2 is missing. On its own, each test is easy. Together, they catch a program that keeps marks from the first test. The second test "finds" a 2 that was really in the first test.

Edge cases, written down before any code:

- `n = 1`: the only permutation is `1`. A single `2` is `NO`.
- A value equal to `n + 1`: just outside the range.
- A value of 10^7: far outside, and too big for a small array.
- A repeat with nothing missing is impossible: `n` values, 1 repeat, so some value in 1..`n` must be missing. (We will use this.)
- 10^4 tiny tests: the case that punishes per-test work.

### Brute force

Do exactly what the definition says. Sort the list and compare it with `1, 2, ..., n`. A sorted permutation is exactly that list, and any list that is not a permutation differs from it somewhere.

```
for each test:
    sort a
    if a == [1, 2, ..., n]: print YES
    else: print NO
```

It is clearly correct. It even runs fast enough here: sorting costs about `n log n` per test, and the sum of `n` is only 2·10^5. So in this problem the brute force is a fine answer. We still look for the linear method, because it teaches the 2 habits this chapter is about: proving the condition, and resetting memory correctly between tests.

### Optimal

Let's find a check without sorting. Look at the definition again: every value from 1 to `n`, exactly once.

**Claim.** `n` numbers form a permutation of 1..`n` if and only if (a) every number is between 1 and `n`, and (b) no number appears twice.

**Why.** If it is a permutation, (a) and (b) are clearly true. Now the other way. Suppose (a) and (b) hold. Then we have `n` different numbers, all inside the set {1, ..., `n`}, which has exactly `n` elements. `n` different numbers inside a set of `n` numbers must fill the whole set. So every value from 1 to `n` appears, and by (b) exactly once. This is the pigeonhole idea: `n` pigeons in `n` holes, no hole with 2 pigeons, so no hole is empty.

So we never have to search for a missing value. We only need to catch a value above `n` and a repeat. A **seen-array** does that: `seen[v]` is true when `v` has already appeared in this test.

```
for each value v of the test:
    if v > n or seen[v]: answer NO, stop
    seen[v] = true
answer YES
```

Notice the order inside the `if`. We test `v > n` first. If `v` is 10^7, we stop before we ever look at `seen[v]`. So the array needs only `n + 1` cells, not 10^7 + 1.

**Wrong turn 1: check the sum.** A permutation of 1..`n` adds up to `n(n + 1)/2`. So it is tempting to add up the list and compare. **But this gives the wrong answer!** `2 2 2` adds up to 6, the same as 1 + 2 + 3, and the program prints `YES`. The sum is a **necessary** condition: every permutation has it. It is not a **sufficient** condition: other lists have it too. You can make as many as you like. Start from any permutation, raise 1 value by 1 and lower another value by 1. The sum stays the same, and usually a value now repeats. Our tests have thousands of such lists.

> **Note:** When a statement says "permutation", "distinct" or "exactly once", be careful with a quick formula. Ask: does my check follow from the definition, or does the definition only follow from my check? Only the first is safe.

**Now the multi-test part.** The program above handles 1 test. With `t` tests, the seen-array must start clean for every test. There are 3 ways to do that, and only 1 of them is bad.

**Wrong turn 2: never clear it.** Marks from the last test stay. Take the 2 tests `3 1 2` and `1 3 3`. Suppose the program marks the values of a test and then checks that 1..`n` are all marked (a common way to write it). The first test marks 1, 2 and 3: `YES`. The second test marks 1 and 3. Then it checks 1, 2, 3: all marked, because 2 is still marked from the first test. It prints `YES`, and the right answer is `NO`. This bug is quiet. Every test you try on its own passes. It only shows up when 2 tests sit next to each other in the right order, and the judge's tests are full of such pairs.

**Wrong turn 3: clear the whole array every test.** This is the fix people reach for first. Because `a_i ≤ 10^7`, they declare `int seen[10000001]` and call `memset(seen, 0, sizeof seen)` at the start of every test. The answers are now right. But count the work. Each `memset` writes 4·10^7 bytes. With 10^4 tests that is 4·10^11 bytes. Our tests have 10^4 tests of 20 values each, and on our machine this program ran for more than 15 seconds. The time limit is 1 second.

Here the 2 limits work against each other. The sum of `n` is small, but the number of tests is large. Any work of size "whole array" per test is multiplied by 10^4. Even an array of 2·10^5 cells, cleared 10^4 times, is 2·10^9 writes. `memset` is so fast that this still ran in about 0.2 seconds for us, but it is pure waste, and it is 1 step away from the array of 10^7 that does not pass.

**The right way: clear only what the test touched.** A test of size `n` only ever marks cells 1..`n` (values above `n` are never stored). So after the test we clear cells 1..`n` and nothing else. That costs `n` per test. Over all tests it costs the sum of `n`, at most 2·10^5. The array itself is created once, with room for the largest `n`.

```
seen = array of 200001 false values      // once, for all tests
for each test:
    read n and the list
    ok = true
    for each v: if v > n or seen[v]: ok = false, stop; else seen[v] = true
    for v = 1 .. n: seen[v] = false        // reset only n cells
    print YES if ok else NO
```

Note that we clear cells 1..`n` even when we stopped early. Clearing a cell that was never set is harmless, and it is simpler than remembering which cells we set.

Other correct ways exist, and they all have the same cost:

- Create a fresh array of size `n + 1` inside each test: `vector<bool> seen(n + 1)` in C++, `new boolean[n + 1]` in Java, `[False] * (n + 1)` in Python. That is `n + 1` work per test, so the sum is fine.
- Store a "version" instead of true/false: `seen[v] = tc` for test number `tc`, and "seen in this test" means `seen[v] == tc`. Then you never clear anything.

> **Note:** The rule for multi-test problems: the work you do per test must depend on that test's size, never on the maximum size. Reset `n` cells, not `MAXN` cells.

**C++.** A global `static bool seen[200001]` is fine. Read the values into an `int`: 10^7 fits easily. Do not index `seen[v]` before checking `v > n`; with `v = 10^7` that is far outside the array, and the program may crash or quietly read garbage. Use `ios::sync_with_stdio(false)` and build the output in 1 string.

**Java.** `boolean[] seen = new boolean[200001]` once. Avoid `Arrays.fill(seen, false)` on the whole array per test: it is the same trap as `memset`. Read with `BufferedReader` and `StringTokenizer`, and collect the answers in a `StringBuilder`.

**Python and JavaScript.** Read all tokens at once. In Python a list `[False] * 200001` created once and cleared on 1..`n` works; so does a fresh `[False] * (n + 1)` per test. Do not create a list of size 200001 per test: with 10^4 tests that is 2·10^9 cells, and in our test it took about 1.7 seconds just to build them. In JavaScript a `Uint8Array` is a compact seen-array.

## Writing The Solution

The plan is already code. Before typing, a few checks:

- Is `v > n` tested **before** `seen[v]`?
- Is the array created once, outside the test loop?
- Are only cells 1..`n` cleared after each test, even when the test stopped early?
- Is every answer collected and printed once at the end?

[[code-tabs]]

All 5 versions follow the same plan. Each reads `t`, then for each test reads `n` and the `n` values. A loop marks the values and stops at the first value that is too big or already marked. A second loop clears cells 1..`n`. Then the word goes into the output. The C++ code keeps the output in a `string`, Java in a `StringBuilder`, and Python and JavaScript in a list that is joined at the end.

## Testing / Reflection

Let's watch the Python version on sample 1, which has 4 tests.

[[visual:perm-dry-run]]

Test 1 is `2 3 1` with `n = 3`. The values 2, 3 and 1 are each at most 3 and new, so all 3 get marked. The answer is `YES`, and cells 1 to 3 are cleared. Test 2 is `1 2 2 4` with `n = 4`. 1 and 2 are marked. The next 2 is already marked, so `ok` becomes false and the loop stops. The answer is `NO`. Test 3 is `2 2 2`: the first 2 is marked, the second 2 is a repeat, `NO`. Test 4 is `1` with `n = 1`: 1 is marked, `YES`. Each test starts with a clean array because the test before it cleared its own cells.

Now the edge cases from step 2, by hand:

- `1` with `n = 1`: marked, `YES`. `2` with `n = 1`: 2 is above 1, `NO`.
- `5 1 10000000 2 3`: 5 and 1 are marked, then 10^7 is above 5, `NO`. We never touch `seen[10000000]`.
- `3 1 2` then `1 3 3`: the first test clears cells 1 to 3. The second test marks 1 and 3, then finds 3 again: `NO`. Correct.

Then a stress test: random tiny inputs, the brute force against the fast code, stop at the first difference.

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Each input has up to 6 tests of up to 8 values, about half of them permutations, and the rest broken in 1 of 3 ways: a value just above `n`, a repeat, or a value changed into another value of the range. Our solution agreed with the brute force every time. The version that never clears its array failed on seed 5. The sum-only version passed all 300, which is exactly why it is dangerous: it fails only on the special lists with the right sum, and random breaking almost never makes 1. Our generator has a separate mode that builds them on purpose.

> **Note:** For a multi-test problem, a stress test with only 1 test per input misses every reset bug. Always put several tests in 1 input, so the tests can disturb each other.

**Time complexity:** O(sum of `n`) for all tests together. Each value is read once and checked once, and each test clears only its own `n` cells.

**Space complexity:** O(max `n`) for the seen-array, 200001 cells, plus the current test's values.

Interesting observations:

- **A condition and its proof.** "At most `n` and no repeats" is enough, because of pigeonhole. You never have to look for the missing value.
- **Necessary is not sufficient.** The sum, the maximum and the length are all things a permutation has. None of them alone proves it is a permutation.
- **2 limits together.** "Sum of `n` ≤ 2·10^5" and "`t ≤ 10^4`" only make sense together. Per-test work must follow `n`, not the maximum.

How we tested it:

- The brute force checked every small random input.
- Lists with the right sum but a repeat catch the sum check.
- Pairs of tests, where the second one is missing a value the first one had, catch a missing reset.
- 10^4 tests of 20 values catch a full clear of a big array.
- Values up to 10^7 check that a big value never becomes an index.

Common mistakes:

- Checking the sum, or the sum and the maximum.
- Not clearing the seen-array between tests.
- Clearing all of a big array in every test.
- Using `seen[v]` before checking `v ≤ n`.

Related problems in this chapter: `many-tests-light-reset` (the same reset rule on another task) and `yes-in-any-case` (output words in any case).

Interview follow-ups:

- **What if the values are 0 to `n - 1`?** Shift: check `0 ≤ v ≤ n - 1` and use `seen[v]`. Many statements index from 0; read where yours starts.
- **What if you may not use extra memory?** If you may change the list, put each value `v` into position `v - 1` by swapping. When a value is too big or its place already holds the same value, the answer is `NO`. This is O(`n`) time and O(1) extra space.
- **What if the answer must also say which value is missing?** With the claim above, if there is a repeat, some value is missing. After marking, scan 1..`n` for the first unmarked cell. The scan costs `n`, so it is still linear, and it is a scan of 1..`n`, not of the whole array.

**Revision card:** `n` values are a permutation of 1..`n` exactly when each value is at most `n` and none repeats (pigeonhole). Check `v > n` before using `v` as an index. In a multi-test problem, keep 1 array for all tests and clear only cells 1..`n` after each test, so the total work is the sum of `n`.

**The sum of `n` is small, but the number of tests is not: make every piece of per-test work follow `n`, and clear only what you touched.**
