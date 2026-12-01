## Problem

**A shop ledger has `n` money entries written as decimal text. Answer `q` questions exactly: the total of entries `l` to `r`, or how many balances were exactly `x`.**

```
Input:
5 6
0.1
0.2
-0.3
12.5
-0.05
1 1 3
2 0.3
2 0
1 5 5
1 4 5
1 2 5

Output:
0.00
1
1
-0.05
12.45
12.35
```

The balance starts at 0. After the 5 entries it is 0.10, 0.30, 0.00, 12.50 and 12.45. Entries 1 to 3 add up to 0.1 + 0.2 - 0.3, which is exactly 0, so we print 0.00. The balance 0.30 was seen 1 time, after entry 2. The balance 0 was seen 1 time, after entry 3. Entry 5 alone is -0.05. Entries 4 to 5 give 12.45, and entries 2 to 5 give 12.35.

The idea is simple: running totals and a count of equal values. The danger is the money itself. Amounts like 0.1 and 0.29 look harmless, but the usual way to hold them, a `double`, cannot store them exactly. This problem sits in the chapter on language traps because almost every tempting solution goes wrong on 1 of them: a float compare, a float-to-integer cast, an `int` overflow, a lost minus sign, or the way C++ and Java divide negative numbers.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **An entry is text, not a number.** It may be `1250`, `12.5`, `12.05`, `7.0` or `-0.75`. The point is optional, and there are 1 or 2 digits after it.
- **`12.5` means 12 rupees 50 paise.** 1 digit after the point is tens of paise, not single paise.
- **The balance after entry `i`** is the sum of entries 1 to `i`. There are `n` balances, 1 after each entry. The opening 0 is not one of them.
- **A question `1 l r`** asks for the sum of entries `l` to `r`, printed with exactly 2 decimals.
- **A question `2 x`** asks how many of the `n` balances are exactly `x`. Exactly means to the last paisa.

The shape of the solution, before we know it:

```
read the text -> turn each amount into whole paise -> running totals -> count the balances -> answer each question fast -> print all answers at once
```

> **Note:** Rupees with 2 decimals are really a whole number of paise. 12.5 rupees is 1250 paise. -0.05 rupees is -5 paise. Whole numbers add, subtract and compare exactly. So the plan is to never hold money as a fraction at all.

### Questions about the input

- How many entries and questions? **From 1 to 10^5 each.** If each question walks all entries, that is up to 10^10 steps. Too slow.
- How big is 1 amount? **Up to 10^12 rupees**, that is 10^14 paise. A 32-bit `int` holds only up to 2147483647, which is about 2.1 · 10^7 rupees in paise. So paise need 64 bits: `long long` in C++, `long` in Java.
- How big is a balance? The sum of all `|a|` is at most 10^15 rupees, so every balance and every total is at most 10^17 paise in size. That fits in 64 bits, which go up to about 9.2 · 10^18.
- How big is `x`? Up to 10^15 rupees, written like an amount.
- Can an amount be 0? **Yes,** written `0`, `0.0` or `0.00`. A minus sign is only on a nonzero amount, so there is no `-0` in the input.

### Questions about the output

- How is a total printed? A minus sign if it is negative, then the rupees, a point and exactly 2 digits. A zero total is `0.00`, never `-0.00`.
- Is the answer unique? **Yes.** Each answer is 1 number in 1 fixed format.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers 0.00, 1, 1, -0.05, 12.45 and 12.35.

**Why this example?** It holds the most famous float trap of all. In a `double`, 0.1 + 0.2 is 0.30000000000000004, not 0.3. So a program that keeps the balance in a `double` and asks `balance == 0.3` gets false, and prints 0 for the question `2 0.3`. The same happens for `2 0`: 0.1 + 0.2 - 0.3 in a `double` is 5.551115123125783e-17, not 0. The sample also has 2 small refunds, -0.3 and -0.05, whose whole part is 0. They test how we read the minus sign.

**Example 2:**

```
4 5
1000000000000
-0.29
-999999999999.71
1.15
1 1 1
1 1 2
2 0
1 4 4
2 1.15
```

The answers are 1000000000000.00, 999999999999.71, 1, 1.15 and 1.

**Why this example?** The first amount is 10^12 rupees, the largest allowed. In paise it is 10^14, which does not fit in an `int`. The amounts -0.29 and 1.15 look innocent, but in a `double`, 0.29 · 100 is 28.999999999999996 and 1.15 · 100 is 114.99999999999999. A program that converts with a plain cast to an integer gets 28 and 114 paise. Then the balances never come back to exactly 0 and 1.15, and the count questions print 0.

**Example 3:**

```
10 3
0.1
0.1
0.10
0.1
0.1
0.1
0.1
0.1
0.1
0.10
2 1
2 0.3
1 1 10
```

The answers are 1, 1 and 1.00.

**Why this example?** Ten times 0.1 is 1 on paper. In a `double`, adding 0.1 ten times gives 0.9999999999999999. So a `double` program says the balance 1 was never seen. It also shows that `0.1` and `0.10` are the same amount: our parser must give 10 paise for both.

What do we notice?

- **The sums are easy, the numbers are not.** The algorithm is running totals. The hard part is to get every amount into the program exactly.
- **Paise make everything exact.** If each amount becomes a whole number of paise, then sums, differences and equality checks are exact integer operations.
- **A count of equal balances is a counting problem.** Each balance `pre[i]` is 1 integer. A hash map from balance to count answers `2 x` in 1 lookup.
- **Printing is the reverse of parsing.** We turn paise back into rupees text, and the sign needs care there too.

But first let's build a slow solution that we fully trust.

### Brute force

Use exact numbers, and for each question look at the entries again.

```
for each question:
    if type 1: total = 0; for i from l to r: total = total + amount[i]; print total
    if type 2: bal = 0; count = 0; for i from 1 to n: bal = bal + amount[i]; if bal == x: count = count + 1; print count
```

In our checker we write it in Python with `Fraction`, which stores 12.5 as the exact fraction 25/2. Nothing is rounded. A total is then multiplied by 100 to get paise and printed.

Why is it correct? It applies the definition from the statement directly, with exact arithmetic.

How fast is it? A count question always walks all `n` entries, and a total can walk all `n` too. With `n = q = 10^5`, that is up to 10^10 steps. We wrote the same scan in C++ with `long long` paise and ran it on our test with 90000 entries and 10^5 count questions. It took about 4 seconds on our machine. The limit is 1 second. So the brute force is only our checker for small tests.

### Optimal

We fix the 2 halves separately: first the numbers, then the speed.

**Step 1: text to paise, by hand.** Read the token as text, not as a `double`. Then:

1. If the first character is `-`, remember the sign and move past it. Do this first, before anything else.
2. Read the digits before the point. This is the whole rupees, call it `w`.
3. If there is a point, read the 1 or 2 digits after it. If there is only 1 digit, add a 0 at the end: `5` becomes `50`. If there is no point, the paise part is `00`. Call it `c`.
4. The value is `w · 100 + c`, with the sign put back.

Let's run it on the tricky ones:

- `12.5`: `w = 12`, the 1 digit `5` becomes `50`, so 12 · 100 + 50 = 1250 paise.
- `12.05`: `w = 12`, `c = 05 = 5`, so 1205 paise.
- `7`, `7.0` and `7.00`: all give 700 paise.
- `-0.05`: the sign is read first, then `w = 0`, `c = 5`, value 5, with the sign -5 paise.
- `-999999999999.71`: -99999999999971 paise. It needs 64 bits.

The digit loop is the same idea as reading an integer by hand: `v = v * 10 + digit`. In fact, our C++ and Java references read the whole rupees and the paise digits into the same `v`, and then multiply by 10 once or twice if fewer than 2 digits came after the point. `12.5` gives `v = 125`, then `v = 1250`.

**Step 2: running totals.** Build `pre` of size `n + 1`:

- `pre[0] = 0`
- `pre[i] = pre[i - 1] + paise of entry i`

`pre[i]` is exactly the balance after entry `i`. The total of entries `l` to `r` is `pre[r] - pre[l - 1]`.

For Example 1 the entries are 10, 20, -30, 1250 and -5 paise. So `pre` is `0 10 30 0 1250 1245`.

- `1 1 3`: `pre[3] - pre[0] = 0 - 0 = 0`, printed as `0.00`.
- `1 5 5`: `pre[5] - pre[4] = 1245 - 1250 = -5`, printed as `-0.05`.
- `1 4 5`: `pre[5] - pre[3] = 1245 - 0 = 1245`, printed as `12.45`.
- `1 2 5`: `pre[5] - pre[1] = 1245 - 10 = 1235`, printed as `12.35`.

**Step 3: count the balances.** Put `pre[1], ..., pre[n]` into a hash map from value to count. For Example 1 the map is `{10: 1, 30: 1, 0: 1, 1250: 1, 1245: 1}`. Note that `pre[0]` is left out: the opening 0 is not a balance after an entry.

- `2 0.3`: `x` is 30 paise. The map says 1.
- `2 0`: `x` is 0 paise. The map says 1, from `pre[3]`.

Instead of a hash map you can sort a copy of `pre[1..n]` and count `x` with 2 binary searches: `upper_bound(x) - lower_bound(x)` in C++. Our C++, Java and C references do that. It is deterministic, and nobody can build a test that makes it slow. Python uses a `dict`.

> **Note:** Integers compare exactly, so a hash map or `==` on paise is safe. A hash map with `double` keys is not: 0.30000000000000004 and 0.3 are 2 different keys, and the map does not know that you meant them to be equal.

**Step 4: paise back to text.** Take the sign first, then work with the absolute value:

```
sign = "-" if p < 0 else ""
a = |p|
print sign, a / 100, ".", a % 100 with 2 digits
```

For `p = -5`: the sign is `-`, `a = 5`, `a / 100 = 0`, `a % 100 = 5` printed as `05`. The text is `-0.05`. For `p = 0`, the sign is empty, so we print `0.00`, never `-0.00`. `|p|` is at most 10^17, so taking it is safe. The well-known trap of `abs` on the smallest 64-bit value cannot happen here.

Let's also run Example 2. The entries in paise are 100000000000000, -29, -99999999999971 and 115.

- `pre` is `0 100000000000000 99999999999971 0 115`.
- `1 1 1`: 100000000000000 paise, printed `1000000000000.00`.
- `1 1 2`: 99999999999971 paise, printed `999999999999.71`.
- `2 0`: the balance 0 appears 1 time, after entry 3.
- `1 4 4`: 115 paise, printed `1.15`.
- `2 1.15`: the balance 115 appears 1 time.

All correct, with no rounding anywhere.

**Why is it correct?** Each amount with at most 2 decimals is exactly `w · 100 + c` paise, and our parser computes exactly that, with the sign. Integer addition is exact, so `pre[i]` is exactly the balance after entry `i`. Then `pre[r] - pre[l - 1]` is exactly the sum of entries `l` to `r`. The map counts each `pre[i]` once, so a lookup of `x` gives exactly the number of balances equal to `x`. Printing reverses the parse with no rounding.

**How fast is it?** Parsing is O(total length of the input). Building `pre` is O(n). Filling the map is O(n), or sorting is O(n log n). Each question is O(1) for a total and O(1) or O(log n) for a count. In total O(n log n + q log n) with sorting, a few million steps. Our C++ reference ran in about 20 ms on the largest test, and the Python one in about 0.1 seconds.

### The tempting wrong turns

Now the main part of this problem: the ways it goes wrong. Each one is a real program we ran on our tests.

**Wrong turn 1: keep the rupees in a `double`.** It is the most natural code: `pre[i] = pre[i - 1] + stod(t)`, print with `%.2f`, and count with a `map<double, int>`.

**But this gives the wrong answer!** On Example 1, the questions `2 0.3` and `2 0` print 0 and 0 instead of 1 and 1. The reason is binary. A `double` stores a number as a binary fraction. 0.1 in binary is 0.000110011001100... repeating forever, so it is cut off and stored slightly wrong. 0.2 and 0.3 too. The 3 small errors do not cancel, so 0.1 + 0.2 lands 1 step above the stored 0.3. Equality fails.

It gets worse at the top of the range. A `double` has 53 bits of precision, about 15 to 16 decimal digits in total. Near 10^15 rupees, all 16 digits are used before the point. The gap between 2 neighbouring doubles there is 0.125. So `1e15 + 0.07` prints as 1000000000000000.12 with `%.2f`. On our big test with 1000 amounts near 10^12, the first question asks for entries 989 to 999, and it printed 998987473119.03 instead of 998987473119.09: the running totals there are huge, and their rounding errors already reach the paise.

And there is a strange case: on the entries 1, -1.01 and 0.01, the total of all 3 in a `double` is -8.6736173798840355e-18. Printed with `%.2f`, that is `-0.00`. The judge wants `0.00`.

**Wrong turn 2: use an epsilon.** The lesson says: compare floats with a tolerance, `fabs(a - b) < 1e-9`. That fixes Example 1 and Example 3. But it cannot fix the big values. Near 10^15 the doubles themselves are 0.125 apart. 2 balances that differ by 1 paisa can be stored as the same double, and an epsilon cannot separate what the storage already merged. An epsilon also does not fix the printing. We tried it: with `fabs(b - x) < 1e-9`, all 3 samples pass, but on our test with 1000 amounts near 10^12 and only count questions, 22442 of the 50000 answers were wrong. The lesson's other habit is the right one here: prefer integers.

**Wrong turn 3: parse with a `double`, then cast to paise.** `long long p = (long long)(stod(t) * 100);` looks clever: the double is only used for 1 moment.

**But this gives the wrong answer!** A cast to an integer cuts off the fraction, toward 0. 0.29 · 100 in a `double` is 28.999999999999996, and the cast gives 28. 1.15 · 100 is 114.99999999999999, which gives 114. On Example 2 this program prints 999999999999.72, 0, 1.14 and 0 instead of 999999999999.71, 1, 1.15 and 1. The fix inside this idea is `llround(stod(t) * 100)` in C++ or `Math.round(Double.parseDouble(t) * 100)` in Java: rounding to the nearest integer. For amounts up to 10^12 rupees, the error of the double is far below half a paisa, so rounding is correct here. But parsing the text by hand is simpler to trust and needs no argument at all.

**Wrong turn 4: paise in an `int`.** The parser is exact, but `v` and `pre` are `int`. 10^12 rupees is 10^14 paise, far above 2147483647. On Example 2 the first total prints 2764472.32 instead of 1000000000000.00. The smallest amount that breaks an `int` is 21474836.48 rupees, which is 2^31 paise, 1 more than an `int` holds. One of our tests has exactly that amount.

**Wrong turn 5: the sign from the whole part.** A common parser splits at the point: `whole = stoll("-0")`, `frac = 50`, and then `whole * 100 + (whole < 0 ? -frac : frac)`.

**But this gives the wrong answer!** `stoll("-0")` is just 0, and 0 is not negative. So `-0.50` becomes +50 paise. The minus sign was on the text, not on the number 0. On Example 1 this program reads -0.3 as +0.30 and -0.05 as +0.05, and prints 0.60, 1, 0, 0.05, 12.55 and 13.05. The fix is the order in our parser: read the sign from the text first, then the digits, then apply the sign to the whole value. The same trap exists in Java with `Long.parseLong("-0")`, which is 0.

**Wrong turn 6: print with `p / 100` and `p % 100`.** Suppose the paise are right, and the Java code prints `p / 100 + "." + String.format("%02d", Math.abs(p % 100))`.

**But this gives the wrong answer!** In both C++ and Java, integer division rounds toward 0. So -5 / 100 is 0, not -1, and -5 % 100 is -5: the remainder keeps the sign of `p`. The program prints `0` for the rupees, then `05`, and the minus sign is gone: `0.05` instead of `-0.05`. For -105 it would print `-1.05`, which is right, so this bug only shows for totals between -1 and 0 rupees. Java's `Math.floorDiv(-5, 100)` is -1 and `Math.floorMod(-5, 100)` is 95, which gives `-1.95`: also wrong. The safe way is the 1 we use: print the sign, then divide the absolute value.

**Wrong turn 7: answer each question by walking the entries.** This is the brute force in C++. It is exact, but it needs up to 10^10 steps and gets TLE.

> **Note:** Each of these 7 programs passes some tests. Wrong turn 4 passes every test with small amounts. Wrong turn 5 passes every test without a refund below 1 rupee. Wrong turn 6 passes every test without a total between -1 and 0 rupees. A test set must hit each trap on purpose, and so must your own tests before you submit.

### The safe forms in C++ and Java

**Parsing.** Read each amount as a string (`cin >> t` in C++, a token from a `BufferedReader` or a byte reader in Java) and parse it with the 4 steps above into a `long long` or `long`. If you prefer a library in Java, `new BigDecimal(t).movePointRight(2).longValueExact()` is exact: for `"12.5"` it gives 1250, and for `"-0.50"` it gives -50. It is slower than a hand parser, but fine for 10^5 amounts.

**Totals.** `vector<long long> pre(n + 1)` in C++ and `long[] pre = new long[n + 1]` in Java. Never `int`, never `double`.

**Counting.** In C++, `unordered_map<long long, int>` or a sorted `vector<long long>` with `equal_range`. In Java, `HashMap<Long, Integer>`, or a sorted `long[]` with 2 hand-written lower bounds. With a `HashMap<Long, Integer>`, compare counts with `.equals` or unbox them, never with `==` on 2 `Integer` objects: that compares references, and it only works by luck for values from -128 to 127.

**Printing.** In C++:

```cpp
long long a = p < 0 ? -p : p;
printf("%s%lld.%02lld\n", p < 0 ? "-" : "", a / 100, a % 100);
```

In Java, append `'-'` if `p < 0`, then `a / 100`, `'.'`, and the 2 digits of `a % 100`. Our Java reference appends `a % 100 / 10` and `a % 10` as 2 single digits, so no `String.format` is needed.

**JavaScript.** A `Number` is a `double`, so it has the same problems, and above 2^53 ≈ 9 · 10^15 it cannot even hold every integer. Our JavaScript reference keeps paise as `BigInt`. A `Map` with `BigInt` keys compares them by value, so it counts the balances correctly.

> **Note:** Java's `StreamTokenizer` turns every number into a `double`. Here that would break the very first step, because `0.29` would arrive already rounded in binary. Read tokens as text when the input has decimals that must stay exact.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Is each amount read as text and parsed into 64-bit paise, with the sign read first?
- Does 1 digit after the point count as tens of paise?
- Is `pre` 64-bit, of size `n + 1`, with `pre[0] = 0`?
- Are only `pre[1]` to `pre[n]` counted as balances?
- Is a total printed as sign, `|p| / 100`, a point and 2 digits, so zero is `0.00`?
- Are the answers collected in 1 string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: read `n` and `q`, parse each amount into paise, build the running totals, sort a copy of the balances, then answer each question with 1 subtraction or 2 binary searches. C++ uses `equal_range`. Java writes a small `lowerBound` and calls it for `x` and `x + 1`. Python uses a `dict`. C does the same as Java with `qsort`. JavaScript uses `BigInt` and a `Map`.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the paise, the balances and the answers.

[[visual:paise-ledger-dry-run]]

The 5 entries become 10, 20, -30, 1250 and -5 paise, and the balance goes 10, 30, 0, 1250, 1245. Every question is then 1 subtraction or 1 lookup, on whole numbers.

**Time complexity:** O(n log n + q log n) with a sorted copy, or O(n + q) on average with a hash map, plus reading the input. The brute force needs O(q · n), up to 10^10 steps.

**Space complexity:** O(n) for `pre` and the balance counts.

Interesting observations:

- **Most decimal fractions have no exact binary form.** 0.5 and 0.25 do, because they are powers of 2. 0.1, 0.2, 0.3 and 0.29 do not. That is why money in a `double` is a trap and money in paise is not.
- **A cast to an integer rounds toward 0.** 28.999999999999996 becomes 28. If you must go from a double to an integer, round to the nearest with `llround` or `Math.round`.
- **Integer division and remainder also go toward 0 in C++ and Java.** -5 / 100 is 0 and -5 % 100 is -5. Handle the sign yourself when you print.
- **The sign belongs to the text.** `-0.50` has a whole part of 0, and 0 has no sign. Read the minus first.

How we tested it:

- The brute force, in Python with exact fractions, checked every small test.
- Example 1 and Example 3 catch `double` balances with `==`.
- A test with 0.29, 0.57, 1.15 and 4.35 catches the truncating cast.
- Tests with amounts near 10^12 rupees catch `int` paise and `double` totals, and a test with exactly 21474836.48 rupees sits 1 paisa above the `int` limit.
- Tests with `-0.5`, `-0.50` and many refunds below 1 rupee catch a lost sign.
- Tests with totals between -1 and 0 rupees catch the printing bug.
- A test where the total is exactly 0 after 1, -1.01 and 0.01 catches `-0.00`.
- Tests with 90000 entries and 10^5 count questions make the scan run out of time.

Common mistakes:

- Holding money in a `float` or `double`.
- Comparing doubles with `==`, or using them as map keys.
- Casting `0.29 * 100` to an integer.
- Keeping paise in an `int`.
- Reading `-0.50` as +50 paise.
- Reading `12.5` as 1205 paise.
- Printing `-0.05` as `0.05`, or a zero total as `-0.00`.
- Counting the opening balance 0 as 1 of the balances.

Related problems in this chapter: `epsilon-price-match` (prices that must sum to an exact target, where even a tolerance gives wrong counts) and `product-limit-check` (64-bit overflow without floats).

Interview follow-ups:

- **What if amounts had up to 4 decimals?** Use a smaller unit: 1/10000 of a rupee. Then 10^12 rupees is 10^16 units, and a total of 10^15 rupees is 10^19 units. That no longer fits in a signed 64-bit integer, so you would need `__int128` in C++ or `BigInteger` in Java, or a tighter promise on the total.
- **What if the answer must be a percentage, like 18% tax on a total?** Compute `total * 18` in paise and divide by 100 with an agreed rounding rule, all in integers. Write the rule down: round half up, half to even, or toward 0.
- **What if we also ask for the number of stretches `l..r` whose total is exactly 0?** That is the number of pairs `i < j` with `pre[i] == pre[j]`, counting `pre[0]` too. With the same hash map, add `count[pre[j]]` before you store each `pre[j]`. O(n).
- **Can a `double` ever be used for money?** For a quick estimate, yes. For anything that must match to the paisa, use integers, or a decimal type like Java's `BigDecimal`.
- **Why does `printf("%.2f")` not save the `double` version?** It rounds the stored binary value. If the stored value is already off by more than half a paisa, as it is near 10^15, or sits just below 0, the printed text is wrong too.

**Revision card:** parse text into 64-bit paise, sign first; `pre[i] = pre[i - 1] + paise`; total = `pre[r] - pre[l - 1]`; count balances in a hash map or a sorted copy; print sign, `|p| / 100`, `.`, 2 digits; no `double` anywhere; O(n log n + q log n).

**Money with 2 decimals is a whole number of paise: parse the text into a 64-bit integer, sign first, and every sum, compare and print becomes exact.**
