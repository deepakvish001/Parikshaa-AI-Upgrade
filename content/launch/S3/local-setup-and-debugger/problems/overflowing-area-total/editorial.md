## Problem

**There are `n` rectangular fields in a row. Answer `q` questions: the total area of fields `l` to `r`, or how many fields have an area of at least `A`.**

```
Input:
4 4
3 4
5 5
2 7
6 1
1 1 4
1 2 3
2 14
2 26

Output:
57
39
2
0
```

The areas are 3 · 4 = 12, 5 · 5 = 25, 2 · 7 = 14 and 6 · 1 = 6. The total of fields 1 to 4 is 12 + 25 + 14 + 6 = 57. The total of fields 2 to 3 is 25 + 14 = 39. The fields with an area of at least 14 are the ones with 25 and 14, so the answer is 2. No field has an area of at least 26, so the last answer is 0.

This looks like an easy problem, and the idea is easy. The hard part is that the numbers are big. This problem sits in the chapter about working on your own machine, because its tempting wrong solutions have bugs that your compiler and your debugger can show you in seconds, if you ask them.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **An area is `w · h`.** Each field has 2 sides, and we multiply them.
- **A question of type 1 is about a range.** `1 l r` asks for the sum of the areas of fields `l, l + 1, ..., r`. The fields keep their order from the input.
- **A question of type 2 is about all fields.** `2 A` asks how many of the `n` fields have an area `≥ A`. Here the order of the fields does not matter.
- **"At least `A`" includes `A`.** A field whose area is exactly `A` is counted.

The shape of the solution, before we know it:

```
read the fields -> compute the areas once -> prepare 2 helpers -> answer each question fast -> print all answers at once
```

> **Note:** The 2 kinds of questions want different helpers. A range sum wants the fields in their input order. A count of "area at least `A`" does not care about order at all, so we may sort the areas for it. We will keep both: the areas in order for the sums, and a sorted copy for the counts.

### Questions about the input

- How many fields and questions? **From 1 to 10^5 each.** If every question looks at every field, that is 10^5 · 10^5 = 10^10 steps. Too slow, as we will see.
- How big is a side? **From 1 to 10^9.** A 32-bit `int` holds up to 2147483647, so each side fits in an `int`.
- How big is an area? **Up to 10^9 · 10^9 = 10^18.** That does not fit in an `int`. It fits in a 64-bit `long long` in C++ or `long` in Java, which hold up to about 9.2 · 10^18.
- How big is a total? The statement promises that **the sum of all areas is at most 4 · 10^18**. So every range sum fits in 64 bits too. Without this promise, 10^5 fields of area 10^18 would need about 10^23, and no built-in type would hold it.
- How big is `A`? **Up to 10^18.** It must be read into a 64-bit variable as well.

### Questions about the output

- How big can an answer be? A type 1 answer can be 4 · 10^18. A type 2 answer is at most `n`.
- Is the answer unique? **Yes.** Each answer is 1 number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers 57, 39, 2 and 0.

**Why this example?** The question `2 14` has a field whose area is exactly 14. A program that counts areas strictly greater than `A` prints 1 instead of 2. The numbers are small, so the overflow bugs stay hidden here. A wrong program can pass this sample and still be wrong.

**Example 2:**

```
3 4
100000 100000
1000000000 3
65536 32768
1 1 3
2 2147483648
2 3000000001
1 3 3
```

The answers are 15147483648, 3, 1 and 2147483648.

**Why this example?** Every side fits in an `int`, but no area does. The areas are 10000000000, 3000000000 and 2147483648. The last one is 2^31, just 1 more than the largest `int`. If the product `w · h` is done in 32 bits, these areas become 1410065408, -1294967296 and -2147483648. Then the total is wrong, and the counts are wrong too: a negative area is never "at least" anything.

**Example 3:**

```
1 2
1000000000 1000000000
1 1 1
2 1000000000000000000
```

The answers are 1000000000000000000 and 1.

**Why this example?** It is the largest single area the problem allows, 10^18, and `A` is the largest value too. The field has an area equal to `A`, so it counts. This checks that `A` is read as a 64-bit number and that the comparison is "at least", not "more than".

What do we notice?

- **The areas never change.** We compute each area 1 time when we read the field. Every question then uses the stored areas.
- **A range sum is a difference of 2 running totals.** If `pre[i]` is the sum of the first `i` areas, then the sum of fields `l` to `r` is `pre[r] - pre[l - 1]`.
- **A count of "at least `A`" is a search in a sorted list.** If the areas are sorted, all areas `≥ A` sit together at the end of the list.
- **Every number that is an area, a sum or `A` needs 64 bits.** Only `n`, `q`, `l`, `r` and the answer of type 2 are small.

But first let's build a slow solution that we fully trust.

### Brute force

For each question, look at the fields directly.

```
for each question:
    if type 1: total = 0; for i from l to r: total = total + w[i] * h[i]; print total
    if type 2: count = 0; for i from 1 to n: if w[i] * h[i] >= A: count = count + 1; print count
```

Why is it correct? It applies the rule from the statement to every field, with nothing clever in between.

How fast is it? A type 1 question can cover all `n` fields, and a type 2 question always looks at all `n`. With `n = q = 10^5`, that is up to 10^10 steps. Even in C++ that is several seconds. We measured it: on our test with 10^5 fields and 10^5 questions of type 2, the C++ version of this scan took about 4 seconds on our machine. The limit is 1 second. We keep this method only as a checker for the small tests, written in Python, where integers never overflow.

### Optimal

We use both observations.

**Helper 1: running totals for the sums.** Build an array `pre` of size `n + 1`:

- `pre[0] = 0`
- `pre[i] = pre[i - 1] + area[i]`

Then `pre[i]` is the total area of fields 1 to `i`. The total of fields `l` to `r` is the total of fields 1 to `r`, minus the total of fields 1 to `l - 1`. That is `pre[r] - pre[l - 1]`. The extra 0 at the front means `l = 1` needs no special case: `pre[0]` is 0.

For Example 1 the areas are 12, 25, 14 and 6. So `pre` is `0 12 37 51 57`.

- `1 1 4`: `pre[4] - pre[0] = 57 - 0 = 57`.
- `1 2 3`: `pre[3] - pre[1] = 51 - 12 = 39`.

**Helper 2: sorted areas for the counts.** Copy the areas into a list `S` and sort it. For Example 1, `S` is `6 12 14 25`. The fields with area `≥ A` are a block at the end of `S`. The block starts at the first position whose value is `≥ A`. That position is what `lower_bound(A)` returns in C++, and `bisect_left(S, A)` in Python. So the count is `n - lower_bound(A)`.

- `2 14`: the first value `≥ 14` is at position 2 (the 14). The count is 4 - 2 = 2.
- `2 26`: no value is `≥ 26`, so `lower_bound` returns the end, position 4. The count is 4 - 4 = 0.

> **Note:** `lower_bound(A)` is the first value `≥ A`, and `upper_bound(A)` is the first value `> A`. For "at least `A`" we need `lower_bound`. With `upper_bound`, the question `2 14` would start the block after the 14 and print 1.

Let's also run Example 2, where the numbers are big. The areas are 10000000000, 3000000000 and 2147483648.

- `pre` is `0 10000000000 13000000000 15147483648`.
- `1 1 3`: `pre[3] - pre[0] = 15147483648`.
- `1 3 3`: `pre[3] - pre[2] = 15147483648 - 13000000000 = 2147483648`.
- Sorted, `S` is `2147483648 3000000000 10000000000`.
- `2 2147483648`: the first value `≥ 2147483648` is at position 0, so the count is 3 - 0 = 3.
- `2 3000000001`: the first value `≥ 3000000001` is the 10000000000 at position 2, so the count is 3 - 2 = 1.

The answers are 15147483648, 3, 1 and 2147483648. Correct. The method is the same for small and big numbers. Only the types must be wide enough.

**Why is it correct?** For type 1: `pre[r]` adds the areas 1 to `r`, and `pre[l - 1]` adds the areas 1 to `l - 1`. Their difference is exactly the areas `l` to `r`, each 1 time. For type 2: sorting does not change which fields have an area `≥ A`, it only moves them. In sorted order, every value from `lower_bound(A)` on is `≥ A`, and every value before it is `< A`. So the block from there to the end is exactly the fields we want.

**How fast is it?** Reading and building `pre` costs O(n). Sorting costs O(n log n), about 10^5 · 17 ≈ 1.7 · 10^6 steps. Each type 1 question is 1 subtraction, O(1). Each type 2 question is 1 binary search, about 17 steps. In total O(n log n + q log n), a few million steps. That runs in a few milliseconds in C++ and well under 1 second in Python.

### Where the 64 bits must go

The idea is done. Now the part where most people lose this problem.

**C++: the type of the product is decided before the store.** Look at this line:

```cpp
int w, h;
cin >> w >> h;
long long area = w * h;   // WRONG
```

It looks safe: `area` is a `long long`. But C++ first computes `w * h`, and both are `int`, so the product is an `int` product. It overflows, and only then is the broken value copied into the `long long`. The fix is to make the product 64-bit:

```cpp
long long w, h;           // or: long long area = 1LL * w * h;
cin >> w >> h;
long long area = w * h;
```

With `1LL * w * h`, the first multiplication is `long long` times `int`, so `w` is widened first and the whole product is 64-bit. Our reference simply reads the sides into `long long`.

**What number do you get after an overflow?** An `int` keeps only the last 32 bits of the true result, read as a signed number. In practice that means: take the true value, add or subtract 2^32 = 4294967296 until it lies between -2147483648 and 2147483647. For 100000 · 100000 = 10000000000, subtract 2 times 4294967296 and you get 10000000000 - 8589934592 = 1410065408. For 1000000000 · 3 = 3000000000, subtract 1 time and you get -1294967296. For 65536 · 32768 = 2147483648, subtract 1 time and you get -2147483648. Strictly, signed overflow is undefined behaviour in C++, so the compiler is allowed to do anything. On a normal machine, this wrapping is what you see. Knowing the rule helps: when a debugger shows 1410065408 where you expected about 10^10, you can check the wrap by hand and be sure.

**C++: the running totals are 64-bit too.** `vector<long long> pre(n + 1)`. If `pre` were a `vector<int>`, every total past 2147483647 would be cut down to 32 bits when it is stored, even though `area` is right.

**Java: the same trap, and no warning at all.** In Java, `int w, h; long area = w * h;` also multiplies in `int` and then widens. Java does not even call this undefined: it silently wraps. Write `long area = (long) w * h;`, or read the sides as `long`. Our Java reference reads every number as `long` with a small byte reader. It does not use `StreamTokenizer`, because that keeps numbers as `double`, and a `double` is not exact above 2^53. `A` can be 10^18, far above that.

> **Note:** In JavaScript, a `Number` is a `double`, so areas above 2^53 ≈ 9 · 10^15 lose their last digits. Our JavaScript reference keeps areas and totals as `BigInt` in a `BigInt64Array`, whose `sort()` compares numbers. Python's integers have no limit, so the Python reference needs no care at all.

### The tempting wrong turns

**Wrong turn 1: `long long area = w * h` with `int w, h`.** This is the main trap of the problem.

**But this gives the wrong answer!** On Example 2, the field `100000 100000` gets the area 1410065408 instead of 10000000000. The field `1000000000 3` gets -1294967296, and `65536 32768` gets -2147483648. The program prints -2032385536, 0, 0 and -2147483648 instead of 15147483648, 3, 1 and 2147483648. Note that the first wrong area is positive: an overflow does not always give a negative number, so "it is not negative" proves nothing.

**Wrong turn 2: the running totals in an `int`.** The areas are right, but `pre` is a `vector<int>`. On Example 2 it prints -2032385536, 3, 1 and -2147483648. The counts are right, because they use the areas, not `pre`. Only the sums break. A program that is half right is harder to notice than one that is all wrong.

**Wrong turn 3: `upper_bound` instead of `lower_bound`.** It counts the areas `> A`. On Example 1 the question `2 14` prints 1 instead of 2. Many of our tests use areas with many copies and values of `A` equal to an area, so this is caught often.

**Wrong turn 4: scan the fields for every question.** This is the brute force in C++. It is correct, but on our largest tests it needs up to 10^10 steps and gets TLE.

### How the tools catch it

This chapter is about the tools on your own machine. Each bug above can be found by one of them before you submit. Save the input of Example 2 as `in.txt`, and run the wrong program on it.

**Wrong turn 1 and UBSan.** Build with the sanitizers on:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in.txt
```

The program still runs, but the very first line it prints is a message from the undefined behaviour sanitizer:

```
main.cpp:15:28: runtime error: signed integer overflow: 100000 * 100000 cannot be represented in type 'int'
```

It names the file, the line, the column, the 2 values and the type. That is the whole bug in 1 line. Signed overflow in C++ is undefined behaviour, so UBSan checks every signed `+`, `-` and `*` while the program runs. Note what `-Wall -Wextra` said at compile time: nothing. The compiler cannot know how big `w` and `h` will be. The sanitizer sees the real values.

**Wrong turn 1 with the debugger.** If you have no sanitizer, a debugger shows it too. Build with `-g -O0`, put a breakpoint on the line after the product, and look at the values:

```
(gdb) break 16
(gdb) run < in.txt
Breakpoint 1, main () at main.cpp:16
(gdb) print w
$1 = 100000
(gdb) print h
$2 = 100000
(gdb) print area
$3 = 1410065408
(gdb) print (long long) w * h
$4 = 10000000000
```

The debugger can compute an expression for you. When `area` and `(long long) w * h` differ, you have found the bug.

**Wrong turn 2: UBSan is silent, `-Wconversion` and a watch are not.** Build the int-prefix program with the same sanitizers, and it prints the wrong sums with no message at all. Why? The sum `pre[i - 1] + area` is computed in `long long`, because `area` is `long long`. That sum does not overflow. Then the value is stored into an `int`. Storing a too-big value into a smaller type is a conversion, not an overflow, and GCC's UBSan does not check it. The warning flag that sees it is `-Wconversion`, which is not part of `-Wall -Wextra`:

```
main.cpp:18:29: warning: conversion from 'long long int' to '__gnu_cxx::__alloc_traits<std::allocator<int>, int>::value_type' {aka 'int'} may change value [-Wconversion]
   18 |         pre[i] = pre[i - 1] + area;
```

The long type name is just how GCC writes the element type of a `vector<int>`: read the end, `{aka 'int'}`. In the debugger, stop on that line and step over it:

```
(gdb) break 18
(gdb) run < in.txt
Breakpoint 1, main () at main.cpp:18
(gdb) print area
$1 = 10000000000
(gdb) next
(gdb) print pre[i]
$2 = 1410065408
```

The value went in as 10000000000 and came out as 1410065408. You can also set a watch on `pre[i]` and let the program stop each time it changes.

> **Note:** Each tool catches a different kind of bug. UBSan catches a signed overflow while the program runs. `-Wconversion` catches a value stored into a smaller type, at compile time, but it also warns about many harmless lines, so use it to search, not as a rule. A debugger catches anything, but only where you look.

**A bug that the sample hides, and `-D_GLIBCXX_DEBUG`.** Suppose you write `vector<long long> pre(n, 0)`, 1 element too short. The loop then writes `pre[n]`, past the end. With a normal `-O2` build, the program printed the right answers on Example 1: the write landed in memory that nobody used. With `-D_GLIBCXX_DEBUG`, every `[]` on a vector is checked, and the program stops at once:

```
Error: attempt to subscript container with out-of-bounds index 4, but
container only holds 4 elements.
```

`-fsanitize=address` finds many such writes too. On the judge, the same bug can crash or print garbage on a bigger test.

**Wrong turn 1 in Java, and `java -ea`.** Java has no sanitizer for overflow, but it has `assert`. Asserts are off by default and turned on with `-ea`. Add 1 line after the product while testing:

```java
long area = w * h;
assert area > 0 : "area " + area + " from " + w + " x " + h;
```

Then `java -ea Main < in.txt` stops on the 2nd field:

```
Exception in thread "main" java.lang.AssertionError: area -1294967296 from 1000000000 x 3
```

Look closely: the 1st field passed the assert. Its wrong area 1410065408 is positive. An assert only checks what you ask it to check. A stronger test while debugging is `Math.multiplyExact(w, h)`, which throws an `ArithmeticException` on any `int` overflow.

**Wrong turn 3 and the sample.** No tool flags `upper_bound`: it is legal code with a different meaning. The way to catch it is a test where `A` equals an area, like `2 14` in Example 1. Run the sample locally, compare with the expected output, and the difference is right there.

**Wrong turn 4 and `time`.** Make the biggest input with a small script, and time your program:

```
python3 gen.py > big.txt
time ./main < big.txt
```

The scan took about 4 seconds on our machine for 10^5 fields and 10^5 questions of type 2. The reference took a few milliseconds. Always try the largest input locally before you submit. A slow program is a bug too.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Are the sides read as `long long` / `long`, or is the product written `1LL * w * h`?
- Is `pre` 64-bit, of size `n + 1`, with `pre[0] = 0`?
- Is `A` read into a 64-bit variable?
- Is the count `n - lower_bound(A)`, not `upper_bound`?
- Are the answers collected in 1 string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: read `n` and `q`, read each field into 64-bit `w` and `h`, store the area and the running total, sort a copy of the areas, then answer each question with 1 subtraction or 1 binary search. C++ uses the library `lower_bound`. Java writes a small `lowerBound` loop, because `Arrays.binarySearch` returns any copy of an equal key, not the first one. Python uses `bisect_left`. C does the same as Java. JavaScript uses `BigInt`.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the area of each field, the running totals and the answers.

[[visual:area-total-dry-run]]

The 4 fields give the areas 12, 25, 14 and 6, and `pre` grows to 12, 37, 51 and 57. Then the 2 sums are 1 subtraction each, and the 2 counts are 1 search each in the sorted list `6 12 14 25`.

**Time complexity:** O(n log n + q log n). Building `pre` is O(n), sorting the areas is O(n log n), a sum is O(1) and a count is O(log n). The brute force needs O(q · n), up to 10^10 steps.

**Space complexity:** O(n) for `pre` and the sorted areas.

Interesting observations:

- **The type of an expression is decided by its parts, not by where it is stored.** `long long area = w * h` with `int` parts is an `int` product. This is the single most common overflow bug in contest code.
- **An overflow can look normal.** 100000 · 100000 became 1410065408, a positive number of a believable size. Do not trust "the output looks fine".
- **2 questions, 2 helpers.** The sums need the input order, the counts do not. Keeping both is cheap.
- **Tools beat staring.** UBSan found wrong turn 1 in 1 run, a debugger watch found wrong turn 2, `-D_GLIBCXX_DEBUG` found a write past the end that the sample hid.

How we tested it:

- The brute force, in Python, checked every small test.
- Tests where every side is at least 46341 make every area pass 2^31 and break the `int` product on every field.
- A test with the area 65536 · 65536 = 2^32 makes the `int` product exactly 0.
- Tests where each area fits in an `int` but the totals do not break the `int` running totals alone.
- A test where all 4 areas are 10^18 reaches the largest total, 4 · 10^18.
- Tests with many equal areas and `A` equal to an area catch `upper_bound`.
- Tests with 10^5 fields and 10^5 questions make the scan run out of time.

Common mistakes:

- Multiplying 2 `int` values and storing the product in a `long long`.
- Keeping the running totals in an `int`.
- Reading `A` into an `int`.
- Using `upper_bound` for "at least".
- Making `pre` of size `n` instead of `n + 1`.
- Using `StreamTokenizer` in Java for values above 2^53.
- Testing only on the sample, where every number is small.

Related problems in this chapter: `first-broken-entry` (a ledger where the bugs are in the logic, and a debugger watch finds them) and `shelf-position-lookup`.

Interview follow-ups:

- **What if fields can change their size between questions?** Then `pre` and the sorted list go stale. A Fenwick tree keeps range sums with updates in O(log n), and an ordered multiset keeps the areas sorted. Those come in later chapters.
- **What if the count is only over fields `l` to `r`?** Then 1 sorted list is not enough. A merge sort tree or an offline sort of the questions answers it in O(log² n) or better.
- **What if there were no promise on the total?** Then a sum of 10^5 areas of 10^18 needs about 77 bits. In C++ use `__int128` and print it by hand, in Java use `BigInteger`, in Python nothing changes.
- **What if we want the area of the largest field in `l..r`?** That is a range maximum, solved with a sparse table in O(1) per question after O(n log n) work.
- **How would you check your C++ code for overflow without sanitizers?** Compute the product in `__int128` or `long double` next to it and compare, or use `__builtin_mul_overflow(w, h, &area)`, which returns true when the product does not fit.

**Revision card:** area = 64-bit product (`1LL * w * h` or 64-bit sides); `pre[0] = 0`, `pre[i] = pre[i - 1] + area`, sum = `pre[r] - pre[l - 1]`; sort the areas, count = `n - lower_bound(A)`; find overflow with `-fsanitize=undefined`, conversions with `-Wconversion` or a watch, bad indexes with `-D_GLIBCXX_DEBUG`; O(n log n + q log n).

**The product of 2 ints is an int, wherever you store it: make the multiplication 64-bit, then let 1 subtraction and 1 binary search answer every question.**
