## Problem

**Given a limit `L` and `n` trades, each with a price move `a` and a position `b`, print `YES` for every trade with `a · b ≤ L` and `NO` for the others, and then print how many trades got `YES`.**

```
Input:
6 100
10 10
11 10
-50 3
-7 -20
0 2000000000
-4 -25

Output:
YES
NO
YES
NO
YES
YES
4
```

The 6 profits are 100, 110, -150, 140, 0 and 100. The limit is 100, so 100 is allowed (equal is fine), 110 and 140 are not, and the loss of -150 and the 0 are far below the limit. 4 trades get `YES`.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The profit is a product.** For each trade we must decide whether `a · b ≤ L`. Nothing else: no sums, no sorting, no memory of old trades.
- **Equal is allowed.** The test is "at most `L`", so a profit exactly equal to `L` prints `YES`.
- **Signs are everywhere.** `a` can be negative (the price fell), `b` can be negative (a short sale), and `L` itself can be negative. 2 negatives make a positive profit: `-7 · -20 = 140`.
- **The last line is a count.** After the `n` answers we print the number of `YES` lines.

The shape of the solution, before we know it:

```
read n and L -> for each trade: multiply, compare, print YES or NO -> print the count
```

That is 1 multiplication and 1 comparison per trade. The whole difficulty is hidden in the word "multiply".

> **Note:** This chapter is about traps of the language, not of the algorithm. The algorithm here fits on 1 line. The tempting wrong solutions all have the right idea and still print wrong answers, because a number did not fit, was rounded, or was divided the wrong way.

### Questions about the input

- How big are `a` and `b`? **From -2·10^9 to 2·10^9.** A 32-bit `int` holds -2147483648 to 2147483647, so 1 value fits in an `int`, with about 1.47·10^8 to spare.
- How big is `a · b`? Up to 2·10^9 · 2·10^9 = 4·10^18 in size. That is far past the `int` range. A 64-bit `long long` (C++) or `long` (Java) holds up to 9223372036854775807, about 9.22·10^18, so the product fits, with more than 2 times room to spare.
- How big is `L`? **From -4·10^18 to 4·10^18.** It needs 64 bits from the start.
- How many trades? **Up to 40000.** Even a slow language does 40000 multiplications in a blink. Speed is not the question here; correctness is.

### Questions about the output

- How many lines? **`n + 1`:** 1 answer per trade, then the count.
- Is the count ever missing? No. If no trade passes, the last line is `0`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the sample above, with `L = 100` → `YES`, `NO`, `YES`, `NO`, `YES`, `YES`, `4`.

**Why this example?** It has a profit exactly equal to the limit (10 · 10 = 100), 1 just above it (110), a negative profit, a positive profit made of 2 negatives (-7 · -20 = 140), and a 0 made with the largest `b`. Every sign case appears once, and all the numbers are small enough to check in your head.

**Example 2:** `L = 1000000000000000000` (that is 10^18) and the trades `1000000000 1000000000`, `2000000000 1000000000`, `-2000000000 2000000000` and `100000 100000` → `YES`, `NO`, `YES`, `YES`, `3`.

**Why this example?** Every single number fits in an `int`, but every product here does not. 10^9 · 10^9 = 10^18 is exactly the limit, 2·10^9 · 10^9 = 2·10^18 is above it, and -2·10^9 · 2·10^9 = -4·10^18 is the smallest product the constraints allow. Even 100000 · 100000 = 10^10 does not fit in 32 bits.

**Example 3:** `L = 3999999996000000000` and the trades `1999999999 1999999999`, `-1999999999 -1999999999`, `1999999999 -1999999999` and `2000000000 1999999998` → `NO`, `NO`, `YES`, `YES`, `2`.

**Why this example?** 1999999999 · 1999999999 = 3999999996000000001. That is `L + 1`: above the limit by exactly 1. And 2000000000 · 1999999998 = 3999999996000000000, exactly `L`. The 2 products differ only in the last digit, so any method that is "almost exact" cannot tell them apart.

What did our hands do? For each trade we multiplied the 2 numbers exactly, with every digit, and kept the sign right. Then we compared with `L`. We never needed anything clever. We only needed every digit to be right.

Observations:

- The answer for a trade depends only on that trade and `L`. Each line is independent.
- The product needs 63 bits plus a sign in the worst case, and 64-bit integers have exactly that.
- The comparison must be exact. "Close to `L`" is not good enough, because a difference of 1 changes the answer.

### Brute force

Let's first write something we are sure is correct, without trusting any fixed-size type at all. We do the multiplication the school way, digit by digit, on the decimal strings of `|a|` and `|b|`, and then fix the sign.

```
for each trade (a, b):
    p = schoolbook product of the digits of |a| and |b|
    if a and b have different signs: p = -p
    print YES if p <= L else NO
print the number of YES
```

This is clearly correct: it is the multiplication you learned at school, and Python integers hold any size. It does about 10 · 10 = 100 small steps per trade, which is slow in Python but fine for the small tests. We keep it as an independent checker: if the 64-bit solution and the digit-by-digit solution agree on thousands of small tests, we trust the 64-bit one.

### Optimal

The plan is the definition itself, done in a type that is wide enough:

```
read n and L as 64-bit integers
yes = 0
for each trade:
    read a and b as 64-bit integers
    p = a * b              (a 64-bit multiply)
    if p <= L: print YES and add 1 to yes
    else:      print NO
print yes
```

Why is this correct? We only have to prove that `a * b` never overflows. The size of the product is `|a| · |b| ≤ 2·10^9 · 2·10^9 = 4·10^18`. The largest 64-bit value is 2^63 - 1 = 9223372036854775807, more than 9.2·10^18. So every product fits, and the 64-bit result is the exact product. The comparison of 2 exact 64-bit integers is exact. Each trade is O(1) work.

It looks too simple to go wrong. Let's look at how it goes wrong.

**Trap 1: the product is made in `int`.** A Java programmer reads the statement, sees "`a` and `b` fit in an `int`", and writes:

```
int a = Integer.parseInt(next());
int b = Integer.parseInt(next());
long p = a * b;
```

The variable `p` is a `long`, so it feels safe. **But this gives the wrong answer!** On Example 2 this program prints `YES` for the trade `2000000000 1000000000`. The rule of Java (and of C++) is that the type of `a * b` depends only on the types of `a` and `b`. Both are `int`, so the multiplication runs in 32 bits. The true product, 2·10^18, is cut to its lowest 32 bits, and that wrapped number, 1321730048, is what gets copied into the `long`. Then 1321730048 ≤ 10^18 is true, so the program says `YES`. The `long` on the left side comes too late: the damage is done before the value arrives.

The same happens in C++ with `int a, b; long long p = a * b;`. On our machine GCC also printed 1321730048. In C++ it is worse than a wrap: signed overflow is undefined behaviour, so the compiler may assume it never happens and produce anything. Built with `-fsanitize=undefined`, the program stops to say `runtime error: signed integer overflow: 2000000000 * 1000000000 cannot be represented in type 'int'`. Built with `-Wall -Wextra`, it said nothing at all: the compiler cannot know at compile time what you will read.

The fix is to widen 1 side before the multiplication, not after: `1LL * a * b` in C++, `(long) a * b` in Java. Careful with the brackets: `(long) (a * b)` widens after the multiply and is exactly as broken as before. Simplest of all: read `a` and `b` straight into `long long` / `long`, as our references do. Then there is no `int` left to overflow.

> **Note:** The size of the inputs does not decide the type; the size of the results does. Here every input fits in an `int`, and still almost every product does not. Before choosing a type, write down the largest value any expression can reach, not only the largest value you read.

**Trap 2: the product is made in `double`.** Someone else remembers that a `double` reaches about 1.8·10^308, so "it cannot overflow". They write `double p = (double) a * b;` and compare `p <= L`. **But this gives the wrong answer!** On Example 3 it prints `YES`, `YES`, `YES`, `YES`, `4` instead of `NO`, `NO`, `YES`, `YES`, `2`.

A `double` has a huge range but only 53 bits of precision: about 15 to 16 correct decimal digits. Our products have 19 digits. Near 4·10^18, 2 neighbouring `double` values are 512 apart. So 3999999996000000001 cannot be stored. It is rounded to the nearest value a `double` can hold, which is 3999999996000000000, exactly `L`. The comparison `p <= L` (where `L` is also turned into a `double`) then sees 2 equal numbers and says `YES`. The true answer is `NO`: the profit is 1 paisa over the limit.

You cannot fix this with an epsilon. An epsilon makes 2 close numbers count as equal, and here we need the opposite: we must see a difference of 1. The only fix is exact integer arithmetic. Keep `double` for things that are truly fractions, and even then compare with care.

**Trap 3: divide instead of multiply.** A third programmer has heard that you can avoid overflow by dividing: instead of `a * b <= L`, test `a <= L / b` (and treat `b = 0` on its own). **But this gives the wrong answer!** On Example 1 the trade `-7 -20` prints `YES`. Let's see why. `L / b = 100 / -20 = -5`, and `-7 <= -5` is true. But the profit is 140, above 100. Dividing both sides of an inequality by a negative number flips it, and the code does not flip it.

Even with `b > 0` there is a second problem. C++ and Java round integer division towards 0. For `L = -7` and `b = 2`, the real quotient is -3.5, and the code gets -3, which is rounding up, not down. Then `a = -3` passes the test `-3 <= -3`, while the real profit -6 is above -7. The division trick can be made correct with a floor division and a case for each sign of `b`, but that is 4 cases to get right, against 1 line of 64-bit multiplication that simply fits.

> **Note:** "Divide to avoid overflow" is a real technique, but use it only when the product truly does not fit in 64 bits. When it does fit, multiplying in 64 bits is shorter and has no sign cases.

**C++.** Read `a`, `b` and `L` as `long long`. `cin >> a` reads negative numbers without any extra work. The product `a * b` is then a 64-bit multiply. Build the output in 1 `string` and print it once, after `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`.

**Java.** Read with `BufferedReader` and `StringTokenizer`, parse with `Long.parseLong`, and multiply 2 `long`s. If you ever want Java to stop instead of wrapping, `Math.multiplyExact(a, b)` throws an exception on overflow. With 2 `int`s, on our machine it stopped with `java.lang.ArithmeticException: integer overflow`, which turns a silent wrong answer into a loud crash you can find.

**Python.** `int(a) * int(b)` is exact for any size. Python has no overflow trap here. The only trap left is the double one: `float(a) * b` would be rounded exactly like in C++.

**JavaScript.** A plain `number` is a `double`, so it has trap 2 built in: 1999999999 · 1999999999 would print as 3999999996000000000. Read the values as `BigInt` and compare 2 `BigInt`s.

**C.** `long long` with `%lld` in `scanf`, exactly like C++.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Are `a`, `b` and `L` 64-bit before the multiplication, not after it?
- Is the test `<=`, so that a profit equal to `L` prints `YES`?
- Is there no `double` anywhere on the path from input to answer?
- Is the count printed on its own last line, even when it is `0`?
- JavaScript: are the values `BigInt`?

[[code-tabs]]

The C++ code reads every number as `long long`, so `a * b` is a 64-bit multiply that always fits. It appends `YES` or `NO` to 1 output string and counts the `YES` lines. The Java code does the same with `long` and a `StringBuilder`. The Python code needs no care about types at all.

## Testing / Reflection

Let's run the code on sample 1 and watch each product meet the limit.

[[visual:limit-dry-run]]

Trade 1 is 10 · 10 = 100. It is equal to the limit, so it is `YES`, and the count is 1. Trade 2 is 11 · 10 = 110, above 100: `NO`. Trade 3 is -50 · 3 = -150, a loss, far below the limit: `YES`, count 2. Trade 4 is -7 · -20 = 140: 2 negatives make a positive, above 100, so `NO`. Trade 5 is 0 · 2000000000 = 0: `YES`, count 3. Trade 6 is -4 · -25 = 100, equal again: `YES`, count 4. The last line prints 4.

### How to catch it on your own machine

The `int` trap hides on small tests. Sample 1 passes with it. So test with the largest values on purpose: make a file with `1 0` and `65536 65536`. The true product is 4294967296, above 0, so the answer is `NO` and the count is `0`. With `int a, b` the product 65536 · 65536 = 2^32 wraps to exactly 0, and the program prints `YES`. Then build your C++ program with `g++ -fsanitize=undefined` and run the big tests: it names the line and the 2 numbers of the first overflow. In Java, a quick check is to replace `a * b` with `Math.multiplyExact(a, b)` while testing.

For the `double` trap, the test must hit the limit within a few units, as in Example 3. A random test almost never does that, which is why our tests include products of the form `L + 1`, `L + 2`, up to `L + 20`.

**Time complexity:** O(n). Each trade is 1 multiplication and 1 comparison.

**Space complexity:** O(1) besides the output. The trades are not stored; the output is O(n) characters.

Interesting observations:

- **The type of `a * b` is decided by `a` and `b`, not by the variable that receives it.** That single rule explains `long long p = a * b`.
- **A `double` trades precision for range.** It never overflows here, and it is still wrong, because it keeps only about 16 digits of a 19-digit number.
- **A trap needs the right test.** The `int` version fails on most big tests. The `double` version fails only when a product is within 512 of `L`. The division version fails only when a sign or a rounding matters. Each needs its own kind of test.

How we tested it:

- The digit-by-digit brute force checked every small test.
- Tests with `|a|, |b| ≥ 1.9·10^9` catch the `int` product.
- Tests with `L` just below a product, by 1 to 20, catch the `double` product.
- Tests with many negative `b` and a negative `L` catch the division trick.
- Edge tests use the corners: products of exactly `4·10^18` and `-4·10^18`, 46341 · 46341 just above 2147483647, and 65536 · 65536 that wraps to exactly 0.

Common mistakes:

- `long long p = a * b` with `int a, b` (or `long p = a * b` in Java).
- `(long) (a * b)` instead of `(long) a * b`.
- Comparing in `double`, or reading the numbers as `double` "to be safe".
- `a <= L / b` without handling negative `b` and the rounding of division.
- Using `<` instead of `<=`, which fails on a profit exactly equal to `L`.

Related problems in this chapter: `cents-not-floats` (money in integers instead of `double`) and `abs-of-minimum` (the 1 value whose size does not fit in its own type).

Interview follow-ups:

- **What if `|a|` and `|b|` can reach 10^10, so the product reaches 10^20?** Now it does not fit in 64 bits. In C++ use `__int128` for the product: `(__int128) a * b <= L`. In Java use `Math.multiplyHigh(a, b)` for the top 64 bits, or `BigInteger`. Or use the division trick, but correctly: for `b > 0` the test is `a <= floor(L / b)`, and for `b < 0` it flips to `a >= ceil(L / b)`.
- **What if we must also print the product?** The same 64-bit value prints directly; it is exact.
- **What if we only need to know whether the product overflows 64 bits?** In C++, `__builtin_mul_overflow(a, b, &p)` returns true on overflow. In Java, `Math.multiplyExact` throws.

**Revision card:** when 2 values can reach 10^5 or more, their product does not fit in `int`. Widen before multiplying: read into `long long` / `long`, or write `1LL * a * b` / `(long) a * b`. Never compare large integers in `double`: near 4·10^18, neighbouring doubles are 512 apart. Divide only when the product truly does not fit, and then handle the signs.

**Make the product in 64 bits before you compare it: the type of `a * b` is decided by `a` and `b`, not by the variable on the left.**
