## Problem

**For each test case, print any 2 positions `i < j` with `a_i + a_j = x`, or `-1` if there are none.**

```
Input:
3
5 9
2 7 4 5 1
3 10
5 1 9
4 8
1 2 3 9

Output:
1 2
2 3
-1
```

In the first test, `2 + 7 = 9` (positions 1 and 2), and `4 + 5 = 9` (positions 3 and 4) would be accepted too. In the second test, `5 + 5 = 10`, but there is only 1 packet that costs 5. In the third test no 2 prices add up to 8.

## Understand The Problem

### Reading the statement

This is a classic task, and the statement is written in the exact style of a contest. Every phrase in it is a rule. Let's mark them.

- **"print any of them".** There can be many correct answers, and the judge accepts every one. So the judge does not compare your output with a fixed file: a **checker** program reads your 2 numbers and tests them. For you, this is good news. You do not need the "first" pair, the "smallest" pair or the pair in the sample. Any pair that works is right. The misreading is to spend time on making your answer match the sample's answer.
- **"2 different packets", "`i < j`".** 1 packet cannot be used twice. If `x = 10` and 1 packet costs 5, then `5 + 5` is not an answer. The misreading: "I need 2 numbers that add up to `x`, and 5 and 5 do". A program that pairs an index with itself prints `1 1`, and the checker rejects it because `1 < 1` is false.
- **"print 2 indices", "print positions, not prices".** The answer is where the packets are, not what they cost. A program that prints `2 7` for the first test prints prices. As positions, `2 7` means packets 2 and 4, which cost `7 + 4 = 11`. Wrong Answer.
- **"or `-1` if no such pair exists".** Exactly the string `-1`. Not `NO`, not `0 0`, not an empty line.
- **`2 ≤ x ≤ 2·10^9`.** Look at this one twice. `2·10^9` is more than 2147483647, the largest `int`. So `x` must be read into a 64-bit type. In Java, `Integer.parseInt("2000000000")` throws an exception, and the verdict is Runtime Error. In C++, reading it into an `int` fails, and the program prints garbage. Each price fits in an `int`, but `x` does not.
- **"the sum of `n` over all test cases does not exceed 80000".** 1 test may have all 80000 packets. Checking every pair is then `80000 · 79999 / 2`, about 3.2·10^9 checks: Time Limit Exceeded. It also tells you how to reset. If you keep a big array of size 80000 and clear all of it for each of 10^4 tests, that alone is 8·10^8 steps. Clear only what this test used, or make a new small map per test.
- **"Positions are counted from 1".** Arrays in our languages start at 0. Add 1 when you print.

> **Note:** When a statement says "print any", read the checker's rules from the output section: here they are `1 ≤ i < j ≤ n` and `a_i + a_j = x`. Those 2 conditions are all you must satisfy, and they are also your list of things to test.

Now in our own words. In each test we get `n` prices and a target `x`. We must find 2 different positions whose prices add up to `x`, and print the positions, or print `-1`.

Questions about the output:

- How many lines? `t`, 1 per test.
- Must `i` come before `j`? Yes, print the smaller position first.
- Is there a "best" pair? No. Any valid pair is accepted.

## Coming Up With The Solution

**Example 1:** `x = 9`, prices `2 7 4 5 1` → `1 2`.

**Why this example?** It has 2 different answers: positions 1 and 2 (`2 + 7`) and positions 3 and 4 (`4 + 5`). Both are accepted. It shows what "print any" means in practice: your program may print `3 4` and still be right, even though the sample says `1 2`. It also shows the trap of printing prices: `2 7` looks like a fine answer, but it is the prices.

**Example 2:** `x = 10`, prices `5 1 9` → `2 3`.

**Why this example?** Here `x = 2 · 5`, and there is exactly 1 packet with price 5. A program that looks up "is `x − 5 = 5` in the list?" finds the same packet and prints `1 1`. The real answer is `1 + 9`, positions 2 and 3. If the 9 were not there, the answer would be `-1`, not `1 1`.

**Example 3:** `x = 8`, prices `1 2 3 9` → `-1`.

**Why this example?** It is the impossible case. The pair sums are 3, 4, 10, 5, 11 and 12. None is 8, so we print `-1`.

Sample 2 adds the size trap: `x = 2000000000` with 2 prices of `10^9`. The answer is `1 2`, but only a program that reads `x` into 64 bits sees it. Its second test is `x = 6` with prices `3 1 2`: `3 + 3` would need 2 packets of price 3, so the answer is `-1`.

Sample 3 has many answers: prices `4 3 3 4 2 5` with `x = 7` give `4 + 3` 4 times, and `2 + 5` once. Our Python code prints `1 2`; our C code prints `5 6`. Both are accepted.

Edge cases, written before any code:

- `n = 1`: there is no pair at all, so `-1`.
- `x = 2 · v` and `v` appears exactly once: `-1` unless another pair works.
- `x = 2 · v` and `v` appears twice: those 2 positions are an answer.
- The largest values: prices near `10^9` and `x` near `2·10^9`.
- Many tests, some with an answer early in the list: the rest of that test must still be read.

### Brute force

Try every pair of positions:

```
for i = 1 .. n:
    for j = i + 1 .. n:
        if a_i + a_j == x: print i, j; stop
print -1
```

It is correct: it checks exactly the pairs the statement allows, with `i < j`, so it never uses 1 packet twice. But a test with `n = 80000` and no answer makes it check all 3.2·10^9 pairs. Our Python version of it ran for more than 6 seconds on such a test without finishing; the limit is 3 seconds for Python and 1 second for C++. We keep it as the checker's partner in step 4.

### Optimal

Turn the question around. Walk through the prices from left to right. When we stand at position `j` with price `a_j`, the only price that can complete a pair is `need = x − a_j`. So the question is: "has the price `need` appeared at some position before `j`?"

A hash map answers that in O(1) on average. We keep `seen`: for every price met so far, the first position where it appeared.

```
seen = empty map
for j = 1 .. n:
    need = x - a_j
    if need is in seen:
        print seen[need], j; stop
    if a_j is not in seen: seen[a_j] = j
print -1
```

Why is it correct?

- **Everything it prints is valid.** `seen` only holds positions before `j`, so `seen[need] < j`. Since we look up `need` before we add `a_j`, position `j` can never be paired with itself. And the price at `seen[need]` is `need`, so the 2 prices add up to `x`.
- **It never misses a pair.** Suppose a valid pair `i < j` exists. When the loop reaches `j` (if it has not stopped earlier with another valid pair), the price `a_i = need` was added at step `i`, so `need` is in `seen`, and the loop stops with an answer.
- **So it prints `-1` only when no pair exists.**

On Example 2: at `j = 1`, price 5, `need = 5`, and `seen` is empty: the packet does not find itself. We add `5 → 1`. At `j = 2`, price 1, `need = 9`: not seen. We add `1 → 2`. At `j = 3`, price 9, `need = 1`: seen at position 2. We print `2 3`.

On Example 1: at `j = 1`, price 2 needs 7, and nothing is seen yet; we add `2 → 1`. At `j = 2`, price 7 needs 2, and 2 was seen at position 1. We print `1 2` and stop, without ever looking at `4 5 1`. The other answer, `3 4`, would also be accepted, but we do not need it.

What about 2 packets with the same price? Take prices `6 3 6` and `x = 12`. At `j = 1`, price 6 needs 6: not seen yet, so we add `6 → 1`. At `j = 3`, price 6 needs 6 again, and now it is in `seen` at position 1. We print `1 3`. The same price twice is allowed; the same packet twice is not, and the order "look up, then add" tells the 2 cases apart without any extra code.

**Wrong turn 1: fill the map first.** It feels simpler to put every price into the map, and then for each `i` look up `x − a_i`. **But this gives the wrong answer!** On Example 2, at `i = 1` the lookup of `10 − 5 = 5` finds position 1, the packet itself, and the program prints `1 1`. Our Java version of it does exactly that on sample 1, and on sample 2 it prints `1 1` for `3 1 2` with `x = 6`, where the answer is `-1`. The fix is either the 1-pass order above, or an extra check that the 2 positions are different. The 1-pass order needs no extra check.

**Wrong turn 2: print prices.** The search is right, but the output line uses `need` and `a_j` instead of the positions. On sample 1 our C++ version prints `2 7`, which the checker reads as positions 2 and 4. On the large tests the "positions" are often above `n`, so the checker rejects them at once.

**Wrong turn 3: check every pair.** Correct and simple, but O(n^2): Time Limit Exceeded on 1 test of 80000 prices with no answer.

**Wrong turn 4: stop reading early.** In C++ or Java it is tempting to read prices 1 at a time and `break` as soon as a pair is found. Then the rest of this test's prices are still waiting in the input, and the next test reads them as its `n` and `x`. Everything after that is garbage. Read the whole test first, or keep reading to the end of the line after you have the answer.

> **Note:** In multi-test problems, "stop early" must mean "stop thinking early", not "stop reading early". Every number of a test has to be read before the next test starts.

**Another road: sort with positions.** Sort the pairs `(price, position)` by price and walk 2 pointers from both ends: if the sum is too small, move the left pointer right; if too big, move the right pointer left; if equal, print the 2 positions, the smaller one first. The 2 pointers always point at different entries, so no packet is used twice. This is O(n log n), and our C reference does it. In real contests some people prefer it, because a hash map can be made slow by inputs built on purpose against it, while sorting cannot.

**C++.** `long long x`, and `unordered_map<long long, int>` with `reserve(2 * n)`. Read all `n` prices into a `vector` before searching. `seen.emplace(v, j)` does not overwrite an existing key, so the first position stays.

**Java.** Read `x` with `Long.parseLong`, or with your own fast reader into a `long`. `HashMap<Long, Integer>` with `putIfAbsent`. A `StringBuilder` for the output.

**JavaScript.** Prices and `x` stay below `2^53`, so plain numbers are exact. A `Map` works as `seen`.

## Writing The Solution

Checks before typing:

- Is `x` a 64-bit integer?
- Is every price of the test read before the search can stop?
- Is the lookup done before the insert?
- Are positions printed from 1, smaller first?
- Is the map new (or emptied) for every test?

[[code-tabs]]

The C++ code reads `n`, `x` and the prices, then walks `j` from 1 to `n` with an `unordered_map`. The Java code does the same with a `HashMap` and a byte reader. The Python code takes the test's tokens as a slice, moves `pos` past the whole test first, and then searches with a `dict`. All of them add 1 line per test to 1 output buffer.

## Testing / Reflection

Let's watch the code on 2 small tests: prices `5 1 9` with `x = 10`, and prices `1 2 3 9` with `x = 8`.

[[visual:voucher-pair-dry-run]]

In the first test the price 5 asks for a partner 5, but `seen` is still empty, so position 1 never meets itself. Price 1 asks for 9; not seen yet. Price 9 asks for 1, which was seen at position 2: the answer is `2 3`. In the second test the 4 prices ask for 7, 6, 5 and -1 in turn. None of them was seen before, so the line is `-1`.

Since many answers can be right, we cannot test with `cmp`. Instead we let the checker judge: the brute force makes the "expected" file, which only matters for whether a pair exists, and the checker tests our output against the input.

```
for i in $(seq 1 300); do
  echo "$i 5 6 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  python3 checker.py t.in a.out b.out > /dev/null || { echo "bad on seed $i"; break; }
done
```

Each input has 5 tests of 6 prices from 1 to 20 and a random `x`, so we get many answers, many `-1`, and many `x = 2 · v` cases. Our Python reference and our C reference (which often prints a different pair) were accepted on all 300 inputs.

> **Note:** For a "print any" problem, write the checker before the solution. It is short, it is the exact text of the output rules, and it is the only honest way to stress test.

Then the hand checks:

- `n = 1`: the loop looks once, finds nothing, and prints `-1`.
- `x = 2000000000`, prices `1000000000 1000000000`: `need = 10^9` is seen at position 1, so `1 2`.
- Prices `3 1 2` with `x = 6`: needs are 3, 5 and 4, none seen before. `-1`.

**Time complexity:** O(n) on average per test with the hash map, so O(sum of n) for the whole input; O(n log n) per test with sorting.

**Space complexity:** O(n) for the map or the sorted list.

Interesting observations:

- **The complement trick.** "Find 2 that add to `x`" becomes "for each one, look for `x − a_j` among those before it". The same turn works for a difference, a product with a fixed value, or a XOR.
- **The order of lookup and insert is the rule `i ≠ j`.** Looking up before inserting makes it impossible to pair a position with itself.
- **"Print any" makes the problem easier, not harder.** We stop at the first pair we meet.
- **The limit on `x` was the only 64-bit trap.** Each price fits in an `int`; the target does not.

How we tested it:

- The checker judged every test, because many answers are valid.
- Tests where `x = 2 · a_1` and `a_1` is the unique largest price catch "fill the map first".
- Tests with 80000 even prices and an odd `x` have no answer and stop the pair loop.
- Prices near `10^9` with `x` near `2·10^9` catch an `int` target.

Common mistakes:

- Pairing a position with itself.
- Printing prices instead of positions.
- Reading `x` into an `int`.
- Breaking out of the input loop before the test is fully read.

Related problems in this chapter: `impossible-gives-minus-one` (another statement where `-1` is the answer for the impossible case) and `big-product-modulo` (pairs counted by a running sum).

Interview follow-ups:

- **What if we must count all pairs?** Keep a count per price instead of a first position: at each `j`, add `count[need]`, then increase `count[a_j]`.
- **What if 3 packets are needed?** Fix the first packet, then do the 2-packet search on the rest: O(n^2) with a map or with 2 pointers after sorting.
- **What if the prices arrive 1 at a time and we must answer as soon as a pair exists?** That is exactly our loop: it stops at the first `j` that completes a pair.

**Revision card:** walk `j` left to right; `need = x − a_j`; if `need` is in `seen`, print `seen[need]` and `j`; else store `a_j → j` if new. Look up before insert, `x` in 64 bits, positions from 1, read the whole test, `-1` when none.

**When a statement says "print any", find the checker's conditions, satisfy exactly those, and stop at the first answer that meets them.**
