## Problem

**Given `n` prices and a voucher value `T`, all written as text with up to 2 digits after the dot, count the pairs of 2 different items whose prices add up to exactly `T`.**

```
Input:
6 250.3
100.1 150.2 125.15 125.15 99.99 150.31

Output:
3
```

100.1 + 150.2 = 250.3. The 2 items at 125.15 also make 250.30. And 99.99 + 150.31 = 250.30. That is 3 pairs. No other pair adds up to exactly 250.30.

## Understand The Problem

Let's not jump to code. The task sounds like the most ordinary pair counting. The trap is hidden in 1 word: "exactly". Let's read the statement slowly and pull out every fact.

Break the statement into parts:

- **A pair is 2 different items.** We count pairs `(i, j)` with `i < j`. An item never pairs with itself, and the pair `(i, j)` is the same as `(j, i)`, so we count it once.
- **Equal prices are still different items.** 2 items at 125.15 form 1 pair if `T` is 250.30.
- **The same price can be written in many ways.** `10`, `10.0` and `10.00` are 1 price. `12.5` is 12 rupees 50 paise, the same as `12.50`, and not the same as `12.05`.
- **The sum must be exactly `T`.** Not "close to `T`". 1 paisa too much or too little does not count.
- **The output is 1 number.** If no pair matches, it is `0`.

The shape of the solution, before we know it:

```
read n, T and the prices as text -> turn each price into an exact number -> count the pairs that sum to T
```

> **Note:** This chapter is about language traps. The counting idea here is a standard 1 pass with a table of counts. Every tempting wrong solution in this problem gets the counting right and the numbers wrong.

### Questions about the input

- How many items? **Up to 10^5.** Trying every pair is about 5 · 10^9 checks, too slow for 1 second. We need about 1 step per item.
- How big is a price? **At most 9999.99 rupees, that is 999999 paise.** As whole paise, every price fits in an `int`, and so does `T`, at most 2000000 paise.
- How many pairs can there be? If all 10^5 prices are equal and `T` is twice that price, every pair matches: 10^5 · (10^5 - 1) / 2 = 4999950000 pairs. That is past 2147483647, so the count needs `long long` in C++ and `long` in Java.

- Can a single price be equal to `T` or bigger? **Yes.** Then its partner would cost 0 rupees or less, and no item costs that, so such an item is in no pair. Our code must not look up a negative or zero price.

### Questions about the output

- What do we print? **1 integer, the number of pairs.** No rupee sign and no decimals.
- Does the order of the 2 items matter? **No.** Item 1 with item 2 is the same pair as item 2 with item 1, so it is counted once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `T = 250.3`, prices `100.1 150.2 125.15 125.15 99.99 150.31` → `3`.

**Why this example?** The prices look harmless, but in binary floating point none of them is exact. We will see that a program with `double` finds only 1 of these 3 pairs. It also has 2 equal prices that form a pair.

**Example 2:** `T = 20`, prices `10 10.0 10.00 9.99 10.01` → `4`.

**Why this example?** 1 price written 3 ways. As text they are 3 different strings, but as money they are equal, and they give 3 pairs. It also has 2 near misses: 9.99 + 10 = 19.99 and 10 + 10.01 = 20.01, each 1 paisa away from `T`. They must not count.

**Example 3:** `T = 25`, prices `12.5 12.50 12.05 13` → `1`.

**Why this example?** It tests how we read 1 digit after the dot. `12.5` is 1250 paise. A program that reads "12" and "5" and glues them as 12 · 100 + 5 = 1205 confuses it with `12.05`.

What did our hands do? We did not think in rupees with a dot. We thought "250 rupees 30 paise" and added whole numbers in our head. Then for each item we asked: which price would complete it to `T`? And how many items so far have that price?

Observations:

- Money has a smallest unit, the paisa. In paise, every price is a whole number, and whole numbers add exactly.
- For a price `x`, the partner must cost exactly `T - x`. Only 1 value works.
- Counting is easy if we remember how many items of each price we have seen so far.

### Brute force

Let's first write something we are sure is correct. Turn each price into an exact value, and try every pair.

```
p = every price as an exact value (for example a Fraction in Python)
count = 0
for i in 0 .. n-1:
    for j in i+1 .. n-1:
        if p[i] + p[j] == T: count = count + 1
print count
```

This is clearly correct: it checks the definition for every pair, and the values are exact. But it makes about `n^2 / 2` checks. For `n = 10^5` that is 5 · 10^9, far too slow. We keep it as a checker for the small tests.

### Optimal

First, read every price as whole paise, straight from the text. The part before the dot is rupees, times 100. After the dot there are 0, 1 or 2 digits. 2 digits are the paise. 1 digit is tens of paise, so `.5` is 50, not 5. No digits means 0 paise.

```
paise("149.5")  = 149 * 100 + 50 = 14950
paise("149.05") = 149 * 100 + 5  = 14905
paise("149")    = 149 * 100      = 14900
```

Then walk the items once, from left to right:

```
cnt[p] = 0 for every p      (p is a price in paise, at most 999999)
ans = 0
for each item:
    x = paise(text of the item)
    need = T - x
    if 1 <= need <= 999999: ans = ans + cnt[need]
    cnt[x] = cnt[x] + 1
print ans
```

Why is this correct? Take any matching pair `(i, j)` with `i < j`. When the loop reaches item `j`, item `i` has already been counted in `cnt`, and `need` is exactly the price of item `i`. So the pair adds 1 to `ans` at step `j`. It is counted only there: at step `i`, item `j` has not been seen yet. Item `j` is added to `cnt` only after its own lookup, so it never pairs with itself. So every pair is counted exactly once. Each step is O(1). Since paise are at most 999999, a plain array of 10^6 counters works; a hash map would work too.

Now the part this chapter is really about.

**The double trap.** Here is the tempting wrong turn. The prices have a dot, so a C++ programmer reads them with `double`. The counting is the same, with a hash map from price to count:

```
double target, x;
unordered_map<double, long long> cnt;
... ans += cnt[target - x] (if present); cnt[x]++;
```

Everything is the same as the right plan, except the type. **But this gives the wrong answer!** On sample 1 it prints `1`, not `3`.

Why? A `double` stores a number in binary. 0.1 has no exact binary form, just as 1/3 has no exact decimal form. So `100.1` is stored as the nearest binary number, a tiny bit off. The same happens to `150.2` and `250.3`. When the program computes `250.3 - 100.1`, the small errors do not cancel. On our machine the result was `150.20000000000002`, while the `double` read from the text "150.2" is a different number. The hash map looks for the exact bits, does not find them, and the pair is lost. The same happens with 99.99 + 150.31. Only the 2 equal prices 125.15 happened to work. The classic small case is the same story:

```
0.1 + 0.2       -> 0.30000000000000004   (C++, Java, Python and JavaScript all agree)
0.1 + 0.2 == 0.3 -> false
```

**The epsilon trap.** The usual fix for real numbers is to compare with a tolerance: `fabs(a - b) < EPS` in C++, `Math.abs(a - b) < EPS` in Java. A hash map cannot look up "close to", so the Java version sorts the prices and uses 2 binary searches for each item to count partners in the range `[T - x - EPS, T - x + EPS]`. That idea can be right. The danger is the size of `EPS`. A programmer thinks "prices have 2 decimals" and picks `EPS = 0.01`. On sample 2 that program prints `10` instead of `4`. The near misses 9.99 + 10 and 10 + 10.01 differ from `T` by about 0.01, which is inside the range, so they count as matches.

> **Note:** A tolerance must be far smaller than the smallest real difference, here 1 paisa = 0.01, and far bigger than the rounding error, here about 10^-12 for sums up to 20000. `1e-9` would work for these limits. `0.01` is as big as the step itself, so it lets wrong pairs in. When the values have a smallest unit, skip the guessing and use integers.

**The truncation trap.** Some people know they should use paise, but they convert through a `double`: `(long long)(stod(s) * 100)` in C++, or `(long) (Double.parseDouble(s) * 100)` in Java. On sample 1 this prints `2`. The `double` for 150.2, times 100, is 15019.999999999998, and the cast cuts off everything after the point, giving 15019 paise. The pair 100.1 + 150.2 is lost by 1 paisa. On our machine 0.29, 0.57, 1.15, 4.35, 8.2 and 19.99 all came out 1 paisa low the same way. Rounding instead of cutting, `llround(x * 100)` in C++ or `Math.round(x * 100)` in Java, gives 15020 and would work for these limits. But reading the text directly is simpler and leaves nothing to chance.

**The reading traps.** 2 more mistakes appear when people parse the text by hand. The first glues the digits after the dot as they are, so `12.5` becomes 12 · 100 + 5 = 1205, the same as `12.05`. Sample 3 catches it: 1 digit after the dot must be multiplied by 10. The second keeps the prices as strings and uses the string as the map key. Then `10`, `10.0` and `10.00` are 3 different keys, and sample 2 loses 3 pairs. In Java, comparing those strings with `==` is even worse, because `==` compares references, not text.

> **Note:** Java's `BigDecimal` is exact, but its `equals` also compares the scale. On our machine `new BigDecimal("10.0").equals(new BigDecimal("10.00"))` was `false`, while `compareTo` returned `0`. If you use `BigDecimal` for money, compare with `compareTo`, or call `stripTrailingZeros()` before you use it as a key.

**The count trap.** The last trap is not about decimals at all. The prices are small, so `int ans` feels natural. With 100000 equal prices, the right answer is 4999950000. A Java `int` wraps around, and our wrong version printed 704982704. In C++ signed overflow is undefined behaviour, so do not rely on any value. Keep `ans` in `long long` or `long`.

**C++.** Read each price into a `std::string` with `cin >> s` after the fast I/O lines, and parse it with a small loop: digits before the dot into `whole`, digits after the dot into `frac`, and `frac *= 10` when there was only 1 digit. `vector<int> cnt(1000000)` holds the counts. `ans` is `long long`.

**Java.** Read tokens with `BufferedReader` and `StringTokenizer`, and parse each token with `charAt` in the same way. `int[] cnt = new int[1000000]` and `long ans`. Never `Double.parseDouble` for the prices.

**Python.** Python's `float` is the same IEEE double, with the same `0.1 + 0.2` problem. The reference splits each token at the dot with `partition`. `fractions.Fraction("150.2")` and `decimal.Decimal("150.2")` are exact too, and the brute force uses `Fraction`, but they are slower.

**JavaScript.** `Number` is also a double. The reference parses the text into paise. The answer is at most 4999950000, below 2^53, so a plain `Number` holds it exactly.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is there no `double`, `float` or `stod` anywhere near a price?
- Does 1 digit after the dot become tens of paise?
- Is the partner checked inside the range 1 to 999999 before we index `cnt`?
- Do we look up the partner before we count the current item, so an item never pairs with itself?
- Is `ans` a `long long` (C++) or `long` (Java)?

[[code-tabs]]

The C++ code parses each token with a short `paise` function, then adds `cnt[need]` and counts `x`. The Java code is the same with `charAt`. The Python version keeps the text `s` of each item, so you can see in the dry run how the text turns into paise.

## Testing / Reflection

Let's run the code on sample 1 and watch the count grow.

[[visual:voucher-dry-run]]

`T` is 250.3, that is 25030 paise. Item 1 is `100.1`, 10010 paise. It needs 15020 paise, and nothing has been seen yet, so 0 pairs. Item 2 is `150.2`, 15020 paise. It needs 10010, and 1 earlier item costs that: 1 pair. Item 3 is `125.15`, 12515 paise. It needs 12515, and none is seen yet. Item 4 is the 2nd `125.15`. It needs 12515, and item 3 costs that: 2 pairs. Item 5 is `99.99`, 9999 paise, and needs 15031, not seen yet. Item 6 is `150.31`, 15031 paise. It needs 9999, and item 5 costs that: 3 pairs. We print 3.

### How to see it on your own machine

The default printing hides the error. In C++, `cout << 250.3 - 100.1` shows `150.2`, because `cout` prints only 6 significant digits. Ask for 17 digits and the truth comes out:

```
cout << setprecision(17) << 250.3 - 100.1 << '\n';   // 150.20000000000002
System.out.println(250.3 - 100.1);                   // Java prints 150.20000000000002
```

Java's `println` of a `double` already prints enough digits to tell 2 doubles apart, so the error shows at once. Python's `print` does the same. Whenever 2 values "look equal" but `==` says no, print them with 17 significant digits before you suspect anything else.

**Time complexity:** O(n + P), where P = 10^6 is the size of the count array. Each item costs a few character steps to parse and O(1) to count. With a hash map instead of the array it is O(n) on average.

**Space complexity:** O(P) for the array of counts, about 4 MB of `int`s.

Interesting observations:

- **Most decimal fractions are not exact in binary.** 0.5 and 0.25 are exact; 0.1, 0.2 and 150.2 are not. The error is tiny, but `==` and hash lookups see it.
- **An epsilon has a size, and the size matters.** Too small misses true matches; as big as the data's step lets false matches in.
- **Converting through a double can still be wrong.** `x * 100` is computed in binary first, and a cast cuts down to the integer below.
- **The text already holds the exact value.** Reading the digits ourselves is both the simplest and the safest way.

How we tested it:

- The brute force, with exact `Fraction` values, checked every small test.
- Prices like 0.1, 0.2 and 100.1 that break `double` sums appear in the samples, in edge tests and in a whole family of generated tests.
- Prices like 0.29, 8.2 and 19.99 catch the truncating cast.
- Tests with many prices 1 paisa around `T / 2` catch a large epsilon.
- Every test mixes the ways of writing a price, such as `8.2`, `8.20` and `10.0`.
- 100000 equal prices give 4999950000 pairs and catch an `int` count.
- 1 large test has no matching pair at all.

Common mistakes:

- Reading prices as `double` and comparing sums with `==`.
- Choosing an epsilon as large as 0.01.
- Converting with `(long long)(x * 100)`, which cuts down instead of rounding.
- Reading `12.5` as 1205 paise.
- Using the price text as a map key, so `10` and `10.0` differ.
- Keeping the pair count in an `int`.

Related problems in this chapter: `cents-not-floats` (more money arithmetic done safely in integers) and `product-limit-check` (where the danger is an `int` that overflows rather than a `double` that rounds).

Interview follow-ups:

- **What if prices can be as large as 10^9 rupees?** Then paise reach 10^11, past `int`, and an array of that size is impossible. Use `long long` paise and a hash map (`unordered_map<long long, int>`, `HashMap<Long, Integer>`), or sort the paise and count with 2 pointers.
- **What if we must count pairs whose sum is at most `T`?** Sort the prices in paise. Put 1 pointer at each end. If the 2 ends fit, every item between them pairs with the left one, so add `right - left` and move left; otherwise move right. That is O(n log n), and still all in integers.
- **What if prices have up to 3 decimals?** Use thousandths instead of paise: multiply the rupees by 1000 and pad the digits after the dot to 3. The rule "1 smallest unit, all integers" stays the same.

**Revision card:** money with a fixed number of decimals is an integer in disguise. Read the text straight into paise (rupees · 100 + paise, 1 digit after the dot meaning tens), never through `double`. Then count pairs in 1 pass with `ans += cnt[T - x]; cnt[x]++`, and keep `ans` in 64 bits. If you must use doubles, the epsilon has to be far smaller than the data's step.

**When the values have a smallest unit, count in that unit: integers add exactly, doubles only nearly.**
