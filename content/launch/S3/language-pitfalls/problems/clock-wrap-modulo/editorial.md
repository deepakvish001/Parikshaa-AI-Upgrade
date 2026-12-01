## Problem

**A pointer starts at bay 0 of a ring of `m` bays numbered 0 to `m - 1`. Given `n` moves `k` (forward when `k > 0`, backward when `k < 0`, with `|k|` up to 10^18), print the bay of the pointer after every move.**

```
Input:
6 12
5
9
-3
-20
24
-7

Output:
5
2
11
3
3
8
```

The ring has 12 bays, like a clock face. 0 + 5 = 5. Then 5 + 9 = 14, which is 2 after a full turn. Then 2 - 3 = -1: 1 step back from bay 0 is bay 11. Then 11 - 20 = -9, which is bay 3. Then 24 steps is exactly 2 full turns, so the pointer stays at 3. Finally 3 - 7 = -4, which is bay 8.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The ring wraps.** After bay `m - 1` comes bay 0 again, and before bay 0 comes bay `m - 1`. So the position is always a number from 0 to `m - 1`.
- **Moves go both ways.** A positive `k` moves forward, a negative `k` moves backward. `k = 0` is allowed and changes nothing.
- **A move can be enormous.** `|k|` reaches 10^18, while the ring has at most 10^9 bays. Most of a big move is just full turns, which change nothing.
- **We print after every move,** so the answer of each move depends on all the moves before it.

The shape of the solution, before we know it:

```
read n and m -> pos = 0 -> for each move: pos = (pos + k) taken "around the ring" -> print pos
```

The whole problem is the phrase "taken around the ring". In maths that is the remainder of a division by `m`, and in code that is the `%` operator. The traps are in how `%` behaves in C++ and Java, and in how big the numbers get before you take it.

> **Note:** This chapter is about traps of the language. The idea of this problem is 1 line of school maths. The tempting wrong solutions all use `%`, and each one fails for a different reason: a negative remainder, a sum that overflowed before the `%`, or an unsigned type that wraps at the wrong place.

### Questions about the input

- How many bays? **`1 ≤ m ≤ 10^9`.** `m = 1` is a ring of 1 bay: the answer is always 0.
- How big is a move? **`-10^18 ≤ k ≤ 10^18`.** That needs a 64-bit type: `long long` in C++, `long` in Java. The largest 64-bit value is 9223372036854775807, about 9.22·10^18.
- How many moves? **Up to 40000.** If we added up all the moves without reducing, the total could reach 40000 · 10^18 = 4·10^22 in size. That is far past 9.22·10^18.

### Questions about the output

- How many lines? **Exactly `n`,** 1 after every move.
- What range? **Always from 0 to `m - 1`.** A negative number is never a correct answer.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the sample, a ring of 12 → `5`, `2`, `11`, `3`, `3`, `8`.

**Why this example?** It is a clock face, so you can check it with your finger. It has a forward move that wraps (5 + 9), a backward move that crosses bay 0 (2 - 3), a backward move longer than the ring (-20), a move of exactly 2 full turns (24) and a final backward move. 3 of the 6 moves end below 0 before we wrap them.

**Example 2:** a ring of 999999937 bays with the moves 1000000000000000000, -1000000000000000000, -1 and 999999999999999999 → `3969`, `0`, `999999936`, `3967`.

**Why this example?** The moves are as large as the constraints allow. 10^18 = 999999937 · 1000000063 + 3969, so a move of 10^18 is about 10^9 full turns and then 3969 more bays. The move back by exactly the same amount returns to 0. Then 1 step back from 0 must give the last bay, 999999936, not -1.

**Example 3:** a ring of 7 bays and 10 moves, each of 1000000000000000000 → `1`, `2`, `3`, `4`, `5`, `6`, `0`, `1`, `2`, `3`.

**Why this example?** 10^18 leaves a remainder of 1 when divided by 7, so each move is "1 bay forward". The answers just count 1 to 6, 0, 1, 2, 3. But the total of all 10 moves is 10^19, which does not fit in 64 bits. Any program that adds up the moves first and divides later breaks on the 10th move.

What did our hands do? We never added up all the moves. After each move we immediately brought the position back onto the ring, a number from 0 to `m - 1`. For a big move we first threw away the full turns, which is the remainder of `k` divided by `m`, and only then moved the few bays that were left.

Observations:

- Only `k mod m` matters for a move; the full turns do nothing.
- If the position is always kept in 0 to `m - 1`, nothing we add to it is ever large.
- The remainder we want is the mathematical one: always from 0 to `m - 1`, also for a negative number. -1 on a ring of 12 is 11.

### Brute force

Let's first write something we are sure is correct, in Python, where integers have no size limit. Keep the exact total of all moves, and after each move find the bay by the definition of a remainder: the `r` in 0 to `m - 1` such that `total - r` is a multiple of `m`. With floor division that is `r = total - m · floor(total / m)`.

```
total = 0
for each move k:
    total = total + k                  (exact, any size)
    r = total - m * floor(total / m)
    print r
```

This is clearly correct. It is not fast or slow, it is only unsafe in C++ and Java, because `total` needs up to 76 bits. We keep it as a checker that does not depend on any `%` operator.

### Optimal

Keep the position on the ring after every move, and reduce each move before adding it:

```
pos = 0
for each move k:
    r = k % m                  (C++ / Java: r is in (-m, m), same sign as k)
    pos = ((pos + r) % m + m) % m
    print pos
```

Why is this correct? `k % m` and `k` differ by a whole number of full turns, so moving by `k % m` lands on the same bay as moving by `k`. Before the move, `pos` is in `[0, m)`, and `r` is in `(-m, m)`, so `pos + r` is in `(-m, 2m)`. With `m ≤ 10^9` that is at most 2·10^9 in size: no overflow is possible, even in the last step `+ m`. Then `(x % m + m) % m` turns any `x` in `(-m, 2m)` into the mathematical remainder in `[0, m)`. So after every move `pos` is the right bay. Each move is O(1).

Now the traps. Each one is a version of this code that looks fine.

**Trap 1: `%` can be negative.** The first try is `pos = (pos + k) % m;`. Here `pos + k` cannot even overflow: `pos < 10^9` and `|k| ≤ 10^18`. **But this gives the wrong answer!** On the sample it prints `5`, `2`, `-1`, `-9`, `3`, `-4`. In C++ and in Java, `a % b` keeps the sign of `a`. The rule is that `a / b` rounds towards 0, and `a % b` is whatever is left: `a - (a / b) · b`. So `-3 % 12` is -3, not 9, because `-3 / 12` is 0. Python is the odd one out: its `//` rounds down, so its `%` already gives 9.

The fixes:

- C++: `((x % m) + m) % m`. The inner `%` gives a value in `(-m, m)`. Adding `m` makes it positive. The outer `%` brings `m` itself back to 0. This only works if `x % m + m` does not overflow, which is why `x` must be small, as in our code.
- Java: `Math.floorMod(x, m)`. It returns the remainder with the sign of `m`, so for `m > 0` it is always in `[0, m)`. On our machine `-3 % 12` printed -3 and `Math.floorMod(-3, 12)` printed 9.

> **Note:** A negative remainder is not only a wrong printed number. Used as an index, `a[pos]` with `pos = -1` reads before the start of the array: in Java it throws `ArrayIndexOutOfBoundsException`, and in C++ it is undefined behaviour. Any time you take `%` of something that can be negative, ask which sign comes out.

**Trap 2: add everything, reduce at the end.** The second try avoids trap 1 with `floorMod`, but it saves work in a different way: it keeps `total += k` and prints `Math.floorMod(total, m)`. The total is a `long`, so it feels big enough. **But this gives the wrong answer!** On Example 3 it prints `1`, `2`, `3`, `4`, `5`, `6`, `0`, `1`, `2` and then `1` instead of `3`. The 10th move makes the total 10^19. The largest `long` is 9223372036854775807, so the total wraps by 2^64 = 18446744073709551616. On our machine the total became -8446744073709551616. That number is a different distance from a multiple of 7: since 2^64 leaves a remainder of 2 when divided by 7, every answer after the wrap is off by 2 bays, and it gets worse with each further wrap. The same code in C++ is undefined behaviour on top.

Why does it pass the first moves? Because the bug needs about 10 huge moves in the same direction before it shows up. The sample of a careless tester has 3 moves. Our tests include long runs of moves near +10^18 and near -10^18, and random tests where the total wanders far past 9.22·10^18.

The fix is the order: reduce first, then add. `k % m` is smaller than 10^9 in size, so `pos + k % m` never overflows, however many moves come.

**Trap 3: "make it unsigned, then it cannot be negative".** A third programmer sees the negative output of trap 1 and changes `pos` to `unsigned long long`. Now nothing prints negative. **But this gives the wrong answer!** On the sample it prints `5`, `2`, `3`, `11`, `11`, `4`. An unsigned type does not make -3 into 9. It makes -3 into 2^64 - 3 = 18446744073709551613: the remainder is taken around a ring of 2^64, not around our ring of `m`. Then `% m` gives the right answer only if 2^64 is a whole number of turns of our ring, that is, when `m` divides 2^64. For `m = 12`, 2^64 leaves a remainder of 4, so every backward move lands 4 bays too far: on the 3rd move, (2 - 3 + 4) % 12 = 3 instead of 11. On a ring of 8 bays, or any power of 2, the unsigned version happens to be right, which is why our tests use rings of every size.

> **Note:** Unsigned types wrap modulo 2^64 (or 2^32), which is correct only for rings of that exact size. Do not use unsigned to "fix" a sign. Fix the remainder instead.

**C++.** Read `m` and `k` as `long long`. Compute `pos = ((pos + k % m) % m + m) % m`. All 3 operations stay below 3·10^9 in size. Build the output in 1 string and print it once after the fast I/O lines.

**Java.** Read with `BufferedReader` and `StringTokenizer`, parse `k` with `Long.parseLong`, and write `pos = Math.floorMod(pos + k % m, m)`. `floorMod` has versions for `int` and `long`; with `long` arguments it returns a `long`.

**Python.** `pos = (pos + k) % m` is already correct: Python's `%` follows the sign of `m`, and its integers never overflow. That is why the Python reference is 1 line shorter than the others.

**JavaScript.** `k` up to 10^18 is past 2^53, so read it as a `BigInt` and take `BigInt(k) % BigInt(m)`. Careful: `BigInt` `%` keeps the sign of the left side, exactly like C++, so the result still needs the `+ m` fix. The remainder is smaller than 10^9, so it can go back to a plain `number`.

**C.** Like C++: `long long`, `%lld`, and `((x % m) + m) % m`. Since C99, `%` in C also keeps the sign of the left side.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is `k` reduced with `% m` before it is added, so that no sum grows past about 2·10^9?
- Is every printed value moved into `[0, m)`: `(x % m + m) % m` in C++, `Math.floorMod` in Java?
- Is the position a signed type, not `unsigned`?
- Does `m = 1` print 0 every time?
- JavaScript: is `k` a `BigInt` when it is read?

[[code-tabs]]

The C++ code keeps `pos` in `[0, m)` after every move with `((pos + k % m) % m + m) % m`. The Java code does the same with `Math.floorMod`. The Python code needs only `(pos + k) % m`, because Python's `%` already gives the mathematical remainder.

## Testing / Reflection

Let's run the code on sample 1 and watch the pointer go around the clock.

[[visual:ring-dry-run]]

Move 1 is +5: from 0 to bay 5. Move 2 is +9: 5 + 9 = 14, and 14 on a ring of 12 is bay 2. Move 3 is -3: 2 - 3 = -1, and -1 is bay 11, 1 step before 0. Move 4 is -20: -20 is the same as -20 + 24 = +4 on this ring, so 11 + 4 = 15, which is bay 3. Move 5 is +24, exactly 2 turns: the pointer stays at 3. Move 6 is -7, the same as +5: 3 + 5 = 8.

### How to catch it on your own machine

Trap 1 shows itself with 1 tiny input: a ring of 12 and the single move `-1`. The answer is 11; a program that prints -1 has the negative remainder bug. Trap 2 needs a long run of huge moves in 1 direction: make a file with a ring of 7 and 10 moves of 1000000000000000000, as in Example 3, and check that the 10th answer is 3. Build your C++ code with `-fsanitize=undefined`: if your code adds the moves into a total, it reports a signed overflow on the 10th move. Trap 3 hides on rings of 8, 16 or 1024 bays, so always test a ring whose size is not a power of 2, such as 12.

**Time complexity:** O(n). Each move is 1 remainder, 1 addition and 1 fix.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **There are 2 kinds of `%`.** C++, Java, C and JavaScript round the quotient towards 0, so the remainder has the sign of the left side. Python rounds down, so the remainder has the sign of `m`. Maths wants the second one.
- **Reduce early.** A position on a ring never needs more than the ring's size. Keeping it reduced after every step is what makes the overflow impossible, not a bigger type.
- **Unsigned is a ring too, just the wrong one.** It wraps at 2^64, which agrees with our ring only when `m` divides 2^64.

How we tested it:

- The brute force, which keeps the exact total and uses floor division, checked every small test.
- Samples 1 and 2 have backward moves that cross bay 0, which catches trap 1.
- Runs of 40000 moves near +10^18 or near -10^18 push any running total past 9.22·10^18 after 10 moves, which catches trap 2.
- Rings of every size, and on purpose sizes that are not powers of 2, catch trap 3. 1 edge test uses a ring of 8, where trap 3 happens to work and trap 1 does not.
- Edge tests also cover `m = 1`, `k = 0` and moves that are exact multiples of `m`.

Common mistakes:

- `(pos + k) % m` and printing the result, negative or not.
- Adding up all the moves in a `long long` / `long` and taking the remainder only at the end.
- Switching to `unsigned` to hide the minus sign.
- `(x + m) % m` with only 1 `%`: it is right only if `x` is already greater than `-m`.
- In JavaScript, parsing a move of 10^18 as a `number`, which rounds it.

Related problems in this chapter: `circular-shift-queries` (positions on a ring again, with many queries) and `product-limit-check` (a different place where a 64-bit value runs out of room).

Interview follow-ups:

- **What if `m` can be up to 10^18 too?** Then `pos + k % m` can reach 2·10^18, still below 9.22·10^18, so the same code works. Only `m` above about 4.6·10^18 would make `pos + r + m` overflow.
- **What if the moves are multiplied instead, "jump to `pos · k`"?** Then the product of 2 numbers below 10^18 does not fit in 64 bits; use `__int128` in C++ or `Math.multiplyHigh` and `BigInteger` in Java, or a mulmod routine.
- **What if we must also count how many times the pointer passes bay 0?** That count is `floor((pos + k) / m)` for each move, with floor division; in C++ and Java you must correct the quotient by 1 when the remainder is negative, the same sign issue again.

**Revision card:** on a ring of `m`, reduce each move first with `k % m`, add it to a position already in `[0, m)`, and fix the sign: `((x % m) + m) % m` in C++, `Math.floorMod(x, m)` in Java, plain `%` in Python. Never add all moves into a total first (10 moves of 10^18 overflow 64 bits), and never switch to `unsigned` to hide a negative remainder.

**Keep the position on the ring after every move: reduce first, add second, and make the remainder non-negative yourself in C++ and Java.**
