## Problem

**Sort `n` windows `[l, r]`: the earlier end first; for the same end, the later start first; for the same window, the smaller number first. Print the window numbers.**

```
Input:
5
0 50
-20 30
10 50
40 50
-100 -60

Output:
5 2 4 3 1
```

Window 5 ends at -60, before every other window, so it is reviewed first. Window 2 ends at 30. The other 3 windows all end at 50, so their starts decide. The later start goes first: 40 is window 4, then 10 is window 3, then 0 is window 1.

## Understand The Problem

Let's not jump to code. Sorting is one library call. The real work is the **rule** that says which of 2 windows goes first. This chapter is about writing that rule yourself, as a comparator.

Break the statement into parts:

- **A window is 3 values that stay together.** Its start `l`, its end `r` and its number. We print the numbers, so we must not lose which number belongs to which window.
- **The rule has 3 levels.** First the end. Only when the ends are equal, the start. Only when both are equal, the number.
- **The levels point in different directions.** For the end, the **smaller** value goes first. For the start, the **bigger** value goes first. For the number, the **smaller** value goes first.
- **Times can be negative and far apart.** One window can end at −2 · 10^9 and another at 2 · 10^9.

The last point looks harmless. It is the trap of this problem, and we will come back to it.

The shape of the solution, before we know it:

```
read n windows -> keep the numbers 1..n -> sort the numbers with our rule -> print them
```

> **Note:** For any multi-key sort, say every key with its direction before you write code: "end ascending, start descending, number ascending". Most comparator bugs are 1 key that goes the wrong way.

### Questions about the input

- How many windows? **From 1 to 4 · 10^4.**
- How big are the times? **From −2 · 10^9 to 2 · 10^9.** Each value fits in a 32-bit `int`, because the largest `int` is 2147483647. But the **difference** of 2 times can be 4 · 10^9, and that does not fit.
- Is `l ≤ r` always? **Yes.** A window can have length 0, when `l = r`.
- Can 2 windows be exactly the same? **Yes.** Then the window number decides.

### Questions about the output

- What do we print? **The `n` window numbers on 1 line**, in review order.
- Is the order unique? **Yes.** 2 different windows always have different numbers, so the rule never says "equal".

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's order a few small sets of windows by hand.

**Example 1:** `[0, 50]`, `[-20, 30]`, `[10, 50]`, `[40, 50]`, `[-100, -60]` → `5 2 4 3 1`.

**Why this example?** It uses the first 2 levels. The ends -60, 30 and 50 split the windows into groups. Inside the group that ends at 50, the start decides, and the biggest start goes first. If you sort that group by start from small to big, you get `1 3 4` instead of `4 3 1`.

**Example 2:** `[-9, -7]`, `[-7, -7]`, `[5, 6]`, `[-7, -7]` → `2 4 1 3`.

**Why this example?** It has negative times and 2 windows that are exactly the same, window 2 and window 4. Only the third level separates them. Also, -7 is bigger than -9, so `[-7, -7]` starts later than `[-9, -7]` and goes first. With negative numbers it is easy to mix up "later" and "smaller".

**Example 3:** `[-2000000000, 2000000000]`, `[-2000000000, -1000000000]`, `[1500000000, 2000000000]` → `2 3 1`.

**Why this example?** The values are huge. Window 2 ends at −10^9 and window 1 ends at 2 · 10^9, so their ends differ by 3 · 10^9. The order is easy by eye. But a comparator that subtracts the 2 ends gets it wrong, as we will see.

What did we do by hand each time? We took 2 windows and asked: **which one goes first?** Compare the ends: if they differ, the smaller end goes first, done. Else compare the starts: the bigger start goes first. Else compare the numbers.

Observations:

- A sort needs only this one question answered for any 2 items.
- The question looks at the values in a fixed order and stops at the first one that differs.
- 1 of the 3 levels goes "big first". We must handle that one on purpose.

### Brute force

The plain way is how you would fill the list on paper. Look at all windows left, find the one that must come first, write its number, cross it out, and repeat.

```
while windows are left:
    best = the first window left
    for each window w left:
        if w comes before best:     # end, then start, then number
            best = w
    print best's number and remove it
```

This is **selection sort**. It is clearly correct: each time it prints the window that belongs next.

It needs about n · (n − 1) / 2 comparisons. For n = 4 · 10^4 that is about 8 · 10^8 comparisons. In Python that takes minutes. It is still useful: on small tests we trust it to check the fast solution.

### Optimal

Library sort does about n · log2(n) comparisons. For n = 4 · 10^4, log2(n) is about 15, so that is about 6 · 10^5 comparisons instead of 8 · 10^8. We only have to give it our question as a **comparator**.

**What a comparator is.** In C++, `sort` takes a function `comp(a, b)` that returns `true` when `a` must come **strictly before** `b`. In Java, `Arrays.sort` takes a `Comparator` whose `compare(a, b)` returns a negative number when `a` goes first, a positive number when `b` goes first, and 0 when they are equal. Both languages let us write this function right where we call `sort`, as a **lambda**.

**What we sort.** We do not sort the windows themselves. We sort the **numbers** 0 to n − 1, and the comparator looks up `l` and `r` for each number. This is a common pattern: the data stays in 2 arrays, and only small integers move during the sort.

**C++: a lambda with `[&]`.**

```cpp
sort(order.begin(), order.end(), [&](int a, int b) {
    if (r[a] != r[b]) return r[a] < r[b];   // the earlier end first
    if (l[a] != l[b]) return l[a] > l[b];   // same end: the later start first
    return a < b;                           // same window: the smaller number first
});
```

The `[&]` part is the **capture**. It lets the lambda read the arrays `l` and `r` from the function around it, by reference, so nothing is copied. Each line handles 1 level. The first line that finds a difference returns. Look at the second line: `l[a] > l[b]` with `>`, not `<`. That one sign turns the start around, so the bigger start goes first.

Why is this comparator correct? It returns `true` exactly when `a` comes before `b` under the 3 rules, and it never returns `true` for both `comp(a, b)` and `comp(b, a)`. For `a == b` all 3 lines see equal values, and `a < b` is false. So the rule is **strict**, which is what `sort` needs. It also only **compares** values. It never adds or subtracts them, so nothing can overflow.

**Java: a lambda that returns `Long.compare`.**

```java
Arrays.sort(order, (a, b) -> {
    if (r[a] != r[b]) return Long.compare(r[a], r[b]);
    if (l[a] != l[b]) return Long.compare(l[b], l[a]);   // sides swapped: big first
    return Integer.compare(a, b);
});
```

`order` is an `Integer[]`, not an `int[]`. `Arrays.sort` with a comparator works only on arrays of objects, so the numbers must be boxed. `Long.compare(x, y)` returns −1, 0 or 1 by comparing `x` and `y`. It never subtracts. In the second line the 2 sides are swapped, `l[b]` first, and that turns the start around, just like `>` in C++.

Why is this comparator correct? It returns a negative number exactly when `a` comes first, a positive number exactly when `b` comes first, and 0 only when `a == b`. And `compare(a, b)` always has the opposite sign of `compare(b, a)`, because `Long.compare` itself has that property.

Java can build the same rule as a chain:

```java
Comparator<Integer> c = Comparator.<Integer>comparingLong(i -> r[i])
        .thenComparing(Comparator.<Integer>comparingLong(i -> l[i]).reversed())
        .thenComparingInt(i -> i);
```

Look at where `.reversed()` sits. It is inside, on the start comparator only. If you write `.thenComparingLong(i -> l[i]).reversed()`, the reverse applies to the **whole** chain built so far, and the end order flips too. That is a classic Java slip. The 3 `if` lines are longer but harder to get wrong.

**Python and JavaScript.** Python sorts tuples field by field, so the key `(r, -l, number)` does everything. The minus sign turns the start around. Python integers never overflow, so `-l` is always safe. JavaScript's `sort` takes a comparator like Java's. All our values are below 2^53, so a JavaScript `Number` holds them exactly, and the reference compares with `<` and `>`.

**Why does the sort trust our rule?** A sort only works if the rule behaves like a real order. 2 things matter. First, the rule must never say both "a before b" and "b before a". Second, it must be **transitive**: if a goes before b and b goes before c, then a goes before c. Our rule has both. Think of each window as the triple (r, −l, number). Our rule is exactly "the triple of a is smaller than the triple of b" in dictionary order. Dictionary order on triples of numbers is a real order, so the sort can trust it. A subtracting comparator breaks exactly this: with overflow, it can say a < b, b < c and c < a all at once.

**Sort numbers or sort structs?** We could also put each window in a `struct` (C++) or a small class (Java) and sort those. Both ways are O(n log n). Sorting numbers keeps the input arrays untouched, which helps when other code still needs the original order. Sorting structs keeps each window's data in one place in memory, which is a little faster for very large `n`. For 4 · 10^4 windows either is far inside the limit.

Let's check the rule on Example 2. The windows are 1 `[-9, -7]`, 2 `[-7, -7]`, 3 `[5, 6]` and 4 `[-7, -7]`. Windows 1, 2 and 4 share the end -7, which is smaller than 6. Among them, -7 > -9, so 2 and 4 go before 1. Windows 2 and 4 tie on both values, and 2 < 4. Then window 3. The order is 2, 4, 1, 3. Correct.

Now the tempting wrong turns. The first one is to compare the start the same way as the end: `l[a] < l[b]`. It feels natural to write every level with `<`. **But this gives the wrong answer!** In Example 1 the group that ends at 50 comes out as 1, 3, 4: the longest window first, the opposite of the rule. Every other level is right, so the bug hides until 2 windows share an end.

The second wrong turn is the **subtracting comparator**. Many people learn Java sorting with `return a.r - b.r;`. Say the fields are `long`. `compare` must return an `int`, so the code becomes `return (int) (a.r - b.r);`. The difference itself is computed correctly in `long`. The cast is the problem: it keeps only the low 32 bits.

Take Example 3. Window 1 ends at 2 · 10^9 and window 2 ends at −10^9. The difference is 3 · 10^9 = 3000000000. In 32 bits that becomes 3000000000 − 4294967296 = −1294967296, a negative number. So the comparator says window 1 goes before window 2, which is false. The order comes out wrong, and on bigger inputs Java's sort can even throw "Comparison method violates its general contract!", because the answers contradict each other.

The same trap waits with plain `int` fields. `2000000000 - (-1000000000)` overflows an `int` and wraps to a negative number. Only differences up to 2147483647 are safe. Here they reach 4 · 10^9.

> **Note:** A Java comparator should return `Integer.compare` or `Long.compare`, never a subtraction. A subtraction works on small numbers and breaks silently on big ones.

The third, quieter question is the number level. Is it needed at all? Java's `Arrays.sort` on objects is **stable**: equal items keep their input order, so 2 equal windows would stay in number order anyway. C++ `std::sort` is **not** stable: it may swap equal items. Writing `a < b` as the last level makes the rule complete, so the answer does not depend on which sort you use.

## Writing The Solution

If the rule is clear, the code is short. Sanity checks first:

- Is the end compared with `<`, so the earlier end goes first?
- Is the start compared with `>` (C++) or with swapped sides (Java), so the later start goes first?
- Is the number the last level, so 2 different windows are never "equal"?
- Does the comparator only compare, with no subtraction anywhere?
- In C++, does the lambda capture `[&]`, so the arrays are not copied?
- Is the input read fast, and the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code match line by line. Both read the times into 2 arrays, sort the numbers 0 to n − 1 with the comparator, and print each number plus 1. The C++ code stores the times as `long long` and Java as `long`. An `int` would hold every time here, but `long` costs nothing and leaves room if the limits grow. In C, the reference uses a `struct` with the 2 times and the number, and a `qsort` compare function that returns −1 or 1 from comparisons. A C `qsort` compare function has the same rule as Java's: negative, 0 or positive, and the same subtraction trap.

> **Note:** In C++, `sort` needs a strict rule: `comp(x, x)` must be false. Writing `<=` instead of `<` breaks that, and `std::sort` can then read outside the array and crash.

## Testing / Reflection

Let's run the code on 4 windows: `[-5, 10]`, `[3, 10]`, `[-8, 2]` and `[3, 10]`. We watch each key being stored, the sort, and the review list.

[[visual:window-dry-run]]

The keys are (10, 5, 1), (10, -3, 2), (2, 8, 3) and (10, -3, 4). After the sort, (2, 8, 3) is first, because 2 is the smallest end. The other 3 share the end 10. The 2 keys with −3 come before the key with 5, because they start later. Between them, number 2 goes before number 4. The review is 3, 2, 4, 1.

**Time complexity:** O(n log n) comparisons for the sort, about 6 · 10^5 for n = 4 · 10^4. Each comparison looks at up to 3 pairs of numbers, so it is O(1). Reading and printing are O(n).

**Space complexity:** O(n) for the 2 arrays, the numbers and the output.

Interesting observations:

- **The comparator is the whole problem.** Every wrong solution calls the same sort. It only answers the question "who goes first?" wrongly.
- **One sign turns a level around.** `>` instead of `<` in C++, swapped sides in Java, a minus sign in a Python key.
- **Comparing is safe, subtracting is not.** `Long.compare` and `<` work for every value. A difference has to fit in the return type.

How we tested it:

- The brute force, a plain selection sort with the rule written out, checked every small test.
- Tests with only 3 different ends and many starts catch a start that goes the wrong way.
- Tests with only 5 different windows, each repeated many times, check the number level.
- Tests where every time is within 10^4 of −2 · 10^9 or 2 · 10^9 catch the subtracting comparator.
- Windows of length 0 (`l = r`) and windows at the extreme times check the limits.

Common mistakes:

- Comparing the start with `<`, like the end.
- Returning `(int) (a.r - b.r)` or `a.r - b.r` from a Java comparator.
- Calling `.reversed()` at the end of a Java comparator chain, which reverses every level.
- Using `<=` in a C++ comparator.
- Sorting with an `int[]` in Java: `Arrays.sort` with a comparator needs an `Integer[]`.

Related problems in this chapter: `sort-heights-desc` (1 key, big first, with a comparator) and `closest-gap-pairs` (sort first, then look at neighbours).

Interview follow-ups:

- **What if you must pick as many windows as possible that do not overlap?** Sort by end, then take each window that starts after the last taken window ends. Sorting by end is exactly the first level of our rule.
- **What if the review should be by length, the shortest first?** The length `r − l` can be 4 · 10^9, so compute it in `long long` or `long` before you compare.
- **What if `n` is 10^7 and memory is tight?** Pack each window into one 64-bit key and sort plain numbers, or sort an array of structs in C++ to avoid the extra index lookups.
- **What if the times can be as big as 9 · 10^18?** `<` and `Long.compare` still work. Any difference would overflow even a `long`.

**Revision card:** sort the numbers with 1 comparator, end `<`, start `>`, number `<`; in Java use `Long.compare` with swapped sides for the start, never a subtraction; O(n log n).

**A comparator answers one question, "who goes first?", and it must answer it by comparing, never by subtracting.**
