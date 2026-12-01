## Problem

**Put the even numbers first, from small to big, and then the odd numbers, from big to small. The numbers can be negative. Print the new order.**

```
Input:
7
5 8 -2 3 10 -7 1

Output:
-2 8 10 5 3 1 -7
```

The even numbers are 8, -2 and 10. From small to big they are -2, 8, 10. The odd numbers are 5, 3, -7 and 1. From big to small they are 5, 3, 1, -7. The answer is the evens followed by the odds.

## Understand The Problem

Let's not jump to code. The output is the input in a new order, so this is a sort. The question is the **rule**: for 2 cards, which one goes first?

Break the statement into parts:

- **Parity comes first.** Every even card goes before every odd card, whatever the values are. So 1000 (even) goes before −7 (odd), and −1000 (even) goes before 1 (odd).
- **Inside the evens, small first.**
- **Inside the odds, big first.** The direction flips between the 2 groups.
- **Numbers can be negative.** −4 is even, −3 is odd, and 0 is even.

The shape of the solution, before we know it:

```
read n numbers -> sort with 1 comparator that knows the 3 cases -> print
```

> **Note:** "Even" means "divisible by 2", for negative numbers too. −4 = 2 · (−2) is even. −3 = 2 · (−2) + 1 is odd. 0 = 2 · 0 is even.

### Questions about the input

- How many cards? **From 1 to 8 · 10^4.**
- How big are the numbers? **From −10^9 to 10^9.** They fit in an `int`. We only compare them, and negate them at most once, so nothing overflows.
- Can numbers repeat? **Yes.** Equal numbers look the same in the output, so their order does not matter.
- Can all numbers be even, or all odd? **Yes.** Then one of the 2 groups is empty.

### Questions about the output

- What do we print? **The `n` numbers on 1 line**, separated by spaces.
- Is the answer unique? **Yes.** The rule orders any 2 different numbers, and equal numbers print the same.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's order a few sets of cards by hand.

**Example 1:** `5 8 -2 3 10 -7 1` → `-2 8 10 5 3 1 -7`.

**Why this example?** It has both groups, mixed together in the input, and a negative number in each group. -2 is the smallest even, so it starts the row. -7 is the smallest odd, so it ends the row. If you sort the odds from small to big by mistake, the row ends with 5 instead of -7.

**Example 2:** `-1 -2 -3 -4` → `-4 -2 -1 -3`.

**Why this example?** Every number is negative, and half of them are odd. With negative numbers, "big first" can feel wrong: -1 is bigger than -3, so -1 comes first. This example also catches the most common bug of this problem, an odd test that fails for negative numbers. We will meet it soon.

**Example 3:** `0 0 9 9 -10` → `-10 0 0 9 9`.

**Why this example?** It has 0, which is even, and repeated numbers. Equal numbers simply sit next to each other. A rule that treats 0 as "neither even nor odd" goes wrong here.

What did we do by hand? For 2 cards we asked 3 questions in order. Are their parities different? Then the even one goes first. Are both even? Then the smaller goes first. Are both odd? Then the bigger goes first.

Observations:

- The rule fits in 1 comparator with 3 cases.
- Only 1 bit of each number decides the first level: odd or even.
- The second level has a direction that depends on the first level. That is what makes this problem more than a plain 2-key sort.

### Brute force

The plain way uses 2 lists and selection.

```
evens = every even number, odds = every odd number
while evens is not empty: take the smallest, print it, remove it
while odds is not empty:  take the largest, print it, remove it
```

This is clearly correct: it builds the row exactly as the rule says.

Each "take the smallest" walks the whole list. With 8 · 10^4 cards that is up to about 3.2 · 10^9 steps. Too slow for big tests, but a good checker on small ones.

### Optimal

Library sort does about n · log2(n) comparisons. For n = 8 · 10^4, log2(n) is about 16, so about 1.3 · 10^6 comparisons. We give it the 3 cases as a comparator.

**The odd test.** Everything depends on testing "is x odd?" correctly. The natural test is `x % 2 == 1`. **But this gives the wrong answer!** In C++, Java, C and JavaScript, the `%` operator keeps the sign of the left number. So −3 % 2 is −1, not 1. The test `x % 2 == 1` is false for −3, and −3 is treated as even.

Why does `%` work like that? In these languages, `/` rounds towards 0. So −3 / 2 is −1, not −2. The rule `a == (a / b) * b + a % b` must hold, so −3 % 2 must be −3 − (−1) · 2 = −1. The remainder takes the sign of the left number.

There are 2 safe tests:

- `x % 2 != 0`. The remainder of an odd number is 1 or −1, never 0. The remainder of an even number is always 0.
- `x & 1`. In two's complement, the lowest bit of −3 is 1, just as it is for 3. This works on `int` and `long` in C++ and Java.

Python is different: its `%` result takes the sign of the right number, so −3 % 2 is 1. That is why `x % 2 == 1` works in Python, and why the bug is easy to carry from Python into C++ or Java.

Let's see the bug on Example 2: `-1 -2 -3 -4`. With `x % 2 == 1`, none of these numbers counts as odd. They are all sorted as evens, from small to big: -4 -3 -2 -1. The right answer is -4 -2 -1 -3.

There is a second form of the same bug, and it is harder to see. Someone writes the first level as "compare the remainders": `if (x % 2 != y % 2) return x % 2 < y % 2;`. For 2 positive numbers it works, because the remainders are 0 and 1. Now take −3 and 4. The remainders are −1 and 0, and −1 < 0, so −3 is put **before** 4. A negative odd number jumps in front of the evens. On Example 2 the row starts with −1 and −3 instead of −4 and −2. The remainder is not a clean "0 or 1" flag in these languages, so turn it into a `bool` first, as `x % 2 != 0`, and compare the 2 flags.

Let's trace the right test on a few values, so it sticks:

- x = 7: 7 % 2 is 1, and 1 != 0, so 7 is odd.
- x = −3: −3 % 2 is −1, and −1 != 0, so −3 is odd.
- x = −4: −4 % 2 is 0, so −4 is even.
- x = 0: 0 % 2 is 0, so 0 is even.

The `!= 0` test gives the right answer in all 4 cases, in every language. That is the habit to build.

> **Note:** For a parity test in C++, Java, C or JavaScript, write `x % 2 != 0` or `x & 1`. `x % 2 == 1` is wrong for every negative odd number.

**C++: 1 lambda with 3 cases.**

```cpp
sort(vals.begin(), vals.end(), [](long long x, long long y) {
    bool ox = x % 2 != 0, oy = y % 2 != 0;
    if (ox != oy) return !ox;   // an even number before an odd one
    if (!ox) return x < y;      // 2 evens: small first
    return x > y;               // 2 odds: big first
});
```

The lambda has an empty capture `[]`, because it needs nothing from outside: the 2 numbers are enough. Line 1 computes the 2 parities. Line 2 handles different parities: it returns `true` when `x` is even, because then `x` goes first. Lines 3 and 4 handle equal parities, with a direction chosen by the parity.

Why is this comparator correct? Let's check that it is a strict order. For `x == y`, the parities are equal, and both `x < y` and `x > y` are false, so `comp(x, x)` is false. It never says both `comp(x, y)` and `comp(y, x)`: different parities give `!ox` and `!oy`, and exactly 1 of them is true; equal parities use `<` or `>`, which cannot both hold. Transitivity holds too. Think of it as sorting by the pair (parity, signed value): (0, x) for an even number and (1, −x) for an odd one. Pairs in dictionary order form a real order, and our 3 cases give the same answers as comparing those pairs.

**Java: `Arrays.sort` on `Integer[]`.**

```java
Arrays.sort(vals, (x, y) -> {
    boolean ox = x % 2 != 0, oy = y % 2 != 0;
    if (ox != oy) return ox ? 1 : -1;
    if (!ox) return Integer.compare(x, y);
    return Integer.compare(y, x);   // sides swapped: big first
});
```

A comparator only works on an array of objects, so the numbers are stored as `Integer[]`. When the parities differ, the comparator returns −1 if `x` is even (so `x` first) and 1 if `x` is odd. For 2 odds, `Integer.compare(y, x)` has its sides swapped, which puts the bigger number first.

Why is this comparator correct? It returns a negative number exactly when `x` must come first and a positive one exactly when `y` must come first. For equal numbers it returns 0. And `compare(x, y)` and `compare(y, x)` always have opposite signs, because the 2 parity answers are opposite and `Integer.compare` is symmetric.

**A key instead of a comparator.** The pair from the proof above can also be the code. In Python the key `(x % 2, x if x % 2 == 0 else -x)` is the whole solution: Python's `%` gives 0 or 1, and negating an odd number turns "big first" into "small first". In C++ or Java the same idea packs each number into 1 `long`: put the odd ones at `2 · 10^9 − x` and the even ones at `x`. Every even key is then at most 10^9, and every odd key is at least 10^9 + 1, so a plain sort of the keys gives the right order. Nothing overflows: the largest key is below 3 · 10^9, far inside a `long`. The comparator is clearer, so the references use it.

**JavaScript.** JavaScript's `%` also keeps the left sign, so the reference tests `x % 2 !== 0`. All values are below 2^53, and the differences `x − y` are at most 2 · 10^9, so returning `x − y` is exact. The overflow trap from Java does not exist for JavaScript numbers of this size.

Let's check the rule on Example 3: `0 0 9 9 -10`. The parities are even, even, odd, odd, even. The evens 0, 0, -10 sorted small first give -10, 0, 0. The odds 9, 9 give 9, 9. The row is -10 0 0 9 9. Correct.

The other tempting wrong turn is to do 2 separate sorts and mix up the directions: the evens big first and the odds small first. It is easy to do when you read the rule in a hurry. On Example 1 it prints 10 8 -2 -7 1 3 5. Both groups are in the right place, but each one is reversed. Splitting into 2 sorts is not wrong in itself. It just puts the direction in 2 places, and each place is a chance for a slip.

**1 sort or 2?** Done right, the 2-sort way is also correct: split into evens and odds, sort the evens up, sort the odds down, and join them. In C++ that is `std::partition` to move the evens to the front, then `sort` on each part, the second with `greater<long long>()`. In Java it is 2 lists and 2 sorts. The cost is the same O(n log n). The 1-comparator way has 1 advantage: the whole rule sits in 1 function, so you can test it on pairs of numbers by hand, and it plugs into any place that takes a comparator, such as a `set` or a priority queue. This chapter is about comparators, so the references use 1.

## Writing The Solution

If the rule is clear, the code is short. Sanity checks first:

- Is the odd test `x % 2 != 0` (or `x & 1`), never `x % 2 == 1`?
- When the parities differ, does the even number go first?
- Do 2 evens go small first and 2 odds big first?
- Is `comp(x, x)` false in C++?
- In Java, is the array an `Integer[]`, and do you use `Integer.compare` instead of a subtraction?
- Is the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: read the numbers, 1 sort with the 3-case comparator, print. C++ reads with a small hand-written parser that handles the minus sign. Java uses `StreamTokenizer` with only digits and `-` as word characters, so each number comes back as a string and `Integer.parseInt` turns it into an `int`. In C, the `qsort` compare function has the same 3 cases. It returns 0 for equal numbers, because a C compare function must return 0 when 2 items are equal.

> **Note:** Boxing 8 · 10^4 numbers into `Integer` objects costs some time and memory in Java, but far less than the limit. For millions of numbers, use the packed `long` key and sort a primitive `long[]` instead.

## Testing / Reflection

Let's run the code on 5 cards: `7 -4 -3 2 0`. We watch each card being read, the sort, and the row being built.

[[visual:parity-dry-run]]

7 and −3 are odd; −4, 2 and 0 are even. The Python trace shows −3 % 2 as 1, because Python's `%` follows the sign of 2. After the sort, the evens come first from small to big: −4, 0, 2. Then the odds from big to small: 7, −3. The row is −4 0 2 7 −3.

**Time complexity:** O(n log n) comparisons for the sort, about 1.3 · 10^6 for n = 8 · 10^4. Each comparison is O(1). Reading and printing are O(n).

**Space complexity:** O(n) for the numbers and the output.

Interesting observations:

- **A comparator can change direction inside the sort.** The second level goes "small first" for one group and "big first" for the other.
- **The `%` operator has a sign.** In C++, Java, C and JavaScript the remainder takes the sign of the left number. In Python it takes the sign of the right number.
- **A comparator and a key are 2 views of the same rule.** The pair (parity, value or −value) proves the comparator correct, and it can also be used as the key directly.

How we tested it:

- The brute force, 2 lists and selection, checked every small test.
- Tests with mostly negative odd numbers catch `x % 2 == 1`.
- Tests where the evens and the odds are each in reverse order catch a wrong direction.
- Tests with only odds, only evens, only 6 different values, and values near ±10^9 check the edges.

Common mistakes:

- Testing odd with `x % 2 == 1`.
- Sorting the odds from small to big.
- Treating 0 as odd, or as a special case.
- Returning `x - y` from a Java comparator out of habit. Here it fits, but with bigger values it overflows.
- Passing a comparator to `Arrays.sort` with an `int[]`.

Related problems in this chapter: `sort-by-absolute` (a comparator on a value you compute from each number) and `sort-by-digit-sum` (a computed key with a tie-break).

Interview follow-ups:

- **What if you must do it in place with O(1) extra memory and keep it fast?** First move the evens to the front with a 2-pointer partition, in O(n). Then sort the 2 parts separately, with `std::sort` on each range.
- **What if the rule is "multiples of 3 first"?** The same pattern: compute `x % 3 != 0` with the sign in mind, or use `((x % 3) + 3) % 3` to get a remainder from 0 to 2.
- **What if the values can be as big as 9 · 10^18?** The comparator still works with `long long` and `long`. The packed key `2 · 10^9 − x` would not fit, so keep the comparator.
- **What if equal numbers must keep their input order, for example because each card also has an id?** Use `stable_sort` in C++, or add the input position as the last level.

**Revision card:** 1 comparator, `ox = x % 2 != 0`; different parities: even first; 2 evens: `x < y`; 2 odds: `x > y`; never `x % 2 == 1`, because −3 % 2 is −1; O(n log n).

**Test parity with `x % 2 != 0`, and let one comparator change the direction for each group.**
