## Problem

**Given the balances of accounts 1 to `n`, print the account numbers from the lowest balance to the highest; equal balances go by the smaller account number.**

```
Input:
5
300 -50 300 0 -50

Output:
2 5 4 1 3
```

The lowest balance is −50, and 2 accounts have it: account 2 and account 5. The smaller number goes first, so 2 and then 5. Next comes account 4 with 0. Last are accounts 1 and 3, both with 300, again in number order.

## Understand The Problem

Let's not jump to code. We know how to sort numbers. The twist here is that we must print **where** each number was, not the number itself. Let's read the statement slowly.

Break the statement into parts:

- **An account is a number and a balance.** The account number is just the position of the balance in the input line: the 1st balance belongs to account 1, the 2nd to account 2, and so on.
- **We sort by balance, but we print account numbers.** The balances decide the order. The output never shows a balance.
- **Equal balances have a rule.** The smaller account number goes first. So the order is fully fixed: no 2 accounts share a number.
- **Balances can be negative.** An account that borrowed more than it holds has a balance below 0, and it comes before every account at 0 or above.

The shape of the solution, before we know it:

```
read the balances -> sort the account numbers by their balances -> print the account numbers
```

> **Note:** This task has a name: **argsort**, short for "the arguments that sort". It means "give me the positions in sorted order, not the sorted values". Python's NumPy even has a function with that name. It appears in ranking, in printing results with their IDs, and in many greedy problems.

### Questions about the input

- How many accounts? **From 1 to 5 · 10^4.**
- How big is a balance? **From −2 · 10^9 to 2 · 10^9.** A 32-bit `int` holds values up to 2147483647, so each balance fits. But keep this in mind: the **difference** of 2 balances can be as large as 4 · 10^9. That does not fit. We will see why it matters.
- Can balances repeat? **Yes.** Many accounts can hold the same amount.

### Questions about the output

- How many numbers? **`n`**, on 1 line, separated by spaces.
- Is the order unique? **Yes.** The balance decides, and when it ties, the account number decides.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's order a few small banks by hand.

**Example 1:** balances `300 -50 300 0 -50` → `2 5 4 1 3`.

**Why this example?** It has 2 ties, one at the bottom (−50) and one at the top (300). In both ties the smaller account number must go first. It also has a negative balance and a 0, so the sign of the balance matters.

**Example 2:** balances `7 6 5 4` → `4 3 2 1`.

**Why this example?** Every balance is different, and they go down. So the answer is the account numbers turned around. A program that prints the account numbers in input order, or that sorts the account numbers by themselves, fails here.

**Example 3:** balances `2000000000 -2000000000 0` → `2 3 1`.

**Why this example?** It uses the 2 extreme balances. The gap between them is 4 · 10^9, more than an `int` can hold. A comparator that decides by subtracting 2 balances gets the wrong sign here, as we will see.

What did we do by hand each time? We did **not** move the balances. We looked at the account numbers and asked, for 2 of them: whose balance is lower? If the balances were the same, we asked: whose number is smaller? Then we wrote the account numbers in that order.

Observations:

- What we put in order is the list of **account numbers**, not the list of balances.
- To compare 2 account numbers, we look up their balances. The account number is like a pointer into the balance list.
- When the balances tie, the account numbers themselves break the tie.

### Brute force

The plain way is how you would make the list by hand. Look at all accounts that are left, pick the one that should come next, write its number, cross it out, and repeat.

```
left = all accounts
while left is not empty:
    best = the first account in left
    for each account a in left:
        if bal[a] < bal[best], or (bal[a] == bal[best] and a < best):
            best = a
    print best and remove it from left
```

This is **selection sort**, and it is clearly correct: each time it prints the account that belongs next.

It needs about n · (n − 1) / 2 checks. For n = 5 · 10^4 that is about 1.25 · 10^9 checks. In Python that takes many minutes. We keep it only to check the fast solution on small tests.

Now the first tempting wrong turn. "Sorting is fast, so let's sort the balances, and then find each balance's account number again." For Example 1 the sorted balances are −50, −50, 0, 300, 300. Now we look up "which account has −50?" Say we keep a map from balance to account number. Account 2 and account 5 both have −50, so the map can hold only 1 of them, the last one written: 5. **But this gives the wrong answer!** It prints `5 5 4 3 3`. Account 5 appears 2 times and account 2 never. Once we sort the bare balances, the link between a balance and its account is gone, and ties make it impossible to get back.

A variant of the same idea searches the input line for each sorted balance, with `find` in C++ or `indexOf` in Java. It fails the same way from the other side: it always finds the **first** account with that balance, so it prints `2 2 4 1 1`. And each search walks the whole line, so it is also O(n^2). Patching it with "mark the account as used" makes it correct, but still slow. The real problem is that we sorted the wrong thing.

### Optimal

The fix is our observation: **sort the account numbers, and let the comparator read the balances.**

We make an array of positions `order = [0, 1, 2, …, n − 1]`. Then we sort `order` with this rule for 2 positions `i` and `j`:

- if `bal[i] != bal[j]`: `i` goes first when `bal[i] < bal[j]`;
- else: `i` goes first when `i < j`.

At the end we print each position + 1, because positions start at 0 and account numbers at 1.

**C++: a lambda that captures by reference.** The comparator needs to see the `bal` vector. A lambda can "capture" variables from around it. `[&]` captures them **by reference**: the lambda uses the same `bal`, it does not copy it.

```cpp
vector<int> order(n);
iota(order.begin(), order.end(), 0);       // 0, 1, 2, ..., n - 1
auto before = [&](int i, int j) {
    if (bal[i] != bal[j]) return bal[i] < bal[j];
    return i < j;
};
sort(order.begin(), order.end(), before);
```

Why is this comparator correct? It answers "does `i` go before `j`?" and follows our 2 rules in order. It is **strict**: for `i == j` both checks are false, so it never says "i before i". And it never calls 2 different positions equal, because they always differ in `i < j`. So there is exactly 1 sorted order, and `sort` must find it.

Why `[&]` and not `[=]`? `[=]` would copy `bal` into the lambda. Worse, `sort` passes the comparator around by value inside its code, so the copy can be made many times. With 5 · 10^4 balances that is slow and wasteful. `[&]` copies nothing.

> **Note:** `std::sort` is **not stable**: items the comparator calls equal can come out in any order. If the lambda checked only `bal[i] < bal[j]`, accounts 2 and 5 in Example 1 could come out as 5, 2. Our tie-break `i < j` makes the rule decide every pair, so stability no longer matters.

Let's check the rule on Example 1. The balances are `bal = [300, -50, 300, 0, -50]` at positions 0 to 4. Compare positions 1 and 4: both balances are −50, so the tie-break decides, and 1 < 4 puts 1 first. Compare positions 4 and 3: −50 < 0, so 4 goes before 3. Compare positions 0 and 2: both 300, and 0 < 2. The sorted positions are 1, 4, 3, 0, 2, and adding 1 gives `2 5 4 1 3`. That is the expected output.

**Java: an `Integer[]` and `Integer.compare`.** A Java `Comparator` works on objects, so the positions must be `Integer`, not `int`:

```java
Integer[] order = new Integer[n];
for (int i = 0; i < n; i++) order[i] = i;
Arrays.sort(order, (i, j) -> bal[i] != bal[j] ? Integer.compare(bal[i], bal[j]) : Integer.compare(i, j));
```

The lambda can read `bal` because it never changes after it is filled; Java calls that "effectively final". `Integer.compare(x, y)` returns a negative number when `x < y`, 0 when equal, and a positive number when `x > y`. A negative result means "the first argument goes first".

Here comes the second tempting wrong turn: writing `bal[i] - bal[j]` instead of `Integer.compare`. It is shorter, and it works on small numbers. Take Example 3: `bal[0] = 2000000000` and `bal[1] = -2000000000`. The true difference is 4 · 10^9. An `int` cannot hold it, so it wraps around: 4000000000 − 4294967296 = −294967296. That is negative, so the comparator says "account 1 goes before account 2", and the richest account lands in front of the poorest. Java may even throw "Comparison method violates its general contract!", because the rule is no longer consistent.

`Arrays.sort` on objects is stable in Java, so the tie-break by `i` is not strictly needed there. We still write it: the rule then says exactly what the statement says, and it works the same in every language.

**Java without boxing: pack 2 numbers into 1 `long`.** Boxing 5 · 10^4 positions into `Integer` objects is fine here, but there is a faster trick. Shift each balance to be at least 0, put it in the high part of a `long`, and the position in the low part:

```java
long[] key = new long[n];
for (int i = 0; i < n; i++) key[i] = ((long) bal[i] + 2000000000L) * 65536 + i;
Arrays.sort(key);
// the position is key[i] % 65536
```

The shifted balance is between 0 and 4 · 10^9, and 65536 is bigger than any position, so the low part never spills into the high part. Comparing 2 keys compares the balances first and the positions second: exactly our rule. The largest key is about 2.6 · 10^14, far inside a `long`. Note the `(long)` before the addition; without it, `bal[i] + 2000000000` would overflow as an `int` first.

**Python and JavaScript.** In Python, `order.sort(key=lambda i: (bal[i], i))` sorts the positions by a tuple key: balance first, position second. In JavaScript, `order.sort((i, j) => (bal[i] !== bal[j] ? bal[i] - bal[j] : i - j))` works, because JavaScript numbers hold 4 · 10^9 exactly; there is no 32-bit wrap.

There is also a shortcut that is worth knowing: sort pairs `(bal[i], i)` with the default order. It is the same idea, written as data instead of a comparator. The index array is better when each record is big, because the sort then moves only small integers.

## Writing The Solution

If the rule is clear, the code is short. Sanity checks first:

- Do we sort the **positions**, not the balances?
- Does the comparator compare `bal[i]` with `bal[j]`, and only then `i` with `j`?
- In C++, is the capture `[&]`?
- In Java, is it `Integer.compare`, never a subtraction?
- Do we print position + 1?
- Is the input read fast, including the minus sign, and the output built in 1 string?

[[code-tabs]]

The C++ and Java code match: read, fill the positions, sort them with the 2-step rule, print. Both readers handle the minus sign by hand: they skip to a digit or a `-`, remember the sign, read the digits, and apply the sign at the end. In C, `qsort` cannot take a lambda, so the reference keeps a global pointer to the balances, and the compare function reads `bal[i]` and `bal[j]` through it. It returns `(x > y) - (x < y)`, which is −1, 0 or 1 and never overflows.

The output is up to 5 · 10^4 numbers on 1 line. Each reference builds it in 1 string or `StringBuilder`, with a space after every number, and then turns the last space into a newline. That way there is no extra space at the end of the line, and the whole line is written at once.

> **Note:** Never return `a - b` from a compare function when `a` and `b` can be far apart. It looks clever, but it overflows. In C++ the comparator returns a `bool`, so the problem does not come up; in Java and C, where compare returns an `int`, use `Integer.compare` or `(a > b) - (a < b)`.

## Testing / Reflection

Let's run the code on 5 balances: `40 -10 40 -70 -10`. We watch the positions, the sort, and the account numbers as they are printed.

[[visual:argsort-dry-run]]

The positions start as 0, 1, 2, 3, 4, and the balances stay where they are. After the sort, position 3 is first, because its balance −70 is the lowest. Then positions 1 and 4 tie on −10, and 1 < 4 puts 1 first. Then positions 0 and 2 tie on 40, and 0 goes first. So the order is 3, 1, 4, 0, 2, and adding 1 prints 4, 2, 5, 1, 3.

**Time complexity:** O(n log n) for the sort, about 8 · 10^5 comparisons for n = 5 · 10^4. Each comparison reads 2 balances and maybe 2 positions, so it is O(1). Reading and printing are O(n).

**Space complexity:** O(n) for the balances, the positions and the output.

Interesting observations:

- **Sort what you print.** We print positions, so we sort positions. The values are only used inside the comparator.
- **A tie-break by position makes any sort behave like a stable one.** That is why the C++ code is correct even though `std::sort` is not stable.
- **Subtraction is not comparison.** `a - b` has the right sign only while it fits in the type.

How we tested it:

- The brute force, a selection sort with the rule written out, checked every small test.
- Tests with many equal balances catch both the "1 position per balance" lookup and a comparator without the tie-break.
- The missing tie-break hides on tiny inputs. For about 16 items or fewer, the usual `std::sort` finishes with insertion sort, which happens to keep equal items in order. So the bug only shows on longer lists, and our tests have lists of 30, 40 and 5 · 10^4 accounts with many ties.
- Tests with balances of 2 · 10^9 and −2 · 10^9 catch `bal[i] - bal[j]` in Java.
- Balances that go down, and only negative balances, check the order and the sign.

Common mistakes:

- Sorting the balances and losing the account numbers.
- Leaving out the tie-break and trusting `std::sort` to keep the input order.
- Returning `bal[i] - bal[j]` from a Java comparator.
- Capturing `bal` by value, `[=]`, which copies it again and again.
- Printing the position instead of position + 1.

Related problems in this chapter: `stable-roll-call` (equal keys must keep their input order) and `kth-after-sort` (1 sort, then many questions).

Interview follow-ups:

- **What if you need the rank of each account instead: "account 1 is 4th"?** After sorting `order`, walk it: `rank[order[p]] = p + 1`. This "inverse" array tells, for each account, its place in the list. It is O(n) extra.
- **What if the order is from the highest balance down, but ties still go by the smaller number?** Change only the first rule: `return bal[i] > bal[j];` when they differ. Keep `i < j` for ties. Do not just reverse the whole list, because that would also reverse the ties.
- **Can `stable_sort` remove the tie-break?** Yes, here. `stable_sort` keeps equal items in their starting order, and `order` starts as 0, 1, 2, …, which is already the tie order we want. So `stable_sort` with only `bal[i] < bal[j]` gives the same answer. The explicit tie-break is still clearer.
- **What if each account also has a name and a branch, and you must print all 3?** Sort the positions the same way and print `name[i]`, `branch[i]` and `bal[i]` for each position. The data never moves; only the small index array does.
- **What if the values are names instead of balances?** Nothing changes in the shape. The lambda compares `name[i]` with `name[j]` (in Java `name[i].compareTo(name[j])`), and ties still go by `i < j`. Sorting positions is even more useful here, because moving long strings around is slower than moving small integers.
- **What if you only need the 10 lowest accounts?** Use `partial_sort` on `order` with the same lambda. It puts the first 10 in place in about O(n log 10) time.

**Revision card:** sort an index array with a comparator that reads the values: C++ `[&](int i, int j) { return bal[i] != bal[j] ? bal[i] < bal[j] : i < j; }`, Java `Integer[]` with `Integer.compare`; O(n log n); never sort the bare values, never skip the tie-break, never subtract.

**When the answer is "where", sort the positions and let the comparator look up the values.**
