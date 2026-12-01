## Problem

**Tanker `i` has a salt level of a / b milligrams per litre. Print the tanker numbers from the lowest level to the highest, with equal levels in the order of their numbers.**

```
Input:
5
1 2
3 4
0 7
2 4
5 3

Output:
3 1 4 2 5
```

The levels are 1/2, 3/4, 0, 2/4 and 5/3. Tanker 3 carried no salt, so it is first. Tankers 1 and 4 have the same level, because 2/4 is just 1/2 written another way. Their numbers decide: 1 before 4. Then come 3/4 and 5/3.

## Understand The Problem

Let's not jump to a solution. This looks like "divide and sort", and that is exactly the trap. Let's read slowly and ask questions first.

> **Note:** In an interview, when a problem says "sort by a / b", ask at once: "how close can 2 different values be?" The answer decides whether floating point numbers are safe. Here they are not.

Break the statement into parts:

- **A tanker has 3 things: `a`, `b` and its number.** The output prints the number. The order depends on `a` and `b`. All 3 must travel together.
- **The level is a fraction, a / b.** It is not a whole number. 1/2 is 0.5 and 5/3 is 1.666…
- **Equal levels are possible.** 1/2 and 2/4 are the same level, even though the numbers differ.
- **Ties go by tanker number.** The smaller number comes first.

The shape of the solution, before we know it:

```
read n tankers -> sort them by a / b, ties by number -> print the numbers
```

### Questions about the input

- How many tankers? **From 1 to 10^5.**
- How big are `a` and `b`? **Up to 10^9.** Both fit in a 32-bit `int`, which goes up to 2147483647.
- Can `a` be 0? **Yes.** The level is then 0, the lowest possible.
- Can `b` be 0? **No.** b ≥ 1, so we never divide by zero, and every level exists.
- Can 2 tankers be equal? **Yes.** Both stay in the output.
- Can a level be above 1? **Yes.** a can be bigger than b. The highest level is 10^9 / 1 = 10^9.

### Questions about the output

- Is the order unique? **Yes.** Different levels are ordered by size, and equal levels by number.
- How close can 2 different levels be? Let's guess. With denominators near 10^9, levels can differ by about 1 / (10^9 · 10^9) = 10^-18. We will make this exact later. Keep this number in mind.

Now we know the danger. The values are tiny fractions apart. Let's find a way to compare them exactly.

## Coming Up With The Solution

Let's order a few small lists by hand.

**Example 1:** `1/2, 3/4, 0/7, 2/4, 5/3` → tankers `3 1 4 2 5`.

**Why this example?** It has a zero level, a tie between 2 ways of writing the same level, and a level above 1. Every rule of the statement is used once.

**Example 2:** `999999999/1000000000, 999999998/999999999, 1/1` → tankers `2 1 3`.

**Why this example?** The first 2 levels are almost the same. Both are about 0.999999999. Only exact arithmetic can tell which one is smaller.

**Example 3:** `1000000000/999999999, 1000000000/1000000000, 0/1000000000` → tankers `3 2 1`.

**Why this example?** All numbers are near the top of the range. Any product of 2 of them is about 10^18. This example checks the size of our types.

How do we compare 2 fractions by hand? At school we learned 2 ways. One is to turn them into decimals. The other is to bring them to a **common denominator**. Let's take 2/3 and 3/5. With the denominator 15, they become 10/15 and 9/15. Now we compare the tops: 10 > 9, so 2/3 > 3/5.

Look at where 10 and 9 came from. 10 = 2 · 5 and 9 = 3 · 3. We never needed the 15 at all. We only needed the 2 **cross products**.

Observations:

- To compare a / b with c / d, compare a · d with c · b.
- This uses only multiplication of whole numbers. Nothing is rounded.
- Equal levels give equal cross products. For 1/2 and 2/4: 1 · 4 = 4 and 2 · 2 = 4.

### Brute force

Let's first find a plainly correct method, without caring about speed. The place of a tanker on the ladder is the number of tankers that must come before it. So, for each tanker, we count those:

```
for each tanker i:
    count = 0
    for each other tanker j:
        if j comes before i:      # a_j * b_i < a_i * b_j, or equal and j < i
            count = count + 1
    the place of tanker i is count
```

Since every tanker has a different place, this fills the ladder exactly. It is correct, and it is easy to trust. But it compares every pair: about n · n = 10^10 comparisons for n = 10^5. That is far more than 1 second allows.

> **Note:** "Count how many come before me" is a useful idea in itself. It gives the rank of 1 item in O(n). It is only too slow when you do it for every item.

The brute force stays useful as a checker on small tests.

### Optimal

We need the library sort, which makes about n · log2(n) ≈ 1.7 · 10^6 comparisons for n = 10^5. For that, a tanker must become **1 value** that the sort can move and compare.

**The type.** A tanker is `a`, `b` and its number `id`. In C++ we write a `struct Frac`. In Java a `record Frac(long a, long b, int id)` fits: the data never changes after reading, and the record writes the constructor for us.

Why `long` and not `int` for `a` and `b`, when they fit in an `int`? Because of what we will do with them. Let's look at the compare rule first.

**The compare rule, and why it is correct.** We want to know if a / b < c / d. Both `b` and `d` are positive. Multiplying both sides of an inequality by a positive number keeps its direction. Multiply both sides by b · d:

```
a / b < c / d
a * d < c * b      (multiplied by b * d > 0)
```

So the levels compare exactly as the cross products do. The same holds for "equal": a / b = c / d exactly when a · d = c · b.

In C++ it becomes `operator<`:

```cpp
bool operator<(const Frac& o) const {
    long long left = a * o.b, right = o.a * b;
    if (left != right) return left < right;
    return id < o.id;          // equal levels: smaller number first
}
```

In Java it becomes `compareTo`, with `Long.compare` for the products and `Integer.compare` for the numbers.

**How big do the products get?** `a` and `d` are each at most 10^9. So a · d is at most 10^18. A signed 64-bit type holds up to 2^63 − 1 ≈ 9.2 · 10^18. So `long long` and `long` hold every product with room to spare. A 32-bit `int` does not. Its limit is about 2.1 · 10^9.

That answers the question about `long`. If the fields were `int`, then `a * o.b` would be computed in `int`, even if we stored the result in a `long`. In Java and C++ the type of a product is the type of its operands. Making the fields `long` makes every product 64-bit, with no casts to forget. In C++ the reference does the same with `long long` fields.

Let's check the rule on Example 2. Is 999999998/999999999 below 999999999/1000000000?

```
left  = 999999998 * 1000000000 = 999999998000000000
right = 999999999 * 999999999  = 999999998000000001
```

left < right by exactly 1. So tanker 2 is cleaner, just barely. The ladder starts 2, 1.

Let's also run the rule over Example 1, comparing tanker 1 (level 1/2) with each of the others:

```
tanker j   level   a_1 * b_j   a_j * b_1   result
   2        3/4    1 * 4 = 4   3 * 2 = 6   tanker 1 first
   3        0/7    1 * 7 = 7   0 * 2 = 0   tanker 3 first
   4        2/4    1 * 4 = 4   2 * 2 = 4   equal: tanker 1 first (1 < 4)
   5        5/3    1 * 3 = 3   5 * 2 = 10  tanker 1 first
```

Only tanker 3 comes before tanker 1, so tanker 1 is second on the ladder. That matches the expected output 3 1 4 2 5. Look at the third row: the cross products are equal, and only the tie rule decides.

Now the tempting wrong turn. Why not just divide? Store `double level = (double) a / b`, and sort by `level`. It is short, and on Example 1 it works. **But this gives the wrong answer!** On Example 2 both levels come out as the same `double`, 0.999999999. The sort sees a tie, puts the smaller number first, and prints `1 2 3`. The correct answer is `2 1 3`.

Why does the `double` lose? A `double` stores 53 binary digits of a number, about 16 decimal digits. Near 1, 2 neighbouring `double` values are about 1.1 · 10^-16 apart. Our 2 levels are about 10^-18 apart, 100 times closer than that. There is simply no `double` between them, so both round to the same one.

How close can 2 different levels be in this problem? If a / b ≠ c / d, then a · d ≠ c · b. They are whole numbers, so they differ by at least 1. Divide by b · d:

```
|a / b - c / d| = |a * d - c * b| / (b * d) >= 1 / (b * d) >= 1 / 10^18
```

So 2 levels can be as close as 10^-18, and Example 2 is that case. A `double` can't separate such levels. No choice of "epsilon" fixes it: an epsilon either merges different levels, or it is smaller than the rounding error.

**What about `long double` in C++?** With many compilers on a normal PC it keeps 64 binary digits, which is enough to separate levels 10^-18 apart near 1. But its size depends on the compiler and the machine; on some it is no bigger than a `double`. Code that is right only on some machines is not right. Cross products work everywhere, in every language.

> **Note:** If the inputs are whole numbers, keep the comparison in whole numbers. Cross multiplication is exact. Division is not.

There is a second wrong turn: integer division. In C++ and Java, `a / b` on whole numbers throws away the fraction. Then 1/2, 3/4 and 0/7 all become 0, and the sort can no longer tell them apart. On Example 1 the levels would be 0, 0, 0, 0 and 1, and the output would be `1 2 3 4 5`.

And a third: cross products in `int`. Take Example 3. The product 1000000000 · 1000000000 = 10^18. In 32 bits only the low 32 bits survive, so the result is some unrelated number, possibly negative. The sort then gets random answers to "which comes first?". On a big test Java may even throw `IllegalArgumentException: Comparison method violates its general contract!`.

**Equal levels and Java's `equals`.** Here is a good place to see the difference between "equal values" and "equal objects". Our `compareTo` says that `Frac(1, 2, 1)` and `Frac(2, 4, 4)` are equal levels: it returns a negative number only because the id 1 is smaller than 4. Without the id it would return 0. But `equals` of a record compares every field: 1 ≠ 2, so `equals` says false. And `==` on 2 objects asks something else again: "are these the same object in memory?". 2 separate `new Frac(...)` calls give 2 objects, so `==` is false even for identical fields. For sorting, only `compareTo` matters. For a `HashSet` or `HashMap`, `equals` and `hashCode` matter. Keep the 3 questions apart.

**Value or reference.** In C++, `vector<Frac>` stores each tanker inside the vector, 24 bytes each (8 + 8 + 4, plus 4 bytes of padding). `operator<` takes `const Frac& o`, so a comparison copies nothing. In Java, `Frac[]` stores references to separate objects, and the sort moves only the references.

**Ties.** Java's `Arrays.sort` on objects is stable, and the tankers are read in the order of their numbers. So in Java, equal levels would keep the right order even without the id in `compareTo`. C++'s `std::sort` is not stable. There the id in `operator<` is required. We write it in both languages, because the rule should say what we mean, not depend on how a sort happens to work inside.

**Python.** Python has no fixed-size integers, so the products never overflow. The reference keeps `A` and `B` in 2 lists and sorts the tanker indexes with a compare function, turned into a key by `functools.cmp_to_key`. The function does exactly what `operator<` does in C++. You could also sort by `fractions.Fraction(a, b)`, which is exact too, but it is slower, because every `Fraction` reduces itself with a gcd.

## Writing The Solution

The idea is ready. Sanity checks before the code:

- Do you compare **a · d with c · b**, not a / b with c / d?
- Are the products **64-bit**? In C++ and Java, make the fields `long long` / `long`. In JavaScript, use `BigInt`: 10^18 is far above 2^53.
- On equal products, does the **smaller number** come first?
- Does the output use the **original numbers**, 1-based, saved before the sort?
- Is the input read fast and the output built in 1 string?

[[code-tabs]]

The C++ and Java code is the same line by line. The only real choice is the type: `long long` in C++, `long` in Java, both for the fields, so that every product is 64-bit. C does the same with a `qsort` compare function that returns −1, 0 or 1. JavaScript turns `a` and `b` into `BigInt` once, when reading, so that the products in the compare function are exact.

> **Note:** Saving the original number inside the object is the usual trick when the answer is "print the indexes in sorted order". After the sort, every object still knows where it came from.

## Testing / Reflection

Let's run the code on 4 tankers with levels 3/5, 1/2, 2/3 and 2/4. We watch each comparison the sort makes, with its 2 cross products.

[[visual:ladder-dry-run]]

The sort compares 1/2 with 3/5: 1 · 5 = 5 and 3 · 2 = 6, so 1/2 is lower. It compares 2/3 with 1/2 and with 3/5 and finds it highest so far. Then 2/4 is compared with 2/3 and with 3/5, and it is lower than both. At last it meets 1/2: 2 · 2 = 4 and 1 · 4 = 4. That is a tie, so the smaller number, tanker 2, stays first. The ladder is 2 4 1 3.

**Time complexity:** O(n log n) for the sort, about 1.7 · 10^6 comparisons for n = 10^5. Each comparison is 2 multiplications, so it is O(1).

**Space complexity:** O(n) for the tankers and the output.

Interesting observations:

- **Exact beats fast-looking.** The division looks simpler, but the cross product is exact, and it is just as fast.
- **The gap between 2 values decides the type.** Levels 10^-18 apart need about 18 exact digits. A `double` has about 16.
- **The number travels with the data.** Because the id lives inside the object, the sort can move tankers freely, and at the end every tanker still knows its number.
- **"Fits in int" is about the inputs. "Fits in long" is about the products.** The inputs fit in 32 bits; the work needs 64.

How we tested it:

- The brute force, with exact Python products, checked every small test, with many equal levels.
- Tests with neighbours like 999999999/1000000000 and 999999998/999999999 catch the `double` compare.
- Tests with every number near 10^9 catch `int` products. Tests with levels below 1 catch integer division.
- 4 ways of writing 2/3, and a test where every level is 0, check the tie rule.

Common mistakes:

- Sorting by `(double) a / b`.
- Writing `a * d` with `int` fields, or with an `int` cast too late.
- Using integer division `a / b`.
- Forgetting to keep the original number in the object before sorting.

Related problems in this chapter: `edge-list-sort` (a type with a 3-level compare rule, and the overflow trap of subtracting) and `clock-time-sort` (a type that turns its fields into 1 number to compare).

Interview follow-ups:

- **What if `b` could be negative?** Then multiplying by b · d may flip the inequality. First make every denominator positive: if b < 0, change the signs of both `a` and `b`. Then the same rule works.
- **What if you must group equal levels, for example to count them?** Reduce each fraction with g = gcd(a, b): (a / g, b / g) is the same pair for every way of writing the same level. Then equal levels have equal fields, and a hash map can count them.
- **What if a and b could reach 10^18?** The products reach 10^36. Use `__int128` in C++, `Math.multiplyHigh` or `BigInteger` in Java, or plain integers in Python.
- **What if the ladder must go from the saltiest to the cleanest, with ties still by the smaller number?** Flip only the product test, `return left > right;`, and keep `id < o.id` as it is. Reversing the whole sorted list would be wrong: it would also reverse the ties.
- **What if you only need the k cleanest tankers?** Use a heap of size k with the same compare rule, in O(n log k). The type and its rule stay exactly the same.

**Revision card:** a / b < c / d exactly when a · d < c · b for positive b, d; products up to 10^18 need 64-bit; never divide, never use `double`; ties by the saved number.

**When 2 values can be 10^-18 apart, don't trust a decimal point. Multiply across, keep every digit, and the order is exact.**
