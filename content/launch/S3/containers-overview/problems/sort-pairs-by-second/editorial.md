## Problem

**Each order is a pair `(a, b)`: an order number and a delivery day. Print the orders sorted by the day `b`, and for equal days by the order number `a`.**

```
Input:
5
104 3
107 2
109 3
102 5
101 2

Output:
101 2
107 2
104 3
109 3
102 5
```

Day 2 is the earliest, and 2 orders are due then: 107 and 101. The smaller number, 101, goes first, even though it came last in the input. Then day 3 with 104 and 109, and then day 5 with 102.

## Understand The Problem

This is a sorting problem with 1 twist: the field we sort by is the **second** number of each line, not the first. That twist decides which container trick fits. Let's read slowly first.

> **Note:** In an interview, always ask: "What decides the order when 2 items have the same key?" Here the answer is "the smaller order number". Without that rule the output would not be unique, and most wrong answers in this problem come from a missing or wrong tie rule.

Break the statement into parts:

- **An order is 2 numbers that belong together.** `a` and `b` describe 1 slip. If we sort the days alone, we lose which order each day belongs to.
- **The main key is the day `b`.** Earlier days come first.
- **The tie key is the order number `a`.** Only when 2 days are equal do we look at `a`.
- **Order numbers are all different.** So the day and the number together fix the place of every order.
- **We print `a b`.** The output keeps the input layout: number first, day second.

The shape of the solution, before we know it:

```
read n pairs (a, b)
sort them: by b, then by a
print each as "a b"
```

### Questions about the input

- How many orders? **From 1 to 5 · 10^4.**
- How big are the numbers? **`a` up to 10^9, `b` up to 10^6.** Both fit in an `int`, whose limit is about 2.1 · 10^9.
- Can 2 orders share a day? **Yes, many can.** That is what the tie rule is for.
- Can 2 orders share a number? **No.** Every order number is different.

### Questions about the output

- How many lines? **Exactly `n`.**
- Is it unique? **Yes.** No 2 orders have the same number, so no 2 orders tie on both keys.

Why is this problem in a chapter about containers and not in the chapter about sorting? Because the hard part is not the sort. The library sort is already written. The hard part is choosing the shape of each item, a pair, a tuple or a record, so that the sort sees the right key first. Get the shape right and the sort is 1 line.

So the task is: sort pairs by their second field, then their first. Let's see how the containers can do that with the least code.

## Coming Up With The Solution

Let's sort a few small boards by hand.

**Example 1:** `104 3`, `107 2`, `109 3`, `102 5`, `101 2` → `101 2`, `107 2`, `104 3`, `109 3`, `102 5`.

**Why this example?** Both keys matter. The days put day 2 before day 3 before day 5. Inside day 2, the order numbers put 101 before 107, which is the opposite of the input order. A sort that ignores ties keeps 107 first and fails here.

**Example 2:** `30 7`, `10 7`, `40 7`, `20 7` → `10 7`, `20 7`, `30 7`, `40 7`.

**Why this example?** Every day is the same, so the main key never decides anything. The whole order comes from the tie key.

**Example 3:** `1 900000`, `2 500000`, `3 1` → `3 1`, `2 500000`, `1 900000`.

**Why this example?** The order numbers go up while the days go down. So sorting by the wrong field gives exactly the opposite of the right answer. Here a sort by `a` leaves the list as it is, and that is wrong.

What did we do by hand each time? We looked at 2 slips and asked: **which one comes first?** We compared the days. If they were different, we were done. If they were the same, we compared the order numbers. That is the same way a dictionary orders words: first letter first, the second letter only on a tie. It is called **lexicographic order** on the pair (day, number).

Observations:

- The rule compares `b` first and `a` second.
- The input gives `a` first and `b` second.
- So the rule looks at the 2 fields in the **opposite** order from how they arrive.

That last point is the key to the C++ trick below.

### Brute force

The plain way is how you would sort paper slips. Find the slip that comes first, put it on the board, and repeat with the rest:

```
while slips are left:
    best = first slip left
    for each slip s left:
        if s.b < best.b, or (s.b == best.b and s.a < best.a):
            best = s
    write best on the board, remove it
```

This is **selection sort**, and it is clearly correct: every round writes the slip that should come next. But each round looks at every slip that is left. In total that is about n · (n − 1) / 2 comparisons, about 1.25 · 10^9 for n = 5 · 10^4. That is several seconds in C++ and far longer in Python.

> **Note:** The brute force is still useful. Its rule is written out in plain words, so we trust it. We run it on small tests to check the fast solution, which hides its rule inside a container.

### Optimal

Every library has a sort that makes about n · log2(n) comparisons: about 5 · 10^4 · 16 = 8 · 10^5 here. We only have to tell it our rule. The neat part is that, in C++, a container already knows a rule that is almost ours.

**C++: let `pair` do the work.** A `pair<int, int>` has 2 fields, `.first` and `.second`. Its `<` is lexicographic: it compares `.first`, and only on a tie `.second`. That is our rule, except that our main key is the day. So we put the day first:

```cpp
vector<pair<int, int>> orders(n);
orders[i] = {b, a};                     // day first, order number second
sort(orders.begin(), orders.end());     // by b, then by a
for (const auto& [b, a] : orders) print(a, b);   // swap back for the output
```

We read `a` and `b` as they come, store them as `(b, a)`, and call the plain `sort()`. No compare function at all. When we print, we read the pair back as `[b, a]` and write `a` first. The `const auto& [b, a]` line is a **structured binding**: it gives the 2 fields of each pair their own names, and the `&` means nothing is copied.

Let's check Example 1. The pairs are (3, 104), (2, 107), (3, 109), (5, 102) and (2, 101). Sorted: (2, 101), (2, 107), (3, 104), (3, 109), (5, 102). Swapped back for printing, that is exactly the expected board.

How does `<` decide between 2 of these pairs? Take (2, 107) and (2, 101). The first fields are both 2, so it moves on to the second fields: 101 < 107, so (2, 101) is smaller. Now take (3, 104) and (2, 107). The first fields differ, 2 < 3, so (2, 107) is smaller, and the second fields are never looked at. That is our rule word for word: the day decides, and the number speaks only on a tie.

Now the tempting wrong turn. Many people store the pair the way the input gives it:

```cpp
orders[i] = {a, b};                     // as read
sort(orders.begin(), orders.end());
```

**But this gives the wrong answer!** The pair now compares `.first`, which is the order number. So the board is sorted by `a`, and the days are ignored unless 2 numbers tie, which never happens here. In Example 3 this prints `1 900000`, `2 500000`, `3 1`, the input order, when the right board starts with `3 1`. The container did exactly what we told it. We told it the wrong field.

> **Note:** When you sort pairs in C++, ask "which field is `.first`?" before you call `sort()`. The default order of a pair is lexicographic: first field, then second. If your main key is not first, swap the fields when you store them, not when you compare.

**Java: a record and 1 short comparator.** Java has no `pair` class for this. A `record` is the natural replacement: it is a tiny class with named fields that never change, and Java writes the constructor and the getters `a()` and `b()` for us:

```java
record Order(int a, int b) {}
Order[] orders = new Order[n];
orders[i] = new Order(a, b);
Arrays.sort(orders, Comparator.comparingInt(Order::b).thenComparingInt(Order::a));
```

A record does not know how to compare itself, so we pass the rule to `Arrays.sort`. Read the last line as a sentence: "compare by the int `b`, and then, on a tie, by the int `a`". `Order::b` means "call `b()` on an order". This is a first look at comparators. The next chapter builds them in full; here this 1 line is all we need. A nice side effect: in Java we keep the fields in their natural order, `a` and then `b`, because the comparator says which one counts first.

Could we use `int[][]` instead, with each row `{a, b}`? Yes: `Arrays.sort(rows, (x, y) -> ...)` sorts it with a compare function. But then the code says `x[1]` and `x[0]`, and the reader has to remember which index is the day. With the record it says `b()` and `a()`. For a rule with 2 keys, the names help more than they cost.

The second wrong turn is to stop after the first part:

```java
Arrays.sort(orders, Comparator.comparingInt(Order::b));   // no tie rule
```

On days that differ this is right. On equal days it gives no answer, and the sort is free to leave the orders in any order its method produces. Java's sort for objects is **stable**: equal items keep their input order. So in Example 1 it prints `107 2` before `101 2`, because 107 came first in the input. C++ `std::sort` is not even stable, so the tied orders could come out in any order at all. Either way, a rule with a missing level is a wrong rule.

**Why not 2 arrays?** You could read the numbers into `A[]` and `B[]`. But sorting `B[]` alone breaks the link: after the sort you no longer know which `a` belongs to which day. The whole point of the pair or the record is that 1 order is 1 value, and the sort moves both numbers together.

**Value or reference?** A `vector<pair<int, int>>` keeps all the pairs inside the vector, 8 bytes each, side by side. Swapping 2 pairs copies 8 bytes. An `Order[]` in Java keeps **references** to `Order` objects on the heap; the sort swaps references and the objects stay where they are. For 5 · 10^4 orders both are fast.

> **Note:** There is an old trick that avoids objects in Java: pack each order into 1 `long`, with the day in the high bits and the number in the low bits, `key = (long) b << 30 | a`. Since a ≤ 10^9 < 2^30, the numbers never overlap. Sorting a `long[]` then sorts by day and then by number. Note the cast: `b << 30` in `int` would overflow, because 10^6 · 2^30 is about 10^15. It is fast, but the record says what it means, so we keep the record.

## Writing The Solution

Check these points before you write the code:

- In C++, is each pair stored as **`(b, a)`**, day first?
- In C++, do you print **`a` then `b`** when you read the pair back?
- In Java, does the comparator have **both** parts: `comparingInt(Order::b)` and `thenComparingInt(Order::a)`?
- Is the input read fast? There are up to 5 · 10^4 lines. The C++ reference reads all input with 1 `fread`; the Java reference reads bytes and avoids `Scanner`.
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ and Java code differ in 1 idea only. C++ swaps the fields so the built-in order of `pair` is our rule. Java keeps the fields and passes the rule as a comparator. C uses a `struct` and a `qsort` compare function that compares `b`, then `a`, and returns −1, 0 or 1 without subtracting. Python stores tuples `(b, a)` and calls `sort()`: a tuple compares field by field, just like a C++ pair, so it is the same trick. JavaScript passes a compare function that subtracts; that is safe there, because the values are far below 2^53.

## Testing / Reflection

Let's run the Python reference on 4 orders: `42 3`, `17 1`, `35 3` and `28 1`. Watch each order go in as a pair with the day first, and come out in board order.

[[visual:tailor-board-dry-run]]

The pairs go in as (3, 42), (1, 17), (3, 35) and (1, 28). After the sort they are (1, 17), (1, 28), (3, 35), (3, 42). Day 1 comes first, and inside day 1 the number 17 beats 28. Day 3 follows, with 35 before 42. Each pair is swapped back when it is printed, so the board reads `17 1`, `28 1`, `35 3`, `42 3`.

Notice what the sort really compared. On day 1 the pairs (1, 17) and (1, 28) tied on the first field, so the second field decided. Between (1, 28) and (3, 35) the first field decided at once. The swap back at the end costs nothing: it is only the order in which we write the 2 numbers.

**Time complexity:** O(n log n) for the sort, about 8 · 10^5 comparisons for n = 5 · 10^4, plus O(n) to read and print. Each comparison looks at no more than 2 fields.

**Space complexity:** O(n) for the pairs and the output.

Interesting observations:

- **The order of the fields is the order of the keys.** For a pair or a tuple, the field you put first is the field that counts first.
- **We wrote no compare function in C++.** Storing the data in the right shape was enough.
- **Stable does not mean correct.** A stable sort keeps ties in input order. That is only right when the problem says so.

How we tested it:

- The brute force, a plain selection sort, checked every small test, with only 5 different days so that ties are everywhere.
- Edge tests where the input is already sorted, reversed, sorted by `a` but reversed by `b`, and all on 1 day.
- Large tests where the order numbers rise while the days fall, which catches the `(a, b)` pair. Another large test has every day group in falling number order, which catches the missing tie rule.

Common mistakes:

- Storing `(a, b)` in C++ and calling the default sort.
- Leaving out `thenComparingInt` in Java.
- Swapping the fields for the sort and forgetting to swap back for the output.
- Sorting 2 separate arrays and breaking the pairs apart.
- Writing `x[0] - y[0]` style compare functions in Java on values that can be far apart; with `comparingInt` that risk is gone.

Related problems in this chapter: `best-pair-score` (pairs as 1 value) and `three-key-ranking` (the same idea with 3 keys, where a tuple or a record with a longer comparator does the job).

Interview follow-ups:

- **What if the latest day must come first, but ties still go by the smaller number?** In C++ store `(-b, a)`: a larger day becomes a smaller key. That is safe here, because b ≤ 10^6. In Java write `Comparator.comparingInt(Order::b).reversed().thenComparingInt(Order::a)`. `reversed()` turns round only the part built so far, the day; the tie part added after it stays ascending.
- **What if we must print how many orders are due each day?** After the sort, equal days sit next to each other. 1 pass that counts each run of equal days gives the answer in O(n).
- **What if `b` is at most 10^6 and `n` is 10^7?** Then a bucket per day is faster: make 10^6 + 1 lists, put each order number into the list of its day, and sort only inside each list. Days are then in order for free.
- **What if the shop wants ties kept in the order the slips came in?** Then the input order is the tie rule, and the "wrong" Java line above becomes right. In Java, `Arrays.sort` with only `comparingInt(Order::b)` is stable, so it does exactly that. In C++, `std::sort` is not stable, so use `std::stable_sort` with a compare function that looks at the day only. Same data, different rule, different call.
- **What if order numbers could repeat?** Then 2 orders could tie on both keys and print the same line, so the output is still unique. Nothing in the solution changes.

**Revision card:** C++: `pair (b, a)` + plain `sort()`, print `a b`. Java: `record Order(a, b)` + `comparingInt(Order::b).thenComparingInt(Order::a)`. O(n log n). Never sort `(a, b)` by default, never drop the tie rule.

**Put the key that counts first in the first field, and the container's own order does the sorting for you. Then check the tie rule, because that is where the wrong answers hide.**
