## Problem

**You get `n` numbers. Put them in a row, in any order you like, so that writing them one after another gives the biggest possible number. Print that number, and print `0` if it is made only of zeros.**

```
Input:
5
7 76 709 8 7

Output:
87776709
```

8 goes first, because it starts with the biggest digit. Then the 2 cards with 7, then 76, then 709. Why is 7 before 76? Because 7 then 76 gives 776, and 76 then 7 gives 767, and 776 is bigger.

## Understand The Problem

Let's read the task slowly. It looks like "sort big to small", but it is not.

- **Every number is a piece of text.** We never add the numbers; we write them side by side. So it is natural to keep them as strings.
- **The answer is huge.** The total length can be 5 · 10^5 digits. No `long long` can hold it. We build the answer as a string and print it.
- **Every order gives the same length.** All orders use the same digits, so every result has the same number of digits. For 2 strings of digits with the same length, the bigger string in dictionary order is the bigger number. So "biggest number" means "biggest string" here.
- **No leading zeros in the input.** A number starts with 0 only if it is 0 itself.
- **All zeros is special.** If every number is 0, the joined text is `000…0`, and the number is just `0`.

The shape of the solution:

```
read n numbers as strings -> sort them with the right rule -> join -> print, or print 0 if it starts with 0
```

> **Note:** "Biggest number" problems often hide a string problem. When every candidate has the same length, comparing numbers and comparing strings are the same thing, and strings never overflow.

### Questions about the input

- How many numbers? **From 1 to 10^5.**
- How long can they be? **Each has at least 1 digit, and all together have at most 5 · 10^5 digits.**
- Can there be repeats? **Yes**, like the 2 sevens in Example 1.
- Can a number be 0? **Yes.** 0 is the only number that starts with the digit 0. It always goes last among numbers that are not 0, because r(0) = 0 is the smallest value, as we will see.

### Questions about the output

- What do we print? **1 line: the biggest number**, without leading zeros. If every number is 0, that is `0`.
- Is the answer unique? **Yes.** There may be several orders that give it, but the number itself is unique.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's try a few small rows by hand.

**Example 1:** `7 76 709 8 7` → `87776709`.

**Why this example?** It has 3 numbers that start with 7: 7, 76 and 709. Their order is the whole difficulty. 7 before 76 gives 776 against 767. 76 before 709 gives 76709 against 70976. Also, 8 is the shortest number but goes first. So neither "short first" nor "long first" is the rule.

**Example 2:** `4 42 45` → `45442`.

**Why this example?** It catches plain string sorting. Sorted from big to small as text, the order is 45, 42, 4, which gives 45424. But 45, 4, 42 gives 45442, which is bigger. 4 must go between 45 and 42, because 4 then 42 gives 442 and 42 then 4 gives 424.

**Example 3:** `0 0 0` → `0`.

**Why this example?** Every order gives the text `000`. As a number that is 0, and the output must be `0`, not `000`.

What did we really decide each time? We looked at **2 numbers** and asked: which one goes first? And we answered by trying both: write a then b, write b then a, and keep the bigger. That gives a rule for any pair: **a goes before b when a + b > b + a**, where + means "write side by side".

But is a rule for pairs enough? 2 things need checking. First, the rule must be a real order, so that a sort can use it. Second, the sorted order must be the best order of all, not just good for each pair. We will check both.

Observations:

- The rule compares a + b with b + a. Both have length |a| + |b|, so comparing them as strings is comparing them as numbers.
- If a + b = b + a, the 2 numbers can go in either order: the result is the same.
- The answer starts with 0 only if the first number is 0, and that happens only when every number is 0.

### Brute force

Try every order, join, and keep the biggest string.

```
best = ""
for each order p of the n numbers:
    s = join(p)
    if s > best: best = s
print "0" if best starts with "0" else best
```

It is clearly correct, because it looks at every order. But there are n! orders. For n = 10 that is 3,628,800 orders, and for n = 10^5 the number is far beyond anything. It is only useful for checking tiny tests.

### Optimal

**The rule as a comparator.** In C++ the shortest version is a lambda:

```cpp
sort(nums.begin(), nums.end(), [](const string& a, const string& b) {
    return a + b > b + a;
});
```

`sort` asks "does `a` go strictly before `b`?", and the lambda answers by building both joined strings and comparing them. Then we join the sorted strings and print, or print `0` if the result starts with 0.

**Why is this a strict weak ordering?** Here is the key idea. Read a + b as a number: it is a · 10^|b| + b, because writing b after a shifts a left by |b| digits. So

a + b > b + a
⇔ a · 10^|b| + b > b · 10^|a| + a
⇔ a · (10^|b| − 1) > b · (10^|a| − 1)
⇔ a / (10^|a| − 1) > b / (10^|b| − 1).

The last step divides both sides by the 2 positive numbers 10^|a| − 1 and 10^|b| − 1. Now give every number s the value r(s) = s / (10^|s| − 1). This value has a lovely meaning: it is the decimal **0.sss…**, s repeated forever. For example r(76) = 76 / 99 = 0.7676…, r(7) = 7 / 9 = 0.777…, and r(709) = 709 / 999 = 0.709709….

So our rule "a + b > b + a" is exactly "r(a) > r(b)": we are sorting real numbers from big to small. Comparing real numbers with > is irreflexive and transitive, and 2 numbers tie exactly when their r values are equal. That is a strict weak ordering, so `sort` can use it safely. In Example 1, r(8) = 0.888…, r(7) = 0.777…, r(76) = 0.7676… and r(709) = 0.709709…, which is the order 8, 7, 7, 76, 709.

Let's test the middle line on 7 and 76, with whole numbers only. a = 7 has 1 digit and b = 76 has 2. The left side is 7 · (100 − 1) = 693. The right side is 76 · (10 − 1) = 684. 693 > 684, so 7 goes first, which matches 776 > 767. The brute force uses exactly this whole-number check, so it checks our rule in a second way, with numbers instead of strings.

Ties really happen. r(12) = 12 / 99 and r(1212) = 1212 / 9999 = 12 / 99. And indeed 12 + 1212 = 121212 = 1212 + 12. For such a pair, either order gives the same text, so ties never change the answer.

> **Note:** A rule that only compares pairs is not automatically an order. "a + b > b + a" happens to be one, and the proof is the 0.sss… value. In an interview, say why your comparator is transitive; it is the question that separates a guess from a solution.

**Why is the sorted order the best one?** Use an exchange argument. Take any order, and suppose 2 neighbours x and y have x + y < y + x. Swap them. The part before them and the part after them do not move, and the middle part becomes bigger, so the whole number becomes bigger. So the best order has no such pair: every neighbour pair has r(x) ≥ r(y). That is exactly a sorted order by our rule, and all sorted orders give the same text, because ties can go either way. So the sorted order is the best.

**Java: the same rule as a `Comparator`.**

```java
Arrays.sort(nums, (a, b) -> (b + a).compareTo(a + b));
```

`compareTo` is negative when the left side is smaller. Here the left side is b + a, so the result is negative exactly when a + b is the bigger string, which is when a should go first. The 2 sides are swapped on purpose: that is how this comparator says "big first". Our reference writes the same rule as a small method `order(a, b)` that returns −1, 0 or 1.

**Python and JavaScript.** Python's `sort` takes a key, not a comparator, so we wrap a compare function with `functools.cmp_to_key`. The function builds a + b and b + a and returns −1, 0 or 1. JavaScript's `sort` takes a compare function directly. In both, strings compare by character codes, and for digits that is numeric order.

**Comparing without building the strings.** `a + b > b + a` creates 2 new strings for every comparison. That is fine here, but our C++ and Java references avoid it. Place i of a + b is `a[i]` while i < |a|, and `b[i − |a|]` after that. Place i of b + a is built the same way. We walk i from 0 and stop at the first difference. Most comparisons stop after a few digits, and nothing is copied.

Let's walk this on 76 against 709. The 2 joined strings are 76709 and 70976, and we never build them. At place 0, both give 7. At place 1, a + b gives 6, the 2nd digit of 76, and b + a gives 0, the 2nd digit of 709. 6 > 0, so we stop: 76 goes first. Only 2 places were read, out of 5. For a number of 10^5 digits compared with a short one, the walk usually stops just as early, which is why the long tests run fast.

Let's check the rule on Example 2. For 4 and 42: 442 > 424, so 4 goes first. For 4 and 45: 445 < 454, so 45 goes first. For 42 and 45: 4245 < 4542, so 45 goes first. The sorted order is 45, 4, 42, and the answer is 45442. Correct.

Now the tempting wrong turns.

The first wrong turn is to sort the strings from big to small and join them. It looks right for numbers like 9, 5, 3. **But this gives the wrong answer!** Take 3 and 30. As text, "30" > "3", because "3" is a prefix of "30", so the sort puts 30 first and builds 303. But 330 is bigger. In Example 2 this way gives 45424 instead of 45442. Plain text order says nothing about what happens when one number is joined with another.

The second wrong turn is to sort by value, biggest first. With 9 and 10, it puts 10 first and builds 109, but 910 is bigger. A longer number is not more useful at the front; the first digits matter most.

The third wrong turn is to forget the zeros. The order is right, but for `0 0 0` the joined text is `000`. The output must be the number, `0`. One check after joining fixes it: if the first character is 0, print 0.

> **Note:** In C++ write `a + b > b + a`, never `>=`. With `>=`, 2 equal numbers would each "go before" the other, which breaks the strict weak ordering. Then `sort` may read outside the array, and with many equal numbers that can crash.

## Writing The Solution

Sanity checks first:

- Are the numbers kept as strings, never converted to `int` or `long long`?
- Does the comparator say "a first" exactly when a + b is the bigger string, and use `>`, not `>=`?
- Is the answer built in 1 string and printed once?
- If the first character of the answer is 0, do we print a single 0?
- Does a single number work, including the single number 0?

[[code-tabs]]

Which sort runs under the hood does not matter for correctness. C++ `sort` is an introsort, a quick sort that switches to heap sort if it goes badly. Java's `Arrays.sort` on objects and Python's `sort` are merge-based and stable. All of them only ask our comparator questions, and because the rule is a strict weak ordering, all of them give an order with the same joined text.

The C++ and Java solutions have the same shape: read the strings, sort with the a + b against b + a rule, join, and fix the all-zeros case. Both compare the 2 joined strings place by place, without building them. The C solution reads all numbers into 1 big buffer and keeps a pointer and a length for each; its `qsort` compare function walks the 2 joined strings the same way and returns −1, 0 or 1.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the numbers being read, the sort, and the join.

[[visual:concat-dry-run]]

The 5 numbers are read as 7, 76, 709, 8 and 7. The sort puts them as 8, 7, 7, 76, 709, the order of 0.888…, 0.777…, 0.777…, 0.7676… and 0.709709…. Joined, they give 87776709. It does not start with 0, so it is printed as it is.

**Time complexity:** the sort does O(n log n) comparisons. One comparison costs at most |a| + |b| digit steps, and usually far fewer, because it stops at the first difference. With merge-based sorts like Java's and Python's, each number takes part in about log2(n) comparisons, so the total work is about O(L log n), where L ≤ 5 · 10^5 is the total length: about 10^7 digit steps. Joining is O(L).

**Space complexity:** O(L) for the strings and the answer.

Interesting observations:

- **The rule compares pieces in context.** We never ask "which number is bigger"; we ask "which order of the 2 is bigger".
- **0.sss… explains everything.** It turns the pair rule into a real-number key, which proves the order is transitive and shows when ties happen.
- **Same length makes strings into numbers.** a + b and b + a always have equal length, so string comparison is safe.

How we tested it:

- The brute force tries every order on tiny tests, and uses an exact whole-number check of the rule on larger small tests.
- Tests full of prefixes, like 9, 98, 989, 1, 10, 101, catch plain string sorting.
- Tests like 9 and 10 catch sorting by value.
- Tests where every number is 0, or most are, catch the missing `0` check.
- Tests with a few numbers of 10^5 digits check that long strings are handled without slowdowns.

Common mistakes:

- Sorting the strings from big to small as plain text.
- Sorting by numeric value.
- Printing `000` instead of `0`.
- Converting the answer to a number, which cannot hold 5 · 10^5 digits.
- Writing `>=` in a C++ comparator.

Related problems in this chapter: `custom-alphabet-order` (another comparator on strings) and `sort-by-absolute` (a comparator whose first level is a computed value).

Interview follow-ups:

- **What if you want the smallest number instead?** Use a + b < b + a. Watch the zeros: with 0 and 5 the smallest number is 5, written 05, so you may need to remove leading zeros, or the statement must say how to print it.
- **What if you must use exactly k of the n numbers?** It is no longer a pure sorting problem: you also choose which numbers. The sorted order still tells you how to arrange the chosen ones.
- **Can you prove 2 numbers tie without dividing?** Yes: a + b = b + a exactly when a and b are both repeats of the same shorter string, like 12 and 1212.
- **How do you print the order itself, not the number?** Print the sorted strings with spaces between them. If some numbers tie, like 12 and 1212, several orders are correct, so the checker must accept any of them.
- **What if numbers can be negative?** The question changes, because a minus sign in the middle is not a number. The statement would need new rules first.

**Revision card:** keep the numbers as strings, sort with "a before b when a + b > b + a" (a strict weak ordering, because it compares 0.aaa… with 0.bbb…), join, and print 0 if the result starts with 0.

**Compare 2 pieces in both orders and keep the better one; when that pair rule is transitive, the library sort gives the best order of all.**
