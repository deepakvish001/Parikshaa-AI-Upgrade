## Problem

**For every roll number, rearrange its numbers into the next order in dictionary order and print `next` with it. If it is already the last order, print `wrapped` with the smallest order instead.**

```text
Input        Output
2            next 3 1 2
3            wrapped 1 2 3
2 3 1
3
3 2 1
```

The orders of `1 2 3` from first to last are `1 2 3`, `1 3 2`, `2 1 3`, `2 3 1`, `3 1 2`, `3 2 1`. The one after `2 3 1` is `3 1 2`. The roll number `3 2 1` is the very last order, so there is no next one, and we start again from `1 2 3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask two questions before you start: "Can the numbers repeat?" and "What should happen after the last order?" Here the answers are "yes" and "wrap to the smallest". Both change the code: repeats decide whether you compare with `<` or `<=`, and the wrap is a case that many solutions forget.

Let's break the statement into its **key parts**:

- A roll number is a list of **`n` numbers**. The new one uses **the same numbers**, only in a different order.
- Orders are compared in **dictionary order**: the first place where two orders differ decides.
- We want the **next** order: the smallest order that is **strictly bigger** than the given one.
- **Numbers can repeat.** Orders that look the same are one order, so `1 2 2` must not be followed by `1 2 2` again.
- If the given order is the **last** one, print `wrapped` and the **smallest** order, which is the numbers in increasing order.
- There are up to **`10^4` roll numbers** and up to **`7 · 10^4` numbers** in all. Listing orders is out of the question: we must jump to the next one directly.
- `nextOrder` changes the array **in place** and returns whether a next order existed.

Before any logic, let's write the shape of the function we will fill in:

```cpp
bool nextOrder(vector<long long>& a) {
    // 1. find the pivot: from the right, the first a[i] < a[i + 1]
    // 2. if there is one: swap a[i] with the rightmost value bigger than it
    // 3. reverse everything after i (everything, if there is no pivot)
    // return whether there was a pivot
}
```

We don't know why each step works yet. But we know what goes in (one roll number) and what comes out (the same array, changed, and one yes/no answer).

### Questions about the input

- Can `n` be 1? **Yes.** One number has one order, so the answer is `wrapped` and the same number.
- Can all numbers be equal? **Yes.** Again only one order: `wrapped`.
- How big are the numbers? **Up to `10^9`.** They fit in a 32-bit `int`; we never add them.
- How long is one roll number? **Up to `7 · 10^4`**, if it is the only one.
- Are there many roll numbers? **Yes, up to `10^4`.** So read fast and build the output in one buffer.

### Questions about the output

- How many lines? **One per roll number.**
- What is on a line? **A word, then the `n` numbers**, all separated by single spaces.
- Which word? **`next`** if a next order existed, **`wrapped`** if we went back to the smallest.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 2        ->  next 2 1
2 1        ->  wrapped 1 2
```

**Why this example?** It is the smallest case with a choice. Two numbers have two orders. Going up, the next order swaps them. Going down, it is the last order, so it wraps.

```text
2 3 1      ->  next 3 1 2

all orders of 1 2 3:
1 2 3
1 3 2
2 1 3
2 3 1   <- given
3 1 2   <- next
3 2 1
```

**Why this example?** It is the first sample. Look at what changed: the **first** place went from 2 to 3, and the rest became as small as possible, `1 2`. Why not change only the last two places? Because `3 1` is already the biggest order of `{1, 3}`. Nothing after the 2 can grow, so the 2 itself must grow.

```text
1 3 2 1    ->  next 2 1 1 3

the tail 3 2 1 only goes down: it is the biggest order of {1, 2, 3}
so the pivot is the first 1
the smallest value in the tail that is bigger than 1 is 2
swap: 2 3 1 1
make the tail 3 1 1 as small as possible: 1 1 3
```

**Why this example?** It is in the second sample, and it has a repeat. The value 1 appears twice, once as the pivot and once inside the tail. A swap with the wrong 1 would change nothing.

We will use the first sample for the hand run and the dry run: it has a normal case and a wrap, and it stays small enough to keep in your head.

Some observations:

- In dictionary order the **end changes fastest**, like the last digit of a counter. So the next order changes as far to the right as possible.
- A tail that **only goes down** (non-increasing) is the biggest order of its values. It cannot grow by itself.
- So find the **pivot**: the rightmost place `i` with `a[i] < a[i + 1]`. Everything after it is non-increasing. The pivot is the place that must grow.
- It should grow **as little as possible**: swap it with the **smallest value in the tail that is bigger than it**.
- After that, the tail should be **as small as possible**: in increasing order.
- If there is no pivot, the whole array only goes down. It is the last order.

### Brute force

The simplest idea: list every order of the numbers, remove the repeats, sort them, find the given order, and take the one after it. If the given one is last, take the first.

Let's run it by hand on `2 3 1`:

```text
sorted(set(permutations([2, 3, 1])))
  index 0: 1 2 3
  index 1: 1 3 2
  index 2: 2 1 3
  index 3: 2 3 1   <- found at index 3
  index 4: 3 1 2   <- answer: next 3 1 2
  index 5: 3 2 1
```

```python
orders = sorted(set(permutations(a)))
k = orders.index(a)
if k + 1 < len(orders):
    print("next", *orders[k + 1])
else:
    print("wrapped", *orders[0])
```

This is our `brute.py`. It is correct, and it shows the meaning of "next". But `n!` grows terribly: for `n = 12` it is about 479 million orders, and our roll numbers can have 70000 numbers. The brute force runs only on tests with `n ≤ 8`. We need to jump to the next order without listing any.

### Optimal

Think about the seating recursion of this chapter. Run on the sorted numbers, it prints every order in dictionary order: each leaf is an order, and the next leaf is the next order. How does the recursion get from one leaf to the next? It goes **back up** the stack until it finds a frame whose loop still has a **bigger value it has not tried**. At every frame below that one, all bigger values were already tried; that is exactly a tail that only goes down. The frame where it stops is the **pivot**. It takes the next bigger value there, and then goes down again, trying the smallest values first, which makes the tail increasing. Next permutation is that same walk, done directly on the array, with no tree and no stack.

So the three steps are:

1. **Find the pivot.** Start at `i = n − 2` and move left while `a[i] >= a[i + 1]`. Stop at the first `i` with `a[i] < a[i + 1]`, or at `i = −1` if there is none.
2. **Swap.** If `i >= 0`, start at `j = n − 1` and move left while `a[j] <= a[i]`. Now `a[j]` is the rightmost value bigger than `a[i]`. Swap them.
3. **Reverse the tail.** Reverse `a[i + 1]` to `a[n − 1]`. If `i = −1`, that reverses the whole array.

```python
def next_order(a):
    n = len(a)
    i = n - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    if i >= 0:
        j = n - 1
        while a[j] <= a[i]:
            j -= 1
        a[i], a[j] = a[j], a[i]
    lo, hi = i + 1, n - 1
    while lo < hi:
        a[lo], a[hi] = a[hi], a[lo]
        lo += 1
        hi -= 1
    return i >= 0
```

Why does step 2 pick the right value? The tail after `i` is non-increasing, so its values get smaller from left to right. Walking from the right, the first value bigger than `a[i]` is the **smallest** value that is bigger than `a[i]`. If that value appears several times, we take its **rightmost** copy, which keeps the tail in order.

Why is a reverse enough in step 3, and not a sort? Before the swap the tail was non-increasing. We replaced one of its values by `a[i]`, which is smaller than the value it replaced and not smaller than anything to its right (that is why `j` stopped where it did). So the tail is **still non-increasing** after the swap. Reversing a non-increasing list makes it non-decreasing: sorted, in `O(n)` instead of `O(n log n)`.

Why is the wrap right? With no pivot, the array is non-increasing, the last order. Reversing it gives the non-decreasing array, the smallest order. Step 3 already does this when `i = −1`, so the wrap needs no extra code, only the returned `false`.

#### Why nothing fits in between

Let's prove that our answer is really the **next** order and not just some bigger one. Take any order `b` that is bigger than `a`. Look at the first place where `b` and `a` differ, and call it `p`.

- `p` cannot be after the pivot `i`. If `b` keeps `a[0 .. i]` and differs later, its tail is a bigger order of the same tail values. But the tail of `a` is already the biggest order of its values. Impossible.
- If `p < i`, then `b` has a bigger value at place `p` than `a`. Our answer keeps `a[0 .. i − 1]` unchanged, so it is smaller than `b`.
- If `p = i`, then `b[i]` is a value from the tail that is bigger than `a[i]`. Our answer puts the smallest such value there, so `b[i]` is at least ours. If it is equal, `b` has the same values in its tail as our answer, and our tail is the smallest order of them.

In every case our answer is at most `b`. So no order lies strictly between `a` and our answer.

#### The hand run on the first sample

```text
a = 2 3 1
i = 1: a[1] = 3 >= a[2] = 1, move left
i = 0: a[0] = 2 <  a[1] = 3, pivot at 0
j = 2: a[2] = 1 <= 2, move left
j = 1: a[1] = 3 >  2, stop
swap a[0], a[1]:  3 2 1
reverse a[1 .. 2]: 3 1 2      found = true   -> next 3 1 2

a = 3 2 1
i = 1: 2 >= 1, move left
i = 0: 3 >= 2, move left
i = -1: no pivot
reverse a[0 .. 2]: 1 2 3      found = false  -> wrapped 1 2 3
```

#### The repeat that decides the comparisons

Now take `1 2 2`. The orders are `1 2 2`, `2 1 2`, `2 2 1`, so the answer is `next 2 1 2`.

```text
a = 1 2 2
i = 1: a[1] = 2 >= a[2] = 2, move left      (with > we would stop here: wrong)
i = 0: 1 < 2, pivot at 0
j = 2: a[2] = 2 > 1, stop
swap a[0], a[2]: 2 2 1
reverse a[1 .. 2]: 2 1 2      -> next 2 1 2
```

Equal neighbours are **not** a place where the order can grow, so the walk must pass them: `>=`. And in step 2, a value equal to the pivot is not bigger, so `j` must pass it too: `<=`.

#### C++ has it, Java does not

C++ has this exact function in `<algorithm>`:

```cpp
bool found = next_permutation(a.begin(), a.end());
```

It returns `false` when it wraps, and in that case it has already turned the array into the smallest order. So the whole problem in C++ is one call. It is still worth writing by hand once: an interviewer will ask, Java and Python have no such function, and the next problems (the `k`-th order, the rank of an order) need you to understand the steps. Our C++ reference writes it by hand to match the other languages.

#### A wrong turn worth seeing

The first mistake is `>` instead of `>=` in the pivot walk, often together with `<` instead of `<=` in step 2. With distinct numbers nothing changes, which is why it passes the first sample. On `4 4` it stops at `i = 0`, finds `j = 1` (since `4 < 4` is false), swaps equal values, and prints `next 4 4`. On `1 3 2 1` the step-2 walk stops at the last 1, which equals the pivot, swaps two 1s, and prints `next 1 1 2 3`, an order smaller than the input. **Lesson: when values can repeat, check every comparison against an equal pair. "Not bigger" is `<=`, "not smaller" is `>=`.**

The second mistake is to look for the bigger value from the **left** of the tail. The tail goes down, so the first bigger value from the left is always `a[i + 1]`, the **biggest** one. On `1 3 2` that gives `3 1 2`, then the reverse gives `3 2 1`. We jumped over `2 1 3` and `2 3 1`. **Lesson: the pivot must grow by as little as possible, so take the smallest bigger value, which in a falling tail is the rightmost.**

The third mistake is to treat the wrap as a separate case and forget to change the array: "no pivot, so return `false`". The word is right, but the numbers are still the last order: `wrapped 3 2 1` instead of `wrapped 1 2 3`. **Lesson: let step 3 run for `i = −1` too. One reverse handles both cases.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the pivot walk start at `n − 2` and use `>=`? Yes.
- Does the walk check `i >= 0` before reading `a[i]`? Yes, the `&&` stops it at `−1`.
- Does step 2 start at `n − 1` and use `<=`? Yes. It always stops at some `j > i`, because `a[i + 1] > a[i]`.
- Does the reverse start at `i + 1`, also when `i = −1`? Yes.
- Is the result `i >= 0`, saved before nothing else changes `i`? Yes.
- Is the input read fast and the output built once? Yes: up to `10^4` lines.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. The frames show the walk to the pivot, the swap, the reverse, and the wrap of `3 2 1`.

[[visual:next-roll-dry-run]]

### What is the time complexity?

Each step is one walk over at most `n` places: the pivot walk, the `j` walk and the reverse. So one roll number costs `O(n)`, and the whole file costs `O(sum of n) = O(7 · 10^4)`. The time complexity cannot be better, because we must at least read and print every number. The brute force would cost `O(n! · n)` for each roll number.

### What is the space complexity?

`O(1)` besides the array: a few indices. Nothing is copied, everything is swapped in place.

### Interesting observations

- The pivot is usually near the right end. Over all `n!` orders of distinct numbers, the average work per step is a small constant, so calling next permutation in a loop lists all orders in `O(n!)` time plus the printing.
- Starting from the sorted array and calling it until it returns `false` lists every **different** order exactly once, even with repeats.
- The previous order is the mirror image: walk left while `a[i] <= a[i + 1]`, swap with the rightmost value **smaller** than `a[i]`, reverse.
- The next order is the next **leaf** of the seating recursion. The pivot is the frame where the recursion would stop going up.

### Common mistakes

- `>` instead of `>=`, or `<` instead of `<=`: wrong answers on repeats.
- The first bigger value from the left: a jump past several orders.
- No reverse on the wrap: the last order printed as the smallest.
- Sorting the tail instead of reversing it: correct, but slower for no reason.
- Listing all orders: hopeless for long roll numbers.

### Edge cases our tests check

`n = 1`; two numbers both ways; all numbers equal; two equal numbers; equal numbers in the tail (`1 2 2`); a last order with a repeat; a pivot at the very first place with a long tail; a tail where the smallest bigger value is not the first bigger one; values up to `10^9`; one roll number of 70000 numbers; and `10^4` roll numbers, the longest output.

### Interview follow-ups

- "Print the previous order instead." Flip the comparisons, as in the observations.
- "Given a number, print the next bigger number with the same digits." The same three steps on the digits; there is no wrap, so say "none" instead. That is `next-bigger-same-digits` in this chapter.
- "Print the `k`-th order directly, with `k` up to `n!`." Use the factorial number system instead of `k` calls: `kth-arrangement-of-letters`.
- "Which position does this order have?" Count the orders that are smaller, place by place: `rank-of-arrangement`.
- "Print all orders without recursion." Sort, then print and call next permutation until it returns `false`.

**Reflection: the recursion of the seating problem walks a tree to list every order; next permutation is one step of that walk done straight on the array, and the pivot is exactly the frame where the recursion would turn back down.**
