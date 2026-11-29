## Problem

**Sort `n` ticket numbers by their digit sum, smallest first; numbers with the same digit sum go from the smaller number to the bigger one. Print them.**

```
Input:
6
91 1000 23 5 110 14

Output:
1000 110 5 14 23 91
```

The digit sums are 10 for 91, 1 for 1000, 5 for 23, 5 for 5, 2 for 110 and 5 for 14. So 1000 (sum 1) is first and 110 (sum 2) is next. Then 3 numbers share the sum 5: 5, 14 and 23, from small to big. 91 (sum 10) is last.

## Understand The Problem

Sorting is one library call. Our job is to give it the right **rule**. Let's read the rule slowly.

- **Each number has a hidden key: its digit sum.** For 507 the key is 5 + 0 + 7 = 12. The key is not in the input. We work it out from the number.
- **The rule has 2 levels.** First the digit sum, small first. Only when the sums are equal, the number itself, small first.
- **We print the numbers, not the keys.** The key only decides the order.
- **Numbers can repeat.** If 7 appears twice, both copies are printed, next to each other. Equal numbers look the same, so the output is still unique.

The shape of the solution:

```
read n numbers -> work out each digit sum -> sort by (digit sum, number) -> print the numbers
```

> **Note:** When a sort key is computed from the item, ask 2 questions before coding: how big can the item be, and how much work is 1 key? Here the item is up to 10^18 and 1 key is at most 19 digit steps.

### Questions about the input

- How many numbers? **From 1 to 4 · 10^4.**
- How big? **From 0 to 10^18.** That is the real trap. The largest 32-bit `int` is 2,147,483,647, about 2 · 10^9. A number like 10^18 needs 64 bits: `long long` in C++, `long` in Java. It is still below 2^63, about 9.2 · 10^18, so a signed 64-bit type is enough.
- How big is a digit sum? The largest is for 999,999,999,999,999,999: 18 nines, so 18 · 9 = 162. The smallest is 0, for the number 0. 10^18 itself has digit sum 1. A small `int` holds every key.
- Leading zeros? **No.** Every number is written in the usual way.

### Questions about the output

- What do we print? **The `n` numbers on 1 line**, separated by spaces, in the sorted order.
- Is the order unique? **Yes.** 2 numbers that tie on both levels are equal, so swapping them changes nothing you can see.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's sort a few small lists by hand.

**Example 1:** `91 1000 23 5 110 14` → `1000 110 5 14 23 91`.

**Why this example?** The numbers with the smallest digit sums are not the smallest numbers: 1000 comes first and 5 comes third. It also has a group of 3 with the same sum, 5, given in the input as 23, 5, 14. They must come out as 5, 14, 23, so the input order is not the tie rule.

**Example 2:** `19 100000000000000009 109 28` → `19 28 109 100000000000000009`.

**Why this example?** All 4 numbers have digit sum 10, so only the second level decides. As numbers, 19 < 28 < 109 < 100000000000000009. As text, "100000000000000009" < "109" < "19" < "28", because text is compared letter by letter. This example catches code that breaks ties by comparing strings. The big number is also far above 2^32.

**Example 3:** `1000000000000000000 0 999999999999999999` → `0 1000000000000000000 999999999999999999`.

**Why this example?** It has the extremes. 0 has digit sum 0. 10^18, the biggest allowed number, has digit sum 1. 999,999,999,999,999,999 is smaller than 10^18 but has the biggest digit sum, 162, so it comes last. Code that reads 32-bit numbers breaks here.

**How often do ties happen?** Very often, and we can prove it. A key is a whole number from 0 to 162, so there are only 163 different keys. Put 4 · 10^4 numbers into 163 boxes, 1 box per key. If every box held at most 245 numbers, the boxes would hold at most 163 · 245 = 39,935 numbers, which is fewer than 4 · 10^4. So on a full-size test, at least 1 key is shared by at least 246 numbers. Ties are not a corner case here; they are the normal case, and the second level does real work.

What did we do by hand each time? For each number we **first worked out its digit sum**, and then compared pairs: smaller sum first; on a tie, smaller number first. That is the pair (digit sum, number), compared level by level, in **lexicographic order**.

Observations:

- The sort needs a rule for 2 numbers `a` and `b`. The rule is: compare `digitSum(a)` with `digitSum(b)`, then `a` with `b`.
- Both levels go "small first", so a pair `(digitSum, value)` with its built-in order is exactly our rule.
- The key costs a little work. The question is **when** to do that work: once per number, or inside every comparison.

### Brute force

The plain way is selection sort: find the number that should come first, print it, remove it, and repeat.

```
while numbers are left:
    best = the first number left
    for each number x left:
        if (digitSum(x), x) < (digitSum(best), best):
            best = x
    print best and remove it
```

It is clearly correct. But it needs about n · (n − 1) / 2 comparisons, and this version works out 2 digit sums in every one. For n = 4 · 10^4 that is about 8 · 10^8 comparisons, each with up to 38 digit steps. Far too slow. It is still useful as a checker on small tests.

### Optimal

Library sort does about n · log2(n) comparisons: for n = 4 · 10^4, log2(n) is about 15, so about 6 · 10^5 comparisons. Now we decide where the digit sums are worked out.

**Working out 1 key.** The digit sum comes from a short loop. `x % 10` is the last digit, and `x /= 10` removes it. For 507: the last digit is 7, and 507 becomes 50; then 0, and 50 becomes 5; then 5, and 5 becomes 0, so the loop stops. The sum is 7 + 0 + 5 = 12. A number up to 10^18 has at most 19 digits, so 1 key costs at most 19 rounds. In Python the reference skips the loop: each digit of the text is a byte, and the byte of '7' is 55, so subtracting 48 from each byte gives the digit.

**Way 1: compute the key inside the comparator.** In C++ that is a lambda that calls `digitSum` on both sides:

```cpp
sort(v.begin(), v.end(), [](long long a, long long b) {
    int sa = digitSum(a), sb = digitSum(b);
    if (sa != sb) return sa < sb;
    return a < b;
});
```

This is correct. Each comparison does 2 digit sums of at most 19 digits each, so the whole sort does about 6 · 10^5 · 2 · 19, roughly 2.3 · 10^7 digit steps. That is O(n log n · 19), and it runs in well under a second in C++. So for this problem Way 1 is fine.

**Way 2: compute each key once, then sort pairs.** Make a pair (digit sum, value) for every number, then sort the pairs:

```cpp
vector<pair<int, long long>> rows;
rows.push_back({digitSum(value), value});
sort(rows.begin(), rows.end());
```

Now the digit sums cost 4 · 10^4 · 19, about 7.6 · 10^5 steps in total, done once before the sort. Each comparison only looks at 2 small numbers. That is O(n · 19 + n log n). Our references use Way 2.

Why prefer Way 2 when Way 1 also passes? Because keys are not always this cheap. Suppose the key were "how many divisors does the number have", for numbers up to 10^6. Counting divisors by trying every d up to √x costs about 1,000 steps per key. Way 1 would do 6 · 10^5 · 2 · 1,000, about 1.2 · 10^9 steps: too slow. Way 2 would do 4 · 10^4 · 1,000, about 4 · 10^7 steps: fast. The rule: **if the key is heavy, compute it once per item and sort the pairs.**

> **Note:** Python's `sort(key=...)` already does Way 2 for you: it calls the key function once per item, keeps the results, and compares those. `functools.cmp_to_key` with a compare function is Way 1: the function runs on every comparison. Prefer `key=` when you can.

**Why is this a strict weak ordering?** `std::pair`'s `operator<` compares `.first` with `<`; only if neither first is smaller does it compare `.second` with `<`. Nothing goes before itself, because `x < x` is false at both levels. It is transitive, because comparing a fixed list of numbers level by level is transitive, like dictionary order. And 2 pairs are "tied" only when both parts are equal, and equality chains. So plain `sort` on the pairs is safe. The lambda in Way 1 is the same rule written out: it uses `<` at each level and moves on only on equality.

**Java: a record and a comparator.** We keep a `record Item(int key, long value)` and sort with a lambda:

```java
Arrays.sort(items, (a, b) -> {
    if (a.key() != b.key()) return Integer.compare(a.key(), b.key());
    return Long.compare(a.value(), b.value());
});
```

`Integer.compare` and `Long.compare` return −1, 0 or 1 by comparing, so they never overflow. Here `a.value() - b.value()` would be dangerous even in `long`: 10^18 − 0 fits, but the habit breaks as soon as values can be negative. The chain `Comparator.comparingInt(Item::key).thenComparingLong(Item::value)` is the same rule. The key is computed once, when each `Item` is built, so this is Way 2.

**Reading the numbers.** In C++ the values go into `long long`. In Java, `Long.parseLong` or a hand-written reader with a `long` accumulator works. One trap: Java's `StreamTokenizer` reads numbers as `double`, and a `double` holds only about 15 to 16 exact digits, so 999,999,999,999,999,999 would come out wrong. In JavaScript a `Number` is also a `double`, so we keep each value as text for printing and as a `BigInt` for comparing. Python's integers have no limit.

Let's check the rule on Example 2. The pairs are (10, 19), (10, 100000000000000009), (10, 109) and (10, 28). All first parts are 10, so the second parts decide, as numbers: 19, 28, 109, 100000000000000009. Correct.

Now the tempting wrong turns.

The first wrong turn is to sort by the digit sum alone and trust the sort with the ties. In Python, `values.sort(key=digit_sum)` looks complete. **But this gives the wrong answer!** Python's sort is stable, so numbers with equal sums keep their input order. In Example 1 the group with sum 5 comes out as 23, 5, 14, the input order, instead of 5, 14, 23. In C++ plain `sort` is not even stable, so ties could come out in any order. The tie rule is part of the statement, so it must be part of the key.

The second wrong turn is to keep the numbers as strings and break ties with string comparison. It feels natural, because the digit sum is easy to read from the text. But text compares letter by letter: "109" < "19", because '0' < '9' at the second letter. Example 2 then prints 100000000000000009 109 19 28. If you keep strings, compare by length first and then by text; for numbers without leading zeros, that is the same as comparing values.

The third wrong turn is to read into a 32-bit `int` or `unsigned int`. 10^18 is far above 4,294,967,295, so the value wraps around and both its key and the printed number are wrong. In Example 3 such code prints 2808348671 instead of 999,999,999,999,999,999.

> **Note:** A value that fits in the statement does not always fit in your type. Before you write `int`, check the largest input value against 2,147,483,647. Anything bigger needs `long long` in C++ and `long` in Java.

## Writing The Solution

Sanity checks first:

- Is every value stored in 64 bits: `long long` in C++, `long` in Java, `BigInt` or text in JavaScript?
- Is the digit sum of 0 equal to 0? (A `while (x > 0)` loop gives 0 at once.)
- Is the key worked out once per number, not in every comparison?
- Are the levels **digit sum, then value**, both small first, and is the value compared as a number?
- In Java, does the comparator use `Integer.compare` and `Long.compare`, not subtraction?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java solutions match: read a number, compute its digit sum once, store the pair, sort, and print the values. In C++ `pair<int, long long>` already knows the right order, so `sort` needs no lambda. In Java a `record` holds the 2 parts and the lambda compares them. The C solution keeps a `struct` with the key and a `long long` value, and its `qsort` compare function returns −1, 0 or 1 at each level.

## Testing / Reflection

Let's run the code on 5 numbers: `46 300 7 1000 25`. We watch each pair being made, the sort, and the output.

[[visual:digit-sum-dry-run]]

The pairs are (10, 46), (3, 300), (7, 7), (1, 1000) and (7, 25). After the sort: (1, 1000), (3, 300), (7, 7), (7, 25), (10, 46). The 2 numbers with sum 7 are ordered by value, 7 before 25. The output is 1000 300 7 25 46.

**Time complexity:** O(n · 19) to work out the keys and O(n log n) comparisons for the sort, each O(1). For n = 4 · 10^4 that is about 7.6 · 10^5 digit steps and 6 · 10^5 comparisons.

**Space complexity:** O(n) for the pairs and the output.

Interesting observations:

- **The key is computed, not given.** Many sorting problems hide the key inside the item: a digit sum, a length, a count. Find it first.
- **When you compute the key matters.** Inside the comparator, its cost is paid about 2 · n log n times; precomputed, only n times.
- **Numbers as text sort differently from numbers as values.** Lengths differ, so "109" < "19" even though 19 < 109.

How we tested it:

- The brute force, a selection sort that works out the digit sums from the text, checked every small test.
- Tests where many numbers share 1 digit sum, in random order, catch ties left to the input order.
- Tests where tied numbers have different lengths catch ties compared as text.
- Tests with values from 10^17 to 10^18 catch 32-bit reading.

Common mistakes:

- Reading the numbers into `int`.
- Sorting by digit sum only.
- Comparing tied numbers as strings.
- Reading 18-digit numbers with Java's `StreamTokenizer`, which turns them into `double`.
- Calling a heavy key function inside the comparator.

Related problems in this chapter: `sort-words-by-length` (another computed key, the length of a word) and `word-frequency-rank` (a key that you count before you sort).

Interview follow-ups:

- **What if the digit sums should go from big to small, but ties still small first?** Use the pair (−digit sum, value), or in Java swap the 2 sides of only the first `Integer.compare`.
- **What if the numbers can have up to 10^5 digits each?** They no longer fit any built-in type. Keep them as strings. The key is still the sum of digits. For ties, compare the length first, then the text.
- **What if only the k numbers with the smallest key are needed?** Use `partial_sort` or `nth_element` in C++ on the pairs, or a heap of size k, in about O(n log k).
- **Can a stable sort replace the second level?** Yes, with 2 passes. First sort all numbers by value. Then sort them again, by digit sum only, with a stable sort: `stable_sort` in C++, or Python's `sort`. The second pass keeps equal sums in the order of the first pass, which is by value. The result is the same as sorting by the pair. It is slower and easier to get wrong, so use it only when the levels come from different places, for example when the first order is already given.
- **What if the key is the digit sum in base 2, the number of 1 bits?** Compute it once with `__builtin_popcountll` in C++ or `Long.bitCount` in Java. The rest of the solution does not change.

**Revision card:** make the pair (digit sum, value) once per number, with the value in 64 bits, and sort the pairs; ties go by value as a number, never by input order or as text.

**Work out a heavy key once per item, store it next to the item, and let the library sort compare the pairs.**
