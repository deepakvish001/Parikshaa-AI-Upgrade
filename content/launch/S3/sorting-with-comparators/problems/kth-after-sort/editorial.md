## Problem

**Given `n` cycle prices and `q` questions, print the k-th cheapest price for each question.**

```
Input:
6 4
4500 1200 9800 1200 3000 7600
1
3
6
2

Output:
1200
3000
9800
1200
```

Put the 6 prices in order from cheap to dear: 1200, 1200, 3000, 4500, 7600, 9800. The 1st cheapest is 1200. The 3rd is 3000. The 6th, the dearest, is 9800. The 2nd is 1200 again, because 2 cycles cost 1200 and each one counts.

## Understand The Problem

Let's not jump to code. The task looks tiny, but it has 3 small traps, and each one has caught many people. Let's read it slowly.

Break the statement into parts:

- **The prices are fixed.** Harpreet does not sell or buy cycles between questions. The list is the same for the 1st question and for the last one.
- **There are many questions.** Up to 5 · 10^4 of them, on up to 5 · 10^4 prices. Any plan that does a lot of work per question will be slow.
- **"k-th cheapest" counts every cycle.** Equal prices are not merged. If 2 cycles cost 1200 and they are the cheapest, then k = 1 and k = 2 both answer 1200.
- **k starts at 1.** The cheapest cycle is k = 1, not k = 0. The dearest is k = n.

The shape of the solution, before we know it:

```
read the prices -> do some work once -> answer each question fast
```

> **Note:** When a problem gives you many questions on data that never changes, ask yourself: "What can I compute once, before the first question?" That one question turns many slow problems into fast ones.

### Questions about the input

- How many prices? **From 1 to 5 · 10^4.**
- How big is a price? **From 1 to 10^9 paise.** That fits in a 32-bit `int`, whose largest value is 2147483647. We only compare prices, we never add them, so nothing can overflow.
- How many questions? **From 1 to 5 · 10^4.**
- Is k always valid? **Yes, `1 ≤ k ≤ n`.** We never need to print "no answer".

### Questions about the output

- How many lines? **`q`**, 1 price per line, in the order the questions were asked.
- Can the same question come 2 times? **Yes.** It gets the same answer 2 times.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few small cases by hand.

**Example 1:** prices `4500 1200 9800 1200 3000 7600`, questions `1 3 6 2` → `1200 3000 9800 1200`.

**Why this example?** It has a repeated price, 1200, at the very bottom. So k = 1 and k = 2 give the same answer. It also asks for k = 6 = n, the dearest cycle, which is where off-by-one bugs show up. And the questions come in a jumbled order, not 1, 2, 3.

**Example 2:** prices `90 100 9 1000 10`, questions `2 4 5` → `10 100 1000`.

**Why this example?** The prices have 1, 2, 3 and 4 digits. As numbers the order is 9, 10, 90, 100, 1000. But if a program compares them as text, digit by digit like words in a dictionary, it gets 10, 100, 1000, 9, 90. Text order checks the first digit first, and "1" is smaller than "9", so every price that starts with 1 comes before 9. This example catches that bug.

**Example 3:** prices `700 700 250`, questions `3 3 1 2` → `700 700 250 700`.

**Why this example?** Only 3 prices, and the same question k = 3 = n 2 times. A program that reads 1 place too far would read past the end of the array here.

What did we do by hand each time? We **wrote the prices in order first**, and then we just counted to the k-th place. We did not sort again for each question. Once the list was in order, every question took 1 look.

Observations:

- After sorting from cheap to dear, the k-th cheapest price sits at position k. In code, arrays start at index 0, so that is index **k − 1**.
- The sorted list is the same for every question, because the prices never change.
- So we sort **once**, and then each question is 1 array read.

Why is index k − 1 of the sorted list really the k-th cheapest, even with repeats? Use the definition from the brute force. Say the sorted list has value v at index k − 1. Every price before index k − 1 is at most v, and every price after it is at least v. The prices strictly below v must all sit before v, so there are fewer than k of them. The prices at index 0 to k − 1 are all at most v, so at least k prices are at most v. Both counts agree with the definition, so v is the answer. Repeats change nothing: they just sit next to each other in the sorted list.

### Brute force

Let's first write something we are sure is correct, without any sorting. What does "v is the k-th cheapest" mean? It means fewer than k prices are strictly below v, and at least k prices are at most v. In Example 1, take v = 1200: 0 prices are below it and 2 are at most 1200. So 1200 is the answer for k = 1 and for k = 2. Take v = 3000: 2 prices are below it and 3 are at most 3000, so 3000 is the answer for k = 3.

```
for each question k:
    for each price v:
        below   = count of prices < v
        at_most = count of prices <= v
        if below < k <= at_most:
            print v and stop
```

This is clearly correct. But for each question, it may try all `n` prices, and for each one it counts over all `n` prices. That is up to n^2 = 2.5 · 10^9 steps for 1 question, and we have up to 5 · 10^4 questions. Far too slow. It is still useful: on small tests we trust it to check the fast solution.

A better idea is to sort inside each question: copy the prices, sort the copy, read index k − 1. 1 sort of 5 · 10^4 numbers is about 8 · 10^5 comparisons. That is fast for 1 question. **But this gives the wrong answer!** Not a wrong number: a wrong verdict. Each printed price is right, but 5 · 10^4 questions times 8 · 10^5 comparisons is 4 · 10^10 steps. Even C++ needs many seconds for that, and the limit is 1 second. The program says the right thing far too late, and on a judge that counts as a fail: Time Limit Exceeded.

### Optimal

The fix is the observation from our hand work: **sort once, before the first question.**

```
read n, q and the prices
sort the prices from cheap to dear     # once
for each question k:
    print prices[k - 1]
```

The sort costs about n · log2(n) comparisons. For n = 5 · 10^4, log2(n) is about 16, so that is about 8 · 10^5 comparisons, done 1 time. Then each question is 1 array read, so all questions together cost q steps. In total that is about 8.5 · 10^5 steps instead of 4 · 10^10.

Now let's look at the sort itself, because this chapter is about telling the library **how** to compare.

**C++: `sort` with a comparator.** `sort(v.begin(), v.end())` sorts from small to big using `<`. We can also pass the rule ourselves, as a lambda:

```cpp
sort(prices.begin(), prices.end(), [](int a, int b) { return a < b; });
```

The lambda answers one question: "Should `a` go before `b`?" Here it says yes exactly when `a` is cheaper. That is our order, cheap first. It gives the same result as the default; writing it out shows the shape that every comparator in this chapter will have. If we ever wanted dear first, we would write `return a > b;`, or pass `greater<int>()`.

Why is this comparator correct? `sort` needs a rule that is **strict**: for 2 equal prices, both `a < b` and `b < a` must be false. With `<` that is true: 1200 < 1200 is false. The rule must also be consistent: if `a` goes before `b` and `b` before `c`, then `a` goes before `c`. `<` on numbers always is. So `sort` can trust it.

> **Note:** Never write `return a <= b;` in a C++ comparator. For 2 equal prices it says "a before b" and also "b before a". That breaks the strict rule, and `sort` can then read outside the vector and crash. Our tests have many equal prices, so a `<=` comparator is not a safe bet here.

**Java: `Arrays.sort` on `int[]`.** For an array of the primitive type `int`, `Arrays.sort(prices)` sorts from small to big, and it takes **no** comparator at all. Small to big is exactly what we need, so that is the whole call. If you want to pass a rule, you need an array of objects, `Integer[]`, and then:

```java
Arrays.sort(boxed, (a, b) -> Integer.compare(a, b));
```

`Integer.compare(a, b)` returns a negative number when `a` is smaller, 0 when they are equal, and a positive number when `a` is bigger. A negative result means "a goes first", so this is cheap first again. Why `Integer.compare` and not `a - b`? With prices from 1 to 10^9 the difference fits in an `int`, so `a - b` would work here. But with negative numbers it can overflow, and then the sign is wrong. `Integer.compare` never overflows, so it is the safe habit. For this problem the `int[]` version is better anyway: it skips boxing every price into an object, so it uses less memory and runs faster.

**Python and JavaScript.** Python's `prices.sort()` compares numbers as numbers, as long as we turned the tokens into `int` first. JavaScript is the odd one. `prices.sort()` with no function converts every value to text and sorts the text. So `[9, 10, 100]` becomes `[10, 100, 9]`! We must pass `(a, b) => a - b`. A negative result puts `a` first. Prices are at most 10^9, so the subtraction is exact.

> **Note:** "Sort as text" is the same bug in every language. In Python it happens when you forget `int()` and sort the raw tokens. In JavaScript it happens by default. Example 2 is built to catch it.

Does it matter that C++ `sort` is not stable, so equal prices may swap places? Not here. 2 prices of 1200 are just 2 copies of the number 1200; nobody can tell which one came first in the input. Stability matters only when the items carry more than the key, like a name next to a price. Later problems in this chapter have exactly that.

**The index.** After sorting, `prices[0]` is the cheapest, `prices[1]` the 2nd cheapest, and so on. The k-th cheapest is `prices[k - 1]`. Here is the second tempting wrong turn: writing `prices[k]`. It looks natural, because the question says "k". But it prints the (k + 1)-th cheapest. For k = n it reads `prices[n]`, which does not exist. Java throws an exception there. C++ does not check, so it reads whatever memory comes after the vector and prints garbage.

Let's check the plan on Example 2. The prices `90 100 9 1000 10` sort to 9, 10, 90, 100, 1000. The question k = 2 reads index 1: 10. k = 4 reads index 3: 100. k = 5 reads index 4: 1000. That matches the expected output.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the sort **outside** the loop over questions?
- Does the sort compare **numbers**, not text? (Python: `int(...)` first. JavaScript: pass `(a, b) => a - b`.)
- Is the comparator strict, `a < b`, never `a <= b`?
- Is the answer `prices[k - 1]`, not `prices[k]`?
- Is the input read fast, and the output built in one string and printed once? With 5 · 10^4 lines of output, printing line by line with a flush each time is slow.

[[code-tabs]]

The C++ and Java code have the same 3 parts: read, sort once, answer. In C++ the reader takes the whole input with 1 `fread` and pulls numbers out of the buffer, and the answers go into 1 `string` that is written with 1 `fwrite`. In Java a `DataInputStream` reads bytes and builds each number digit by digit, and a `StringBuilder` collects the output for 1 `print`. In C the reference uses `qsort` with a compare function that returns `(x > y) - (x < y)`: −1, 0 or 1, with no subtraction that could overflow.

> **Note:** Java's `Arrays.sort` on an `int[]` uses a quicksort. On a few inputs built on purpose against it, a quicksort can slow down a lot. On normal tests like ours it is fast. If you ever fear such inputs, sort an `Integer[]` or shuffle the array first.

## Testing / Reflection

Let's run the code on Example 1. We watch the 1 sort, and then each question read its answer from the sorted list.

[[visual:kth-dry-run]]

The sort turns 4500, 1200, 9800, 1200, 3000, 7600 into 1200, 1200, 3000, 4500, 7600, 9800. Question 1 has k = 1 and reads index 0: 1200. Question 2 has k = 3 and reads index 2: 3000. Question 3 has k = 6 and reads index 5: 9800, the last place in the array. Question 4 has k = 2 and reads index 1: 1200 again. 4 questions, 1 sort.

**Time complexity:** O(n log n) for the 1 sort, about 8 · 10^5 comparisons for n = 5 · 10^4. Then O(1) per question, O(q) for all of them. Reading and printing are O(n + q). In total O(n log n + q).

**Space complexity:** O(n) for the prices and O(q) for the output.

Interesting observations:

- **The data never changes, so the work is done once.** That idea, "precompute, then answer fast", comes back in prefix sums, sparse tables and many other topics.
- **A comparator is only a yes/no rule.** "Does `a` go before `b`?" For this problem the rule is `a < b`, which is also the default, but every later problem in the chapter only changes this rule.
- **Positions are 1-based in words and 0-based in code.** Convert exactly once, at the place you read the array.

How we tested it:

- The brute force, which counts prices instead of sorting, checked every small test.
- Large tests with 5 · 10^4 prices and 5 · 10^4 questions catch the program that sorts inside every question.
- Every sample and many tests ask for k = n, which catches `prices[k]`.
- Prices with 1 to 10 digits catch a sort by text.

Common mistakes:

- Sorting inside the question loop.
- Reading `prices[k]` instead of `prices[k - 1]`.
- Sorting the raw tokens as text in Python, or calling `sort()` with no function in JavaScript.
- Using `<=` in a C++ comparator.
- Printing each answer with `endl` or `System.out.println`, which flushes 5 · 10^4 times.

Related problems in this chapter: `median-of-scores` (the middle element after 1 sort) and `sort-indices-by-value` (sorting positions instead of values, with a comparator that reads the values).

Interview follow-ups:

- **What if the question is "the k-th dearest"?** Read `prices[n - k]`. Or sort with `greater<int>()` in C++ and read `prices[k - 1]`; in Java, sort the `int[]` and read from the end.
- **What if there is only 1 question?** Sorting costs O(n log n). C++ has `nth_element`, which puts the k-th smallest at index k − 1 in O(n) on average, without sorting the rest. For many questions, sorting once is still better.
- **What if equal prices should count once, so "the k-th different price"?** Sort, then remove repeats with `unique` and `erase` in C++, or walk the sorted list and skip a price equal to the one before it. Then read index k − 1 of the shorter list, and say "no answer" if k is bigger than its length.
- **What if Harpreet sells cycles and buys new ones between questions?** One sort no longer stays true. An ordered structure that can count how many prices are below a value, such as a Fenwick tree over compressed prices, answers each change and each question in O(log n). That comes later in the course.
- **What if prices could be up to 10^18?** Then they no longer fit in an `int`. Use `long long` in C++ and `long[]` in Java; `Arrays.sort` works on `long[]` the same way. In JavaScript, numbers above 2^53 lose digits, so read them as `BigInt` and sort with `(a, b) => (a < b ? -1 : a > b ? 1 : 0)`, because `a - b` on BigInt values is not a plain number.
- **What if the question is "how many cycles cost at most x"?** Sort once, then use `upper_bound` in C++ (binary search) to find the first price bigger than x. Its index is the count. Each question is O(log n).

**Revision card:** sort once (C++ `sort` with the strict rule `a < b`, Java `Arrays.sort` on `int[]`), then answer each question with `prices[k - 1]`, O(n log n + q); never sort per question, never read `prices[k]`, never sort numbers as text.

**When the data never changes, sort it once and let every question read the answer in O(1).**
