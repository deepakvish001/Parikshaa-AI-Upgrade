## Problem

**There are `t` carts. Each cart has `n` prices and `k` coupons. A coupon turns the current highest price `x` into `x / 2`, rounded down. Use all `k` coupons, one after another, and print the total of each cart.**

```
Input:
3
4 2
7 20 5 12
3 3
9 9 9
2 1
1000000000 1000000000

Output:
28
12
1500000000
```

In the first cart, 20 is the highest, so it becomes 10. Now 12 is the highest, so it becomes 6. The total is 7 + 10 + 5 + 6 = 28. In the second cart each of the three 9s gets 1 coupon and becomes 4. In the third cart only 1 of the two equal prices gets the coupon.

## Understand The Problem

This is problem B5 of Practice set B. In a real round you would now be about an hour into the contest, and this is the point where a fast but careless solution costs the most. So let's read slowly.

The story: a Diwali sale, Priya, a cart of items and a pile of HALF coupons. Without the story: we have a list of numbers. `k` times, we pick the largest number and replace it with half of it, rounded down. Then we print the sum.

The phrases that decide the problem:

- **"The item that costs the most right now."** Not the item that cost the most at the start. After every coupon the prices change, and the next coupon looks at the new prices.
- **"An item may get many coupons."** So the same item can be picked again. This is the one line that most people skip.
- **"Rounded down."** In C++, Java and C, `x / 2` on integers already rounds down for numbers that are 0 or more. In Python we write `x // 2`. In JavaScript we write `Math.floor(x / 2)`, because `/` there gives a fraction.
- **"Use all `k` coupons."** Even when every price is already 0. A coupon on 0 keeps it 0, so this is harmless, but the program must not crash on it.
- **Sum of `n` and sum of `k` are at most 10^5 each.** All carts together are small. One cart can still have `n = 10^5` and `k = 10^5`.
- **`a_i ≤ 10^9`.** The total of 10^5 such prices is up to 10^14. That does not fit in a 32-bit `int`, whose largest value is 2147483647.

The shape of the solution, before we know the method:

```
read t -> for each cart: read n, k and the prices -> k times: find the largest, halve it -> add up -> print
```

### Questions about the input

- Can `k` be larger than `n`? **Yes.** Nothing says every item gets at most 1 coupon.
- Can `k` be so large that all prices reach 0? **Yes.** A price of 10^9 becomes 0 after 30 halvings, because 2^30 is more than 10^9. With 3 items and 100 coupons, everything is 0 long before the end.
- Can prices be equal? **Yes.** Then any of them may take the coupon. We will see why the total does not care.

### Questions about the output

- One number per cart, on its own line.
- The number can be as big as 10^14, so it must be stored and printed as a 64-bit value.

Now let's look for the method.

## Coming Up With The Solution

> **Note:** Set B, problem B5. Suggested time: 25 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve.

Let's work through small cases by hand first. They show us what the rule really does.

**Example 1:** prices `7 20 5 12`, `k = 2` → 28.

**Why this example?** It is the plain case. The first coupon goes to 20, which becomes 10. Now the prices are `7 10 5 12`, and the highest is 12. The second coupon makes it 6. The prices are `7 10 5 6`, and the total is 28. Here the 2 coupons go to the 2 items that were the most expensive at the start.

**Example 2:** prices `40 9`, `k = 2` → 19.

**Why this example?** It shows the trap. The first coupon makes 40 into 20. Now the prices are `20 9`. The highest is still the same item: 20 is more than 9. So the second coupon goes to it again, and it becomes 10. The prices are `10 9`, and the total is 19. Anyone who gives the second coupon to the 9 gets `20 4`, a total of 24. That is wrong.

**Example 3:** prices `1 1 1`, `k = 5` → 0.

**Why this example?** It has more coupons than useful work. After 3 coupons all prices are 0. Coupons 4 and 5 go to an item of price 0 and keep it at 0. The answer is 0. The program must not stop early with an error, and it must not go below 0.

**Example 4:** prices `9 9 9`, `k = 3` → 12.

**Why this example?** Ties. The first coupon may go to any of the three 9s. Say it goes to the first one: `4 9 9`. The next coupon must go to a 9 again, because 9 is more than 4. After 3 coupons we have `4 4 4`, and the total is 12, whichever 9 we picked first.

What do we notice?

- **The order of coupons matters.** Each coupon looks at the prices left by the previous one. We cannot decide all coupons at the start.
- **Ties do not matter.** If 2 items both cost `x`, halving either one leaves the same list of prices: one `x / 2` and one `x`, plus everything else. The positions differ, but the total only depends on the values. So the answer is well defined.
- **An item can stay on top.** After halving, `x / 2` can still be larger than every other price, as in Example 2. Then it takes the next coupon too.
- **Every price dies after at most 30 coupons.** 10^9 halves to 0 in 30 steps. This is a nice fact, but our method will not need it.

So the rule is a **simulation**: we must actually repeat "find the largest, halve it" `k` times. The question is how to find the largest value fast, again and again, in a list that keeps changing.

### Brute force

The direct way: before every coupon, walk over all `n` prices, find the largest, and halve it.

```
for each cart:
    repeat k times:
        i = position of the largest price
        a[i] = a[i] / 2  (rounded down)
    print sum of a
```

Why is it correct? It does exactly what the statement says. Each coupon goes to an item with the highest price at that moment. Ties go to the first such item, which is fine, as we saw.

How fast is it? Each coupon costs `n` steps for the scan. So one cart costs `n · k` steps. For `n = 10^5` and `k = 10^5` that is 10^10 steps. A computer does about 10^8 to 10^9 simple steps per second, so this takes many seconds. Our tests have such a cart, and this method gets **TLE**. On our machine it needs about 5 to 6 seconds in C++. We keep it as a checker for the small tests.

### The tempting wrong turn

In a contest it is very tempting to think: "The coupons go to the most expensive items. So sort the prices from high to low and halve the first `k` of them." It is short, it is O(n log n), and it fits in 5 lines:

```
sort a from high to low
for i in 0 .. min(k, n) - 1:
    a[i] = a[i] / 2
print sum of a
```

Try it on both samples. Sample 1, cart 1: sorted `20 12 7 5`, halve 20 and 12: total 10 + 6 + 7 + 5 = 28. Correct. Cart 2: `9 9 9`, all halved: 12. Correct. Cart 3: correct too. Sample 2: sorted `50 40 31 26 8`, halve the first 3: 25 + 20 + 15 + 26 + 8 = 94. Correct again.

**But this gives the wrong answer!** Run it on Example 2, `40 9` with `k = 2`. It halves 40 and 9 once each and prints 20 + 4 = 24. The right answer is 19, because the halved 40 was still the highest. The method assumes that a halved item drops out of the race. That is only true when `x / 2` is smaller than the next price. In both samples it happens to be true, which is exactly why this solution feels safe.

> **Note:** In a live contest, "it passes the samples" is a weak signal. Before you submit a greedy idea, spend 1 minute trying to break it with a tiny case of your own. Here the case `40 9` with `k = 2` takes 10 seconds to check and saves a wrong submission and its penalty.

### Optimal

We need a container that does 2 things quickly:

1. Tell us the largest value right now.
2. Take that value out and put a new value in.

That is exactly a **priority queue**, built as a **binary heap**. A max-heap keeps its largest value at the top. Reading the top costs O(1). Removing the top and inserting a new value cost O(log n) each, because the heap only fixes 1 path from the top to the bottom.

The plan for one cart:

```
put all n prices into a max-heap
repeat k times:
    x = top of heap; remove it
    push x / 2 (rounded down)
total = sum of everything in the heap   (64-bit)
print total
```

**Why is it correct?** We keep one fact true, an **invariant**: before each coupon, the heap holds exactly the current prices of the cart, as a multiset. At the start this is true, because we put in all `n` prices. Now take one coupon. The top of the heap is a largest current price `x`. We remove 1 copy of `x` and add `x / 2`. That is exactly what the coupon does to the list of prices. So after the coupon the heap again holds the current prices. After `k` coupons it holds the final prices, and their sum is the answer. If several items share the top price, the heap gives one of them. We showed that ties do not change the multiset, so this choice is safe.

Let's run it on Example 2, `40 9`, `k = 2`:

- Heap holds `{40, 9}`. Top is 40. Remove it, push 20. Heap holds `{20, 9}`.
- Top is 20. Remove it, push 10. Heap holds `{10, 9}`.
- Sum: 19. Correct.

**How fast is it?** Building the heap from `n` values costs O(n). Each coupon costs O(log n) for the pop and the push. So one cart costs O(n + k log n). Over all carts the sums of `n` and of `k` are each at most 10^5, so the total work is at most about 10^5 · 17 ≈ 1.7 · 10^6 heap steps. That runs in a few milliseconds in C++ and well under a second in Python.

**C++: `priority_queue` is a max-heap already.**

```cpp
priority_queue<long long> pq(a.begin(), a.end());   // top() is the largest
long long x = pq.top();
pq.pop();
pq.push(x / 2);
```

Building the queue from the vector with the range constructor takes O(n). We store `long long` so that the final sum loop uses 64-bit values without extra casts.

**Java: `PriorityQueue` is a min-heap by default.** Its `peek()` and `poll()` give the **smallest** value. We flip it with a comparator:

```java
PriorityQueue<Long> pq = new PriorityQueue<>(n, Collections.reverseOrder());
long x = pq.poll();   // the largest, thanks to reverseOrder
pq.add(x / 2);
```

You will also see `(a, b) -> b - a` as the comparator. With `Integer` values up to 10^9 the difference fits in an `int`, so it works here. But with values near 2 · 10^9 or with negative numbers, `b - a` can overflow and give the wrong sign. `Collections.reverseOrder()` or `(a, b) -> Long.compare(b, a)` are always safe, so it is a good habit to use them.

**Python: `heapq` is a min-heap on a list.** The usual trick is to store `-x` instead of `x`. Then the smallest stored number is the largest price:

```python
heap = [-v for v in a]
heapq.heapify(heap)              # O(n)
x = -heap[0]                     # the largest price
heapq.heapreplace(heap, -(x // 2))
```

`heapreplace` pops the top and pushes the new value in one step, which is a little faster than `heappop` plus `heappush`.

**C and JavaScript** have no built-in priority queue. The references write a small array heap with a `sink` step: halve `heap[0]`, then swap it down with its larger child until both children are smaller. It is about 15 lines, and worth having in your own template for contests.

### The 64-bit total

Each price fits in a 32-bit `int`. The total does not. With `n = 10^5` prices near 10^9, the sum is about 10^14. The largest 32-bit `int` is 2147483647, about 2.1 · 10^9.

- In C++ use `long long total = 0;`. If you add `int` values into a `long long`, each addition is done in 64 bits, which is fine.
- In Java use `long total = 0;`. A Java `int` that passes 2147483647 does not stop the program. It silently wraps around to a negative number, and you get **WA** with no hint why.
- Python integers never overflow.
- JavaScript numbers are exact up to 2^53, about 9 · 10^15, so 10^14 is safe.

> **Note:** Before you write the first line of code, look at the limits and ask: "How big can the answer get?" Here it is 10^5 · 10^9 = 10^14. That one multiplication tells you to use 64 bits. The values fit in `int`, but their sum does not.

### Reset between carts

Each cart has its own heap. Build a new one inside the loop over carts. If you keep 1 heap outside the loop and forget to clear it, the prices of the old cart are still inside, and every later cart is wrong. Our tests have several carts in one input, so this bug cannot hide.

## Writing The Solution

Quick checks before the code:

- Is the heap a **max**-heap (C++ default, Java `reverseOrder`, Python with minus signs)?
- Does each coupon pop the top and push the halved value back?
- Is the halving rounded down (`x / 2` on integers, `x // 2` in Python, `Math.floor` in JavaScript)?
- Is the total a 64-bit value?
- Is a fresh heap built for each cart?
- Is the output built in one string and printed once?

[[code-tabs]]

The C++ and Java versions match line by line: read the cart, build the heap, run `k` coupons, add up, append the total. C++ reads input with a small `fread` parser. Java reads bytes from a `DataInputStream`, because `Scanner` is slow for 10^5 numbers. Python uses `heapq` with minus signs. C and JavaScript write their own array heap with a sink step.

> **Note:** We only add up the heap after all coupons. We do not need to know which item ended where. When a problem asks only for a total or a count, you can often forget positions and work with the values alone.

## Testing / Reflection

Let's watch the code run on Sample 1. Keep an eye on the first cell of the heap: it is the highest price with a minus sign.

[[visual:half-coupon-dry-run]]

In cart 1, the first coupon takes 20 and leaves 10. The top is now 12, and the second coupon makes it 6. The total is 28. In cart 2, each 9 takes 1 coupon in turn, since a fresh 9 is always above a 4. The total is 12. In cart 3, 1 of the two prices of 1000000000 becomes 500000000, and the total is 1500000000. We print 28, 12 and 1500000000.

**Time complexity:** O(n + k log n) per cart: O(n) to build the heap and O(log n) for each coupon. Over all carts that is about 1.7 · 10^6 heap steps at most. The brute force needs up to 10^10.

**Space complexity:** O(n) for the heap.

Interesting observations:

- **A heap is the tool for "the largest, again and again, while things change".** Sorting once is not enough when the values change after you look at them.
- **Ties are harmless here** because the answer depends only on the multiset of prices.
- **Big `k` is cheap.** Even if `k` were huge, at most 30 coupons per item do anything. A follow-up below uses this.

How we tested it:

- The brute force, which scans for the largest each time, checked every small test.
- Tests where 1 item stays on top for many coupons catch the "sort once, halve once" idea.
- A cart with `n = 10^5` and `k = 10^5` makes the scan method do 10^10 steps and get TLE.
- Carts with 10^5 prices near 10^9 push the total to about 10^14 and catch an `int` total.
- Inputs with many carts check the reset between carts. One input has 10^4 carts.
- Carts where every price reaches 0 check that extra coupons are handled.

Common mistakes:

- Halving the `k` most expensive items once each, after a single sort.
- Scanning the whole list for the maximum before every coupon.
- Using a min-heap by mistake in Java (`PriorityQueue` without a comparator) or Python (`heapq` without minus signs).
- Rounding the wrong way, for example `(x + 1) / 2`.
- Adding the total in a 32-bit `int`.
- Keeping one heap for all carts without clearing it.

Follow-ups:

- **What if `k` can be up to 10^18?** Each coupon still goes to the top. When the top is 0, every price is 0 and you can stop. Each item becomes 0 after at most 30 coupons, so at most `30 · n` coupons do any work. Loop while coupons remain and the top is more than 0.
- **What if a coupon takes `x` to `x / 2` rounded up?** Then 1 never reaches 0, and the top can get stuck at 1. The heap method is the same. Only the halving line changes.
- **Does this rule give the smallest possible total?** Yes. A coupon on price `x` saves `x - x / 2` rupees, which grows with `x`. Taking the largest price saves the most now, and it never makes a later saving smaller. That needs a longer exchange argument, but you can check it with a brute force on small cases.

The mistake most likely to cost a penalty in a live contest here is the `int` total: the samples and most small tests pass, and then the submission fails on the first big test with a wrong answer.

**Whenever you need the largest value again and again while the values keep changing, reach for a max-heap, and add the result in 64 bits.**
