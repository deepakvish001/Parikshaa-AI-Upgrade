## Problem

**Rank `n` clubs by win ratio `w / g`, the higher ratio first, compared exactly. For the same ratio, more games first. For the same ratio and games, the name in dictionary order. Print the names.**

```
Input:
5
mumbai 7 10
delhi 3 4
pune 14 20
agra 0 2
surat 3 4

Output:
delhi
surat
pune
mumbai
agra
```

delhi and surat both won 3 of 4 games, a ratio of 0.75, the best in the table. They also played the same number of games, so the name decides: delhi first. pune won 14 of 20 and mumbai won 7 of 10. Both ratios are exactly 0.7, so the games decide, and pune, with 20 games, goes first. agra won 0 of 2 and is last.

## Understand The Problem

Let's not jump to code. Sorting is one library call. The work is the **comparator**: given 2 clubs, which one goes higher? And this time the first level is not a plain number but a **fraction**. The word "exactly" in the statement is the whole difficulty.

Break the statement into parts:

- **A club is 3 values:** a name, its wins `w` and its games `g`.
- **Level 1 is the ratio `w / g`, high first.** It is a fraction, not an integer. 7 / 10 and 14 / 20 are the same ratio, even though no value matches.
- **Level 2 is the games `g`, high first.** It only matters when the ratios are exactly equal.
- **Level 3 is the name, in dictionary order.** It only matters when ratio and games are both equal.
- **Names are all different**, so the 3 levels decide every pair, and the table is unique.

Why a ratio at all, and not just the wins? A club that played 1000 games will usually have more wins than a club that played 10, even if it loses most of them. The ratio puts clubs of every size on the same scale. The games level then rewards the bigger record when 2 ratios are exactly the same: 14 wins in 20 games is the same ratio as 7 in 10, but it is the stronger evidence, so it ranks higher. The name is only there to make the table unique.

The shape of the solution, before we know it:

```
read n clubs -> sort with 1 comparator: ratio (exact), then games, then name -> print the names
```

> **Note:** "Compared exactly" is a strong hint. It says the obvious tool, a floating-point division, is not good enough here. When a statement says that, ask yourself how to compare without dividing.

### Questions about the input

- How many clubs? **From 1 to 3 · 10^4.**
- How big are `w` and `g`? **`g` from 1 to 10^9, `w` from 0 to `g`.** Each fits in a 32-bit `int`.
- Can `g` be 0? **No.** Every ratio is defined. A club with `w = 0` has ratio 0, and 0 / 1 and 0 / 5 are the **same** ratio.
- What about the product of a `w` and a `g`? Up to 10^9 · 10^9 = 10^18. That does not fit in an `int` (about 2.1 · 10^9) but fits in a 64-bit `long long` or `long` (about 9.2 · 10^18). This number is the key to the whole problem.

### Questions about the output

- How many lines? **`n`**, 1 name per line.
- Is the order unique? **Yes**, because the names are all different.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's rank a few small tables by hand.

**Example 1:** `mumbai 7 10`, `delhi 3 4`, `pune 14 20`, `agra 0 2`, `surat 3 4` → `delhi surat pune mumbai agra`.

**Why this example?** It uses all 3 levels. The ratios 0.75, 0.7 and 0 split the clubs. delhi and surat tie in ratio and in games, so the name decides. pune and mumbai tie in ratio but not in games, so the games decide, more first. And pune's ratio, 14 / 20, does not look like mumbai's 7 / 10 at all: you must reduce or cross-multiply to see they are equal.

**Example 2:** `x 1 1`, `y 1000000000 1000000000`, `z 0 1` → `y x z`.

**Why this example?** x and y both won every game, so their ratios are both exactly 1. The games decide, and y, with 10^9 games, goes first. It also has the largest possible values: 10^9 · 1 and 1 · 10^9 are the cross products we will compare, so the code must handle 10^9-sized numbers without trouble.

**Example 3:** `kites 478319535 987890107`, `eagles 476244493 983604450` → `eagles kites`.

**Why this example?** The 2 ratios are 0.48418293857861... for both, as far as a calculator shows. They are **not** equal: eagles' ratio is bigger by exactly 1 / (983604450 · 987890107), about 10^-18. So eagles goes first, even though kites played more games. This is the test that tells exact solutions apart from approximate ones.

How did we compare 7 / 10 and 14 / 20 by hand? School gives us 2 ways. Reduce both fractions: 14 / 20 = 7 / 10. Or cross-multiply: 7 · 20 = 140 and 14 · 10 = 140, equal. The second way needs no division at all, and it works for any 2 fractions with positive denominators.

Observations:

- Level 1 compares 2 fractions. Fractions can be compared exactly with 2 multiplications.
- The products are up to 10^18, so they need 64-bit integers.
- After level 1, the other 2 levels are ordinary integer and string comparisons.

### Brute force

The plain way uses exact fractions and selection sort. Python's `fractions.Fraction` stores a ratio exactly as a reduced pair of integers, and compares 2 fractions exactly.

```
clubs = [(name, Fraction(w, g), g) for each club]
while clubs are left:
    best = the club with the highest Fraction; on a tie the most games; then the smallest name
    print best's name and remove it
```

This is clearly correct: the fractions are exact, and the selection follows the 3 rules one by one.

It needs about n · (n − 1) / 2 comparisons, about 4.5 · 10^8 for n = 3 · 10^4, each with fraction arithmetic. Far too slow, but good for checking small tests. It also checks our comparator in an independent way: it never cross-multiplies by hand.

### Optimal

**Comparing 2 fractions without dividing.** Take 2 clubs `a` and `b`. We want to know if

```
w_a / g_a  >  w_b / g_b
```

Multiply both sides by `g_a · g_b`. Both games are at least 1, so `g_a · g_b` is positive, and multiplying an inequality by a positive number keeps its direction. We get

```
w_a * g_b  >  w_b * g_a
```

The same holds for `<` and for `=`. So comparing the 2 **products** tells us exactly how the 2 ratios compare, and the products are whole numbers. No rounding can happen.

Let's check on Example 1: pune against mumbai. 14 · 10 = 140, and 7 · 20 = 140. Equal products, so equal ratios, and level 2 decides. delhi against pune: 3 · 20 = 60 and 14 · 4 = 56. 60 > 56, so delhi's ratio is bigger, which matches 0.75 > 0.7.

Now the hard one, Example 3. For eagles against kites, the 2 products are:

- eagles' wins times kites' games: 476244493 · 987890107 = 470477223147930751.
- kites' wins times eagles' games: 478319535 · 983604450 = 470477223147930750.

The first is bigger by exactly 1. So eagles' ratio is bigger, and eagles goes first. Both numbers are about 4.7 · 10^17, inside 64 bits, and the comparison of 2 integers sees a difference of 1 as clearly as any other. That is the whole point of cross-multiplying.

**Do the products fit?** Each product is a `w` times a `g`, at most 10^9 · 10^9 = 10^18. A signed 64-bit integer holds up to 9223372036854775807, about 9.2 · 10^18. So they fit, with room to spare. But they do not fit in 32 bits, so the values must be 64-bit **before** they are multiplied.

**C++: a lambda with 3 strict levels.**

```cpp
sort(teams.begin(), teams.end(), [](const Team& a, const Team& b) {
    long long left = a.w * b.g, right = b.w * a.g;
    if (left != right) return left > right;   // better ratio first
    if (a.g != b.g) return a.g > b.g;         // same ratio: more games first
    return a.name < b.name;                   // then the name
});
```

The `Team` struct stores `w` and `g` as `long long`, so `a.w * b.g` is a 64-bit product. Level 1 uses `>`, because the higher ratio goes first. Level 2 uses `>` too: more games first. Level 3 uses `<` on strings, which is dictionary order. The struct is taken by `const` reference, so the name string is not copied for each comparison.

**Why is this comparator correct?** `std::sort` needs a **strict weak ordering**. That has a precise meaning, and it is worth checking each part once:

1. **Irreflexive:** `comp(a, a)` is false. For `a` against itself, `left == right`, `a.g == a.g`, and `a.name < a.name` is false. So the result is false.
2. **Asymmetric:** if `comp(a, b)` is true, `comp(b, a)` is false. At the first level where `a` and `b` differ, `comp(a, b)` uses `>` or `<`, and swapping `a` and `b` swaps the 2 sides, which turns a true strict comparison into a false one.
3. **Transitive:** if `a` goes before `b` and `b` before `c`, then `a` goes before `c`. Our comparator is exactly the dictionary order of the triple (ratio, games, name), where ratio and games go "high first" and name goes "low first". Each level is a real order, the ratios because they are numbers and cross-multiplying compares them exactly. Dictionary order of triples built from real orders is a real order.
4. **"Equal" is consistent:** 2 clubs are "equal" when neither goes before the other. Here that only happens when ratio, games and name are all the same, which means the same club. So the order is in fact a **total** order: every pair of different clubs is decided.

Part 3 is where exactness matters. With doubles, "equal" would sometimes mean "close", and closeness is not transitive. Club A can be "equal" to B, and B "equal" to C, while A is clearly above C. Then the 4 rules break, and the sort's result is not defined.

**Java: `Long.compare` with the sides chosen for each level.**

```java
record Team(String name, long w, long g) {}

Arrays.sort(teams, (a, b) -> {
    int c = Long.compare(b.w() * a.g(), a.w() * b.g());   // sides swapped: high ratio first
    if (c != 0) return c;
    if (a.g() != b.g()) return Long.compare(b.g(), a.g());  // more games first
    return a.name().compareTo(b.name());
});
```

The record fields are `long`, so the products are 64-bit. `Long.compare(x, y)` returns a negative number when `x < y`. We want `a` first, a negative result, when `a`'s ratio is **bigger**, that is when `a.w · b.g > b.w · a.g`. So we pass the 2 products with the sides swapped: `Long.compare(b.w * a.g, a.w * b.g)`. It is negative exactly when `b.w · a.g < a.w · b.g`, which is what we want. The games use the same trick: `Long.compare(b.g(), a.g())` puts more games first. The name uses `compareTo`, which is dictionary order.

Why is this comparator correct? It returns a negative number exactly when `a` must go first, a positive one exactly when `b` must go first, and 0 only for a club compared with itself. `compare(a, b)` and `compare(b, a)` always have opposite signs, because each level is a `Long.compare` or `compareTo` with its 2 arguments swapped. That is what `Arrays.sort` needs.

**Python and JavaScript.** Python's `sort` takes a key, so the reference wraps a comparator with `functools.cmp_to_key`. The comparator `before(a, b)` does the same 3 levels. Python integers never overflow, so `a[1] * b[2]` is always exact. JavaScript's `Number` is exact only up to 2^53, about 9 · 10^15. The products reach 10^18, so the reference reads `w` and `g` as `BigInt` and compares `BigInt` products.

**Could we use a key instead?** A key would have to turn each ratio into 1 value that sorts correctly. Doubles are not exact enough, as we will see. A reduced fraction `(w / d, g / d)` with `d = gcd(w, g)` is exact, and it is good for checking equality, but 2 reduced fractions still need cross-multiplying to be **ordered**. So for ordering, a comparator is the natural tool here, and this is exactly the kind of problem comparators exist for.

### The tempting wrong turns

**Wrong turn 1: compare `w / g` as doubles.**

```cpp
double ra = (double)a.w / a.g, rb = (double)b.w / b.g;
if (ra != rb) return ra > rb;
```

It is short, and it passes most tests. **But this gives the wrong answer!** Look at Example 3. In doubles, both 476244493 / 983604450 and 478319535 / 987890107 come out as 0.48418293857861255. The comparator sees equal ratios, falls through to level 2, and puts kites first because kites played more games. The true order is eagles first.

Why does this happen? The true gap between the 2 ratios is `|w_a · g_b − w_b · g_a| / (g_a · g_b)`. The top part is a whole number. If the ratios differ, it is at least 1. Here it is exactly 1, and the bottom is about 9.7 · 10^17, so the gap is about 1.03 · 10^-18. A double has 53 bits of precision. Near 0.48 the gap between 2 neighbouring doubles is 2^-54, about 5.6 · 10^-17. That is about 50 times bigger than the gap between our ratios. So both divisions round to the same double, and the information is lost before the comparator even looks at it.

How likely is this in real tests? With small games, like 3 / 4 and 7 / 10, doubles are fine, because the gaps between different ratios are large. The danger grows with the games: once `g_a · g_b` is more than about 10^16, 2 different ratios can share a double. Our limits allow `g` up to 10^9, so such pairs exist, and the tests include many of them.

> **Note:** Comparing fractions? Cross-multiply in integers. Check that the 2 products fit in your type: here at most 10^18, inside 64 bits.

**Wrong turn 2: `<=` in the C++ comparator.** Someone thinks: "if the ratios are equal it does not matter which goes first", and writes `return left >= right;` for level 1, or `<=` somewhere else. Now `comp(a, a)` is **true**, which breaks rule 1 of a strict weak ordering. The C++ standard says the behaviour of `std::sort` is then **undefined**.

What actually goes wrong? `std::sort` is a quicksort with an insertion sort at the end. To be fast, its inner loops skip bounds checks. A loop like "move left while the element is smaller than the pivot" relies on the fact that the pivot is not smaller than itself, so the loop must stop at the pivot at the latest. With `<=`, "smaller or equal" is true for the pivot too, so on an array with many equal elements the loop can walk past the start or the end of the array. It may then read memory that is not part of the vector, give a wrong order, or crash with a segmentation fault. It depends on the compiler, the input and luck. Since the result is not predictable, we do not use it as a test case, but you must never write it.

Equal items do not need `<=`. With `<`, equal items are "neither before nor after", and the sort is free to put them in any order. That is exactly the meaning we want.

**Wrong turn 3: forget the games level.** The ratio is compared exactly, but for equal ratios the comparator goes straight to the name. In Example 1 that puts mumbai before pune, because `mumbai < pune`. The statement says pune first, because 20 games beat 10. Every level of the statement must appear in the comparator, in the right order.

**Wrong turn 4: subtract and cast in Java.** A habit from small numbers: `return (int) (b.w * a.g - a.w * b.g);`. The products are `long` and correct. The difference is also correct as a `long`, up to about 10^18 in size. But the cast to `int` keeps only the low 32 bits. A difference of 4294967297 becomes 1, and a difference of 2147483648 becomes −2147483648. The sign is now random, the order comes out wrong, and on big inputs Java's sort may even throw "Comparison method violates its general contract!". The fix is to never return a difference: return `Long.compare` of the 2 products.

**Wrong turn 5: `int` fields.** With `int w, g`, the product `a.w * b.g` is computed in 32 bits and overflows before anything else happens, in C++ and in Java alike. In C++ signed overflow is undefined behaviour; in Java it wraps around silently. Either way, store the values as `long long` or `long`, or cast 1 factor first: `(long long) a.w * b.g`.

## Writing The Solution

If the comparator is right, the code is short. Sanity checks first:

- Are `w` and `g` stored as `long long` (C++) or `long` (Java) **before** multiplying?
- Does level 1 compare `w_a · g_b` with `w_b · g_a`, with the higher ratio first?
- Does level 2 put **more** games first, and does level 3 use dictionary order on the names?
- Does every C++ level use a strict `>` or `<`, never `>=` or `<=`?
- Does the Java comparator return `Long.compare` or `compareTo`, never a difference?
- In JavaScript, are the products `BigInt`?
- Is the input read fast, and the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: read each club into a struct or record with 64-bit numbers, 1 sort with the 3-level comparator, print the names. In C++, the reader is a small `fread` parser; in Java, `BufferedReader` and `StringTokenizer`. The C reference uses a `struct` with `long long` fields and a `qsort` compare function with the same 3 levels, returning −1 or 1 from comparisons and `strcmp` for the name.

> **Note:** `cmp_to_key` calls a Python function for every comparison. For 3 · 10^4 clubs that is about 4.5 · 10^5 calls, well under a second, inside the 3000 ms limit.

## Testing / Reflection

Let's run the code on 4 clubs: `hawks 3 4`, `bulls 6 8`, `lions 2 3` and `owls 0 5`. We watch each club being read, the sort, and the table.

[[visual:standings-dry-run]]

hawks and bulls both have ratio 3 / 4: the cross products are 3 · 8 = 24 and 6 · 4 = 24, equal. bulls played 8 games and hawks 4, so bulls goes first. lions has 2 / 3: against hawks, 2 · 4 = 8 and 3 · 3 = 9, so lions is lower. owls has 0, the lowest. The table is bulls, hawks, lions, owls.

**Time complexity:** O(n log n) comparisons for the sort, about 4.5 · 10^5 for n = 3 · 10^4. Each comparison is 2 multiplications and at most 3 comparisons, O(1), since names have at most 8 letters. Reading and printing are O(n).

**Space complexity:** O(n) for the clubs and the output.

Interesting observations:

- **A fraction is 2 integers.** Keep it that way. Dividing turns 2 exact numbers into 1 approximate number.
- **Cross-multiplying needs positive denominators.** If a denominator could be negative or 0, multiplying would flip or destroy the inequality. Here `g ≥ 1`, so it is safe.
- **A comparator has rules.** Irreflexive, asymmetric, transitive. `<=` breaks the first, and inexact equality breaks the third.
- **Every level, in order.** The ratio alone does not rank the table; the games and the name are part of the rule.

How we tested it:

- The brute force, exact `Fraction`s and selection, checked every small test.
- The "near" tests are pairs of clubs whose ratios differ by exactly 1 / (g_a · g_b) with games near 10^9. The lower ratio always has more games, so a double comparator, which sees them as equal, falls to the games level and puts them in the wrong order.
- The "equal" tests give many clubs the same ratio in different sizes, like 3 / 7, 6 / 14 and 3000 / 7000, so the games level and the name level decide most pairs. These catch a missing games level.
- The "big" tests have `w` and `g` close to 10^9, so the differences of cross products are huge. These catch the subtract-and-cast comparator.
- The "ends" tests use only ratios 0 and 1, where many clubs tie on ratio and on games, so the name level decides.
- Boundary tests use `g = 1` and `g = 10^9`, `w = 0` and `w = g`.

How do we build a pair whose ratios differ by exactly 1 / (g_a · g_b)? We need `w_a · g_b − w_b · g_a = 1`. Pick 2 game counts `g_a < g_b` near 10^9 that share no common factor. Then `g_b` has an inverse modulo `g_a`: a number `w_a` with `w_a · g_b` leaving remainder 1 when divided by `g_a`. Python gives it as `pow(g_b, -1, g_a)`, and the extended Euclid method gives it in any language. Then `w_b = (w_a · g_b − 1) / g_a` is a whole number, and the 2 clubs `(w_a, g_a)` and `(w_b, g_b)` are as close as 2 ratios with these games can be. The generator keeps the pairs where `w_b ≤ g_b`, so both clubs are valid. Pairs like this are called neighbours in a Farey sequence, and they are the hardest inputs for any comparison that is not exact.

We also ran every wrong solution on the tests and checked that each fails with the verdict we expect. The double comparator fails on the near tests. The missing games level fails on the equal and ends tests and on sample 1. The subtract-and-cast comparator fails on the big and random tests.

Common mistakes:

- Dividing `w / g` as `double`, or worse, as integers (`7 / 10` is 0 in integer division).
- Writing `>=` or `<=` in a C++ comparator.
- Forgetting the games level, or putting fewer games first.
- Returning a difference from a Java comparator.
- Multiplying 2 `int` values.
- Forgetting `BigInt` in JavaScript.
- Multiplying the wrong pairs: `w_a · g_a` against `w_b · g_b` compares nothing useful. Each club's wins go with the **other** club's games.
- Reading the ratio the wrong way round, `g / w`, which also divides by 0 for a club with no wins.

Related problems in this chapter: `weighted-job-order` (an exchange argument that leads to the same cross-multiplied comparison) and `team-stable-groups` (several sort levels and the rules about ties).

Interview follow-ups:

- **What if `w` and `g` can be up to 10^18?** The products reach 10^36. In C++ compare them as `__int128`, which holds about 1.7 · 10^38. In Java use `Math.multiplyHigh` together with the low product, or `BigInteger`.
- **What if `g` can be 0?** Then the ratio is not defined, and the statement must say where such clubs go, for example at the bottom. Handle that as a separate level before cross-multiplying, because multiplying by 0 makes every comparison look equal.
- **What if 2 clubs should share a rank when their ratio and games are equal?** Sort as before, then walk the table: a club gets a new rank only when its ratio or games differ from the club above, checked by cross-multiplying again.
- **What if you want the top 10 only?** Use `partial_sort` in C++ with the same comparator, or a heap of size 10.
- **Why not just add a tiny epsilon to the double comparison?** An epsilon makes "equal" mean "close", which is not transitive, and it still fails for ratios closer than the epsilon. Exact integers have no such limit.

**Revision card:** 1 comparator: `w_a · g_b` vs `w_b · g_a` in `long long` / `long`, higher first; then more games; then name; strict `>` and `<` only, `Long.compare` in Java, `BigInt` in JavaScript; O(n log n); never doubles, never `<=`, never `(int)` of a difference.

**Compare fractions by cross-multiplying in 64-bit integers, and keep every level of the comparator strict.**
