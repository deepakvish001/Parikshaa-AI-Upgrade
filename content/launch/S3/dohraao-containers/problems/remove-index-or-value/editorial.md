## Problem

**Keep a row of numbers in order, run every `drop-at i` (take off the `i`-th number from the left) and every `drop-value v` (take off the leftmost copy of `v`, if there is one), and print the row that is left, or `EMPTY`.**

```
Input:
7 6
5 2 7 2 9 3 2
drop-value 2
drop-at 4
drop-value 3
drop-value 8
drop-at 1
drop-value 2

Output:
7 2
```

The row starts as 5 2 7 2 9 3 2. The 1st call takes off the leftmost 2, so the row is 5 7 2 9 3 2. The 2nd call takes off the 4th coupon, which is 9: 5 7 2 3 2. The 3rd call takes off the 3: 5 7 2 2. No coupon has 8, so the 4th call does nothing. The 5th call takes off the 1st coupon, 5: 7 2 2. The last call takes off the leftmost 2, and 7 2 is left.

## Understand The Problem

This is a revision problem. The statement does not tell you which container to use. Choosing it is part of the task, so let's read the statement slowly and list exactly what the row must support.

Break the statement into parts:

- **The row has an order, and the order matters.** We print the coupons from left to right at the end, in the same order they had at the start.
- **The row has repeats.** The same number can be on many coupons. A container that keeps only 1 copy of each number loses coupons.
- **`drop-at i` names a position.** Positions start at 1 and are counted in the row as it is now, after all earlier removals.
- **`drop-value v` names a number.** It takes off only the leftmost coupon with that number. Other copies stay. If no coupon has the number, nothing happens.
- **The row closes up.** After a removal, every coupon on the right moves 1 place left. So the positions of later coupons change.

The shape of the solution, before we know it:

```
read the row -> for each call: find the position to remove, remove it -> print the row
```

> **Note:** The numbers on the coupons are small, from 0 to 10^6, and a list of 5000 coupons has positions 1 to 5000. So a call like `drop-value 3` looks exactly like a position. The input words tell you which one it is. Your code must keep the two meanings apart, and in Java that is harder than it looks.

### Questions about the input

- How long is the row? **From 1 to 5000 coupons.**
- How many calls? **From 1 to 5000.**
- Is `drop-at i` always valid? **Yes.** The constraints promise `1 ≤ i ≤` the current length, so the row is never empty when `drop-at` comes.
- Can `drop-value` name a number that is not on the row? **Yes.** Then nothing changes.

### Questions about the output

- How many lines? **Exactly 1.**
- What if every coupon is gone? **Print `EMPTY`.**

Now we know the task. Let's choose a tool and find the solution.

## Coming Up With The Solution

**Which tool, and why.** Let's write down the operations the row needs, and test 3 containers against them.

The row needs: keep the order, keep repeats, remove at a position, find the first copy of a value, and print in order.

- **A `set` (C++ `set`, Java `TreeSet`).** It keeps the numbers sorted, not in the order of the row. It also keeps only 1 copy of each number. Both facts break this problem at once: the row 5 2 7 2 9 3 2 would become 2 3 5 7 9. A `multiset` keeps the repeats but still sorts them. Rejected.
- **A linked list (C++ `list`, Java `LinkedList`).** Removing a node is O(1) once you stand on it. But `drop-at i` must first walk `i` steps to reach the node, and `drop-value v` must walk until it meets `v`. So each call is O(n) anyway. It gives no speed gain, and it uses more memory and is slower to walk.
- **A dynamic array (C++ `vector`, Java `ArrayList`, Python `list`).** It keeps the order and the repeats. Removing at position `i` shifts the tail 1 place left, which is O(n) but a very fast memory move. Finding the first copy of `v` is a simple scan from the left.

The dynamic array wins. It is the simplest tool that does every operation, and the limits are small on purpose: at most 5000 calls, each costing at most 5000 steps, is 2.5 · 10^7 simple steps. That runs in a few milliseconds in C++ and Java.

> **Note:** A revision problem is a good time to ask "which operations do I need?" before "which container do I know best?". Write the operations down, then cross out every container that cannot do one of them. Here the set fails on "keep the order", and the linked list fails on "reach position `i` fast". Only the plain array is left.

Let's solve a few small cases by hand and watch what our hands do.

**Example 1:** the row 5 2 7 2 9 3 2 and the 6 calls above → `7 2`.

**Why this example?** It mixes both kinds of calls, and it has 3 copies of 2, so it checks that `drop-value 2` takes only the leftmost one each time. It also has a `drop-value 8` that misses, and a `drop-at 4` that comes after a removal, so the position must be counted in the new row.

**Example 2:** the row 4 4 4, then `drop-value 4`, `drop-at 2`, `drop-value 4` → `EMPTY`.

**Why this example?** Every coupon has the same number. A `drop-value` that removes all copies would empty the row at the 1st call and then fail on `drop-at 2`. Removing 1 copy at a time leaves 4 4, then 4, then nothing, so we print `EMPTY`.

**Example 3:** the row 2 3 1 3 2, then `drop-value 3`, `drop-at 3`, `drop-value 2` → `1 2`.

**Why this example?** Here the values are small enough to be positions. `drop-value 3` must take off the number 3, which sits at position 2. A program that treats 3 as a position takes off the coupon at index 3 instead. The 2 meanings lead to different rows, and only 1 of them is right.

What did our hands do? For `drop-at i`, we counted `i` coupons from the left and took that one out. For `drop-value v`, we looked from the left for the first `v`, and then took that one out. So both calls end in the same step: **remove the coupon at 1 known position.** The only difference is how we get the position.

Observations:

- `drop-at i` gives the position directly. As a 0-based index, it is `i − 1`.
- `drop-value v` gives the position after a scan from the left: the index of the first copy of `v`, or "not found".
- After the position is known, the removal is the same for both calls.

### Brute force

Let's first write something we are sure is correct. For every call, build a brand new row that skips the 1 coupon we want to remove.

```
for each call:
    if drop-at i: new = every coupon except the one at index i - 1
    else:         new = every coupon, but skip the first one equal to v
    row = new
print row, or EMPTY
```

This is clearly correct, because it follows the words of the statement. It costs O(n) per call and allocates a new list every time, so O(n · q) in total. With these limits that is fine even in Python. We keep it to check the real solution on small tests.

### Optimal

The optimal solution is the same idea without the copying: remove in place from a dynamic array. The time is still O(n) per call in the worst case, because the tail has to shift. But we argued above that no common container does better for "remove at position `i`" with these operations, and the small limits say that O(n) per call is the intended cost.

**C++: `vector<int>`.** For `drop-at i`, call `a.erase(a.begin() + (i - 1))`. For `drop-value v`, find the first copy with `auto it = find(a.begin(), a.end(), v)`. If `it != a.end()`, call `a.erase(it)`. If it is `end()`, do nothing; calling `erase(end())` is undefined behaviour and may crash.

**Java: `ArrayList<Integer>`.** This is where the trap of this problem lives. `ArrayList` has 2 methods called `remove`:

- `remove(int index)` removes the element at that index.
- `remove(Object o)` removes the first element equal to `o`.

Java picks the method from the type of the argument. An `int` matches `remove(int index)` exactly, so `list.remove(v)` with `int v` removes by **index**, not by value. To remove by value, pass an object: `list.remove(Integer.valueOf(v))`. Or find the index yourself with `int idx = list.indexOf(v)` and then call `list.remove(idx)` when `idx >= 0`. The reference does the 2nd: both calls then end in `remove(int index)`, and nothing is left to chance.

Now let's look at 3 tempting wrong turns.

**Wrong turn 1: `list.remove(v)` in Java.** It compiles without a warning, and it looks right. Run it on Example 3. The row is 2 3 1 3 2 and the call is `drop-value 3`. The code calls `remove(3)`, which removes index 3. That is the 4th coupon, the 2nd copy of 3, and the row becomes 2 3 1 2. **But this gives the wrong answer!** The right row is 2 1 3 2. After that the 2 rows go different ways, and the program prints 2 3 instead of 1 2. It can be worse: in Example 1, the call `drop-value 8` on a row of 4 coupons calls `remove(8)`, and index 8 does not exist. Java throws `IndexOutOfBoundsException`, and the judge reports a runtime error.

> **Note:** The same choice by type hits `List<Integer>` in many places. `list.remove(i)` with an `int` removes by index; `list.remove((Integer) v)` or `list.remove(Integer.valueOf(v))` removes by value. `list.indexOf(v)` and `list.contains(v)` take an `Object`, so they are safe. Whenever you call `remove` on a list of numbers, stop and ask which `remove` you meant.

**Wrong turn 2: the erase-remove idiom in C++.** Many people learn `a.erase(remove(a.begin(), a.end(), v), a.end())` as "the way to remove a value from a vector". It removes **every** copy of `v`. Run it on Example 1. The 1st call, `drop-value 2`, takes off all 3 copies of 2, and the row becomes 5 7 9 3 instead of 5 7 2 9 3 2. The rest of the calls then work on the wrong row, and the program prints 7 9 instead of 7 2. The fix is `find` plus 1 `erase`, which stops at the first copy.

**Wrong turn 3: forgetting that positions start at 1.** The input says `drop-at 1` for the leftmost coupon. Arrays start at index 0. If the code uses `i` as the index, `drop-at 1` removes the 2nd coupon, and `drop-at n` on a row of `n` coupons asks for an index that does not exist. In Python that raises an `IndexError`. Always convert once, right after reading: `index = i − 1`.

Let's check the plan on Example 1 by hand, with 0-based indexes. Row 5 2 7 2 9 3 2. `drop-value 2`: the first 2 is at index 1; remove it → 5 7 2 9 3 2. `drop-at 4`: index 3, the 9 → 5 7 2 3 2. `drop-value 3`: index 3 → 5 7 2 2. `drop-value 8`: not found, nothing. `drop-at 1`: index 0, the 5 → 7 2 2. `drop-value 2`: index 1 → 7 2. That matches the expected output.

**Python: `list`.** `a.pop(i - 1)` removes by position. `a.index(v)` returns the first index of `v` but raises `ValueError` if `v` is missing, so the reference checks `v in a` first. (`a.remove(v)` also removes only the first copy and is fine here; it also raises `ValueError` when `v` is missing.)

**JavaScript: `Array`.** `a.splice(i - 1, 1)` removes 1 element at an index, and `a.indexOf(v)` returns −1 when `v` is missing. Do not use `delete a[i]`: it leaves a hole and does not close up the row.

**C: a plain array.** Removal is a `memmove` of the tail 1 place left and a length that goes down by 1.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is every `drop-at i` turned into the index `i − 1` exactly once?
- Does `drop-value` remove only the first copy, and do nothing when the value is missing?
- In C++, is `erase` never called with `end()`?
- In Java, does every remove by value pass an object, or go through `indexOf`?
- Is `EMPTY` printed when the row is empty?

[[code-tabs]]

The C++ and Java code have the same loop: read the call and the number, turn it into a position, and remove that 1 element. In C++ the position comes from `x − 1` or from `find`, and `erase` removes it. In Java the position comes from `x − 1` or from `indexOf`, and since both are `int` values, `remove(int index)` is exactly the method we want. Both print the row in 1 string at the end, built with `to_string` in C++ and a `StringBuilder` in Java.

## Testing / Reflection

Let's run the code on Example 1 and watch the row change.

[[visual:remove-dry-run]]

The row starts with 7 coupons. Call 1 finds the first 2 at index 1 and removes it, so 6 coupons are left. Call 2 turns position 4 into index 3 and removes the 9. Call 3 finds the 3 at index 3 and removes it. Call 4 looks for 8, does not find it, and changes nothing. Call 5 removes index 0, the 5. Call 6 finds the first 2 at index 1 and removes it, and the row 7 2 is printed.

**Time complexity:** O(n · q) in the worst case. Each call does at most 1 scan of the row and 1 shift of the tail, both O(n). With `n, q ≤ 5000` that is at most about 2.5 · 10^7 steps.

**Space complexity:** O(n) for the row.

Interesting observations:

- **Name the operations first, then pick the container.** Order, repeats and removal by position point to a plain dynamic array.
- **2 kinds of removal, 1 final step.** Turn the value into a position with a search, and both calls end in "remove at index".
- **In Java, the type of the argument picks the method.** `remove(int)` and `remove(Object)` look the same in the code and do very different things.

How we tested it:

- The brute force, which rebuilds the row for every call, checked all small tests.
- Tests with values from 0 to 6 on long rows make values look like positions all the time, which catches `list.remove(v)` in Java.
- Tests with many repeats catch the erase-remove idiom, which removes every copy.
- Tests with `drop-at 1` and `drop-at` the last position catch an index that starts at 1.
- Tests with large values that are not on the row check that a missing value changes nothing.

Common mistakes:

- Calling `list.remove(v)` with an `int` in Java when you mean the value.
- Using the erase-remove idiom when only 1 copy must go.
- Calling `erase(find(...))` without checking for `end()`.
- Using the 1-based position as a 0-based index.
- Choosing a set, which sorts the row and drops its repeats.
- Forgetting to print `EMPTY`.

Related problems in this chapter: `parcel-counter-mix` (another mix of commands where the container must be chosen from the operations) and `boxed-id-match` (another Java trap where the type of a number changes what the code does).

Interview follow-ups:

- **What if `drop-value` should remove the rightmost copy?** Scan from the right: `find` on reverse iterators in C++, `lastIndexOf` in Java. The removal step is the same.
- **What if `n` and `q` were 2 · 10^5?** O(n) per call becomes too slow. `drop-value` can use a map from value to a sorted set of its positions, and `drop-at` needs "the `i`-th alive element", which a Fenwick tree over the original positions gives in O(log n).
- **What if there were also `insert-at i v`?** A dynamic array still works for small limits: `a.insert(a.begin() + (i − 1), v)` in C++ and `list.add(i − 1, v)` in Java.
- **What if we only need to remove all copies of a value?** Then the erase-remove idiom in C++ and `list.removeIf(w -> w == v)` in Java are exactly right.

**Revision card:** a row with order and repeats, removal by position or by value: use a dynamic array. Turn `drop-value v` into the index of the first copy (`find` in C++, `indexOf` in Java) and remove that 1 index; turn `drop-at i` into index `i − 1`. In Java, `remove(int)` is by index and `remove(Integer.valueOf(v))` is by value; in C++, the erase-remove idiom removes every copy.

**Before you call remove on a list of numbers, say out loud whether you are removing a position or a value.**
