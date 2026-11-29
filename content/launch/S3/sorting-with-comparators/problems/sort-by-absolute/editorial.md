## Problem

**Sort `n` amounts by their size, the absolute value, from small to big. When a debit and a credit have the same size, the debit (the negative one) comes first. Print the amounts.**

```
Input:
6
4 -7 -4 0 7 2

Output:
0 2 -4 4 -7 7
```

The sizes are 4, 7, 4, 0, 7 and 2. So 0 comes first, then 2. Then 2 amounts have size 4: −4 and 4, and the negative one goes first. Then −7 and 7, again the negative one first.

## Understand The Problem

Sorting is one library call. The work is the **rule**, and 1 hidden number in it. Let's read slowly.

- **The first level is the size.** The size of −7 is 7, the size of 7 is 7, and the size of 0 is 0. A smaller size comes first, whatever the sign.
- **The second level is the sign.** If 2 amounts have the same size and different signs, the negative one comes first.
- **Equal amounts can repeat.** 2 copies of −5 sit next to each other. They look the same, so the output is still unique.
- **The amounts are 32-bit signed integers.** Every value is from −2147483648 to 2147483647. That is exactly the range of `int` in C++ and Java. And this range is not symmetric: there is −2147483648, but there is no +2147483648.

The shape of the solution:

```
read n integers -> sort by (size, then the negative one first) -> print
```

> **Note:** Whenever a problem uses the full `int` range, look at the smallest value, −2147483648, on its own. Its negative, its absolute value and its difference from a positive number all leave the `int` range.

### Questions about the input

- How many amounts? **From 1 to 5 · 10^4.**
- How big? **From −2147483648 to 2147483647**, the full `int` range.
- Can an amount be 0? **Yes.** Its size is 0, the smallest possible, so every 0 comes first. There is no −0 among integers, so 0 never needs the tie rule against itself.
- What is the largest size? **2147483648**, the size of −2147483648. It is 1 more than the largest `int`. So the size itself does not fit in an `int`; it needs `long long` in C++ or `long` in Java.

**Why is there no +2147483648?** An `int` has 32 bits, so it has 2^32 = 4294967296 different bit patterns. 1 pattern is 0. The others are split into 2^31 = 2147483648 negative numbers and only 2^31 − 1 = 2147483647 positive ones, because 0 takes 1 of the "non-negative" patterns. Negating a number in this system means "flip every bit and add 1". For −2147483648 the bits are 1 followed by 31 zeros. Flipped, they are 0 followed by 31 ones; adding 1 gives 1 followed by 31 zeros again. So the negative of −2147483648, in 32 bits, is −2147483648 itself. That is exactly what `abs` runs into.

### Questions about the output

- What do we print? **The `n` amounts on 1 line**, separated by spaces, in the new order.
- Is the order unique? **Yes.** 2 amounts that tie on both levels are the same number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's sort a few small lists by hand.

**Example 1:** `4 -7 -4 0 7 2` → `0 2 -4 4 -7 7`.

**Why this example?** It has 0, whose size is the smallest, and 2 pairs of the form x and −x. In the input, 4 comes before −4, so the input order would be wrong for that pair. The output must put −4 first.

**Example 2:** `5 -5 5 -5` → `-5 -5 5 5`.

**Why this example?** Every amount has size 5, so only the second level decides. There are repeats on both sides. The 2 copies of −5 come first, then the 2 copies of 5. A sort that keeps the input order for equal sizes would print 5 −5 5 −5.

**Example 3:** `2147483647 -2147483648 -2147483647` → `-2147483647 2147483647 -2147483648`.

**Why this example?** It has the 2 ends of the `int` range. −2147483647 and 2147483647 both have size 2147483647, and the negative one goes first. −2147483648 has size 2147483648, the biggest size, so it goes last. Code that takes the size inside an `int` gets this wrong, as we will see.

What did we do each time? For each amount we found its **size**, compared sizes, and on a tie took the negative one first. That is a 2-level rule, compared in **lexicographic order**: first the size, then the sign.

A neat observation makes the second level simpler. If 2 **different** amounts have the same size, they must be x and −x for some x > 0. And then −x < x. So "the negative one first" is the same as "the **smaller value** first". The whole rule is the pair **(size, value)**, both small first. For equal amounts both levels tie, which is fine.

Observations:

- The rule is the pair (|a|, a), compared level by level.
- The size must be computed in 64 bits, because |−2147483648| = 2147483648 does not fit in 32 bits.
- No level is turned around: both go "small first".

### Brute force

Selection sort with the rule written out: find the amount that should come first, print it, remove it, and repeat.

```
while amounts are left:
    best = the first amount left
    for each amount x left:
        if size(x) < size(best), or the sizes are equal and x < best:
            best = x
    print best and remove it
```

It is clearly correct, but it needs about n · (n − 1) / 2 comparisons: for n = 5 · 10^4 that is about 1.25 · 10^9. Far too slow, but a fine checker for small tests.

### Optimal

Library sort does about n · log2(n) comparisons. For n = 5 · 10^4, log2(n) is about 16, so that is about 8 · 10^5 comparisons.

**C++: a lambda with the size in `long long`.**

```cpp
sort(v.begin(), v.end(), [](int a, int b) {
    long long sa = llabs((long long)a), sb = llabs((long long)b);
    if (sa != sb) return sa < sb;
    return a < b;
});
```

First the value is turned into a `long long`, and only then its absolute value is taken. The order matters. `abs(a)` on an `int` that holds −2147483648 would need to produce 2147483648, which an `int` cannot hold. In C++ that is undefined behaviour: on most machines it quietly gives back −2147483648, a negative "size". With the cast first, `llabs` works on a 64-bit number and gives the true size 2147483648.

Let's walk the lambda on 2 pairs from Example 1. For 4 against −4: both sizes are 4, so the first `if` does not return. The last line returns 4 < −4, which is false: 4 does not go before −4. Asked the other way, −4 against 4, it returns −4 < 4, which is true. So −4 goes first. For −4 against 7: the sizes are 4 and 7, they differ, and 4 < 7, so −4 goes first, and the values are never looked at.

**Why is this a strict weak ordering?** Think of every amount as the pair (size, value). The lambda compares these pairs level by level, with `<` at each level, and moves to the second level only when the sizes are equal. No amount goes before itself, because both levels give `false` for equal numbers. It is transitive, because comparing a fixed list of numbers level by level works like dictionary order. And 2 amounts tie only when both size and value are equal, which means they are the same number. So `sort` can trust this lambda.

**Java: the same rule as a `Comparator`, with `long` sizes.**

```java
Arrays.sort(v, (a, b) -> {
    long sa = Math.abs((long) a), sb = Math.abs((long) b);
    if (sa != sb) return Long.compare(sa, sb);
    return Integer.compare(a, b);
});
```

Java defines what happens for the bad case, and it is still a trap: `Math.abs(Integer.MIN_VALUE)` returns `Integer.MIN_VALUE`, which is −2147483648. The size of the most negative amount comes out negative, so the comparator thinks it is the smallest size of all. Casting to `long` first, `Math.abs((long) a)`, gives 2147483648. The array is an `Integer[]` because Java's `Arrays.sort` takes a comparator only for arrays of objects, not for `int[]`.

> **Note:** In Java, `Math.abs(x)` for an `int` x is negative when x is `Integer.MIN_VALUE`. In C++, `abs(INT_MIN)` is undefined. In both languages, widen to 64 bits **before** taking the absolute value.

**What about the subtraction trap?** A common comparator is `return Math.abs(a) - Math.abs(b);`. If the amounts were only up to 10^9 in size, the difference of 2 sizes would be at most 10^9, which fits in an `int`, and that line would be safe. Here the sizes go up to 2147483648, so even `long` sizes subtracted and cast back to `int` could wrap around. For example, `(int) (sa - sb)` with sa = 2147483648 and sb = 0 is `(int) 2147483648`, which wraps to −2147483648. A negative result means "a goes first", so the biggest size would jump to the front. `Long.compare` and `Integer.compare` never subtract, so they never overflow. That is why we use them.

**Another way: 2 passes with a stable sort.** First sort all amounts by value, from small to big; now every negative amount stands before every positive one with the same size. Then sort again by size only, with a stable sort: `stable_sort` in C++, or Python's `sort`. A stable sort keeps equal sizes in the order they had, which is by value, so the negative one stays first. The result is the same as the pair (size, value). It costs 2 sorts instead of 1, but it shows what "stable" is good for: it lets an earlier order act as the tie rule.

**Python and JavaScript.** Python integers have no size limit, so `abs(-2147483648)` is 2147483648, and the key `(abs(value), value)` with `rows.sort()` is the whole solution. In JavaScript every number is a `double`, and all our values and sizes are far below 2^53, so `Math.abs` is exact and `sa - sb` is safe.

Let's check the rule on Example 3. The pairs are (2147483647, 2147483647), (2147483648, −2147483648) and (2147483647, −2147483647). The 2 pairs with size 2147483647 come first, and the smaller value, −2147483647, goes first among them. Then the pair with size 2147483648. The output is −2147483647 2147483647 −2147483648. Correct.

Now the tempting wrong turns.

The first wrong turn is to sort by size only. In Python, `vals.sort(key=abs)` looks complete. **But this gives the wrong answer!** Python's sort is stable, so amounts with equal sizes keep their input order. In Example 1 the pair 4, −4 comes out as 4 −4, and in Example 2 the output is 5 −5 5 −5. The statement says the negative one goes first, so the sign must be part of the key. In C++ plain `sort` is not even stable, so the order of such ties could be anything.

The second wrong turn is to write the tie rule backwards: `return a > b;` on equal sizes. It is easy to think "for equal sizes, the bigger one". That puts 4 before −4. Read the statement once more: the debit, the negative one, is first.

The third wrong turn is the `int` absolute value. In Java, `Integer.compare(Math.abs(a), Math.abs(b))` looks careful: no subtraction anywhere. But for −2147483648, `Math.abs` returns −2147483648. Follow it on Example 3. The 3 "sizes" it computes are 2147483647, −2147483648 and 2147483647. The middle one is negative, so it is smaller than every real size, even smaller than the size 0 of the amount 0. That code prints −2147483648 first, as if it were the smallest amount, and the output is wrong. The bug hides on every test that does not contain this 1 value, which is why our tests always include it.

## Writing The Solution

Sanity checks first:

- Is the size computed in 64 bits, with the cast **before** the absolute value?
- Are the levels **size, then value**, both small first?
- On equal sizes, does the negative one come first?
- In C++, does the lambda use `<` at both levels, never `<=`?
- In Java, do you compare with `Long.compare` and `Integer.compare`, never by subtracting?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java solutions match: read the integers, sort with a 2-level rule whose first level is a 64-bit size, and print. The C++ reader handles the minus sign by hand. In Java the values live in an `Integer[]`, so `Arrays.sort` can take a comparator. The C solution reads every value into a `long long`, so the size is always safe, and its `qsort` compare function returns −1, 0 or 1 at each level.

## Testing / Reflection

Let's run the code on 5 amounts: `-3 2 3 -1 0`. We watch each pair (size, value) being made, the sort, and the output.

[[visual:absolute-dry-run]]

The pairs are (3, −3), (2, 2), (3, 3), (1, −1) and (0, 0). Sorted: (0, 0), (1, −1), (2, 2), (3, −3), (3, 3). So the output is 0 −1 2 −3 3. The 2 amounts with size 3 are ordered by value, which puts the negative one first.

**Time complexity:** O(n log n) comparisons for the sort, about 8 · 10^5 for n = 5 · 10^4, each O(1). Reading and printing are O(n).

**Space complexity:** O(n) for the values and the output.

Interesting observations:

- **"Negative first" is just "smaller value first".** For different amounts with the same size, the negative one is always the smaller one, so the key (size, value) says it all.
- **The `int` range is not symmetric.** It has 1 more negative number than positive numbers, so the size of −2147483648 has no `int` to live in.
- **No subtraction, no cast after the fact.** Widen first, then take the absolute value, then compare.
- **A stable sort can carry a tie rule.** Sorting by value and then stable sorting by size gives the same order, because the second sort keeps what the first one decided.

How we tested it:

- The brute force, a selection sort with the rule written out, checked every small test.
- Tests made of pairs x and −x, often with the positive one first in the input, catch a size-only sort and a backwards tie rule.
- Tests that always contain −2147483648, next to 2147483647 and −2147483647, catch an `int` absolute value.
- Tests full of zeros and ±1 check the smallest sizes.

Common mistakes:

- Sorting by size only and trusting the input order for ties.
- Putting the positive one first on a tie.
- Taking `abs` of an `int` that can be −2147483648.
- Returning `Math.abs(a) - Math.abs(b)` from a Java comparator.
- Using `int[]` with a comparator in Java, which does not compile; use `Integer[]`.

Related problems in this chapter: `parity-then-value` (another 2-level key where the first level is computed from the value) and `sort-heights-desc` (a single key that goes from big to small).

Interview follow-ups:

- **Can you sort with a single number as the key?** Yes. Map a to 2 · |a| − 1 if a < 0, and to 2 · |a| if a ≥ 0, computed in 64 bits. Then −4 → 7, 4 → 8, −7 → 13, 7 → 14, 0 → 0. Sorting by this 1 key gives exactly our order, and it never ties for different amounts.
- **Why does that single key work?** Sizes are whole numbers, so 2 different sizes s < t give keys at most 2s and at least 2t − 1, and 2s < 2t − 1 because t ≥ s + 1. So the size still decides first. For the same size s > 0, the negative one gets 2s − 1 and the positive one 2s, so the negative one comes first.
- **What if the positive one should come first on a tie?** Change only the second level to `a > b` in C++, or `Integer.compare(b, a)` in Java. In Python use the key `(abs(value), -value)`.
- **What if you need the k amounts closest to 0?** Use `partial_sort` or `nth_element` with the same comparator in C++, or a heap of size k, in about O(n log k).
- **What if the amounts can be any 64-bit value?** Then the size of the smallest `long long` does not fit in 64 bits either. Compare sizes without computing them: for 2 negative numbers, the smaller one has the bigger size; mixed signs can be compared as `a` against `−b` using unsigned arithmetic, or with Python and its unlimited integers.

**Revision card:** key (|a|, a), with |a| computed in 64 bits after widening; equal sizes then put the negative one first automatically. Compare with `<`, `Long.compare` and `Integer.compare`, never by subtracting, and never take `abs` of an `int` that can be −2147483648.

**Widen before you take an absolute value, and let the pair (size, value) carry the whole rule.**
