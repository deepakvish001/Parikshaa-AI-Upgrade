## Problem

**A shelf of `n` books gets `q` operations: `rotl k` and `rotr k` turn the whole shelf left or right by `k` places, and `rev l r` reverses the books at positions `l` to `r`. Print the shelf after all the operations.**

```
Input:
6 6
11 22 33 44 55 66
rotl 2
rev 2 5
rotr 8
rev 1 6
rotl 6
rotr 1

Output:
44 55 66 11 33 22
```

`rotl 2` moves the 2 leftmost books to the right end: `33 44 55 66 11 22`. `rev 2 5` reverses positions 2 to 5: `33 11 66 55 44 22`. `rotr 8` on 6 books is the same as `rotr 2`: `44 22 33 11 66 55`. `rev 1 6` reverses the whole shelf: `55 66 11 33 22 44`. `rotl 6` turns the shelf all the way round, so nothing changes. `rotr 1` moves the last book to the front: `44 55 66 11 33 22`.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **`rotl k` is "take the leftmost book and put it at the right end", `k` times.** After `rotl 1`, the book that was second is now first.
- **`rotr k` is the mirror: "take the rightmost book and put it at the left end", `k` times.** After `rotr 1`, the last book is now first.
- **`k` can be much bigger than `n`.** It goes up to 10^9 while the shelf has at most 2000 books. Turning a shelf of `n` books by `n` places brings every book back to where it was.
- **`rev l r` reverses a part of the shelf.** Positions start at 1, and both `l` and `r` are included. `rev 3 3` changes nothing.
- **We print the shelf only once, at the end.**

The shape of the solution, before we know it:

```
read the shelf -> for each operation: rotate or reverse the whole array -> print
```

> **Note:** A rotation by `k` is the same as a rotation by `k % n`. Every full turn of `n` places is a do-nothing. So the first step of every `rotl` and `rotr` is to reduce `k`, before we touch the shelf.

### Questions about the input

- How many books and operations? **Each up to 2000.**
- How big is `k`? **Up to 10^9.** It fits in an `int`, but we must not loop `k` times.
- Are the book ids different? **Yes**, from 1 to 10^9. That makes the output easy to check by eye.
- Is `rev l r` always valid? **Yes**, `1 ≤ l ≤ r ≤ n`.

### Questions about the output

- How many lines? **1.** The `n` ids in shelf order, separated by single spaces.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 6 books and 6 operations above → `44 55 66 11 33 22`.

**Why this example?** It has every kind of operation. `rotr 8` has `k > n`, `rotl 6` has `k = n`, and `rev 1 6` reverses the whole shelf while `rev 2 5` reverses only the middle. If you swap the 2 directions of rotation, or reverse 1 book too few, the final shelf comes out different.

**Example 2:** 1 book `7`, operations `rotl 1000000000`, `rotr 5`, `rev 1 1` → `7`.

**Why this example?** With 1 book every operation is a do-nothing. It checks that `k % n` with `n = 1` is 0, and that a rotation by 0 and a reversal of 1 position both leave the shelf alone. It also has the largest `k`: a program that turns the shelf 1 step at a time, 10^9 times, is already too slow here.

**Example 3:** 5 books `10 20 30 40 50`, operations `rotl 7`, `rev 1 3` → `50 40 30 10 20`.

**Why this example?** `rotl 7` on 5 books is `rotl 2`, giving `30 40 50 10 20`. Then `rev 1 3` turns `30 40 50` into `50 40 30`. A program that rotates the wrong way gets `40 50 10 20 30` after the first step, and a different final shelf.

What did we do by hand? For a rotation we first **reduced `k` mod `n`**, then **cut the shelf into 2 pieces and swapped them**: `rotl 2` on 6 books takes the first 2 books and puts them after the other 4. For `rev l r` we **flipped one piece in place**. Each operation touched at most `n` books.

Observations:

- `rotl k` with `s = k % n` is: the books from position `s + 1` to `n`, then the books from 1 to `s`.
- `rotr k` with `s = k % n` is `rotl (n - s)`. Moving the last `s` books to the front is the same as moving the first `n - s` books to the back.
- `rev l r` touches `r - l + 1` books. Nothing else moves.

Which container fits? A rotation alone could be done with a queue or a deque: pop from one end, push at the other. But `rev l r` needs to reach any position in the middle of the shelf, and a queue cannot do that. So we keep the whole shelf in a plain array (`vector` in C++, `ArrayList` in Java) and let the library change the whole array, or a part of it, in 1 call. That is the point of this problem: the right call on the right container, applied to the whole array at once, and not 1 book at a time.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
for each operation:
    if rotl k: repeat k times: take the first book, put it at the end
    if rotr k: repeat k times: take the last book, put it at the front
    if rev l r: swap positions l and r, then l + 1 and r - 1, ... until they meet
print the shelf
```

This is exactly what the statement says, so it is correct. Moving 1 book from the front of an array to the back shifts every other book, so 1 step costs O(n). With `k` up to 10^9, a single `rotl` is 10^9 steps of 2000 moves each. That is hopeless. Even our brute force for the small tests first reduces `k` to `k % n`; then each rotation is at most `n` steps of O(n), which is fine for small shelves.

> **Note:** The step-by-step loop is the kind of program that passes every sample with small `k` and then dies on the first test with a big one. When a number in the input can be far bigger than the size of the data, ask what repeats, and reduce it first.

### Optimal

Here is the plan with library calls.

```
for each operation:
    if rotl k: s = k % n; rotate left by s      # std::rotate / Collections.rotate
    if rotr k: s = k % n; rotate right by s
    if rev l r: reverse positions l..r          # std::reverse / Collections.reverse
print the shelf
```

Why is this correct? A left rotation by `s` puts the book at position `i` at position `i - s`, wrapping around the end. Doing that `k` times moves it by `k` places, and moving by `n` places is a full turn, so only `k % n` matters. A right rotation by `s` is the same as a left rotation by `n - s`. The library calls do exactly these moves in O(n), so each operation is O(n). With `n` and `q` both up to 2000, the whole run is at most about 4 · 10^6 book moves, which is tiny. There is no need for anything smarter.

**C++: `std::rotate` and `std::reverse`.** `rotate(first, middle, last)` is the one call to know well. It makes `*middle` the new first element, and keeps the order of everything else. So it is a **left** rotation by `middle - first`:

```cpp
int s = k % n;
rotate(shelf.begin(), shelf.begin() + s, shelf.end());            // rotl
rotate(shelf.begin(), shelf.begin() + (n - s) % n, shelf.end());  // rotr
reverse(shelf.begin() + (l - 1), shelf.begin() + r);              // rev l r
```

Look at `rotr`. A right rotation by `s` is a left rotation by `n - s`, so `middle` is `begin + (n - s)`. The extra `% n` handles `s = 0`: then `n - s` is `n`, and `begin + n` is the end iterator. `rotate` with `middle == last` is allowed and does nothing, but `% n` makes the intent plain.

Why reduce `k` at all in C++? Because `middle` must point inside the range `[first, last]`. `shelf.begin() + 1000000000` points far past the end of a vector of 2000 books. That is undefined behaviour: the program may crash, or quietly write over other memory. Always compute `k % n` first.

Now the tempting slip. The name `rotate` says nothing about the direction, so it is easy to write `begin + s` for `rotr` and `begin + (n - s)` for `rotl`. Let's try it on Example 3. `rotl 7` becomes `s = 2`, and this code uses `middle = begin + 3`, so the shelf becomes `40 50 10 20 30`. **But this gives the wrong answer!** `rotl 2` should give `30 40 50 10 20`. The code turned the shelf 2 places to the right instead of 2 places to the left. After `rev 1 3` it prints `10 50 40 20 30`, not `50 40 30 10 20`. A quick way to remember: **`middle` is the book that ends up first.** After `rotl 2` on `10 20 30 40 50`, the first book should be 30, the book at index 2, so `middle = begin + 2`.

For `rev l r`, the range is half-open, as everywhere in the C++ library. `begin + (l - 1)` points at position `l`, and the end iterator must point **1 past** position `r`, which is `begin + r`. If you write `begin + (r - 1)`, position `r` is left out. On Example 1 `rev 2 5` would then reverse only positions 2 to 4, and the final shelf comes out as `44 55 66 33 22 11`.

> **Note:** In C++ every range is `[first, last)`: `first` is included, `last` is not. For 1-based positions `l..r`, that is `begin + (l - 1)` to `begin + r`. The same rule holds for Java's `subList(from, to)`: `from` is included, `to` is not.

**Java: `Collections.rotate` and `Collections.reverse` on a `List`.** Java arrays have no rotate, but `Collections` works on any `List`, so the reference keeps the shelf in an `ArrayList<Integer>`.

`Collections.rotate(list, distance)` moves the element at index `i` to index `(i + distance) mod size`. A positive distance moves every book to a **higher** index, which is a **right** rotation. So:

```java
Collections.rotate(shelf, -k);   // rotl k
Collections.rotate(shelf, k);    // rotr k
Collections.reverse(shelf.subList(l - 1, r));   // rev l r
```

This is the opposite way of thinking from C++. In C++ you name the element that goes first; in Java you name how far every element moves. It is easy to write `Collections.rotate(shelf, k)` for `rotl`, because "rotate by `k`" sounds like "rotate left by `k`". That program gets every `rotl` wrong and every `rotr` right, and on Example 1 it prints `66 11 22 33 55 44`. `Collections.rotate` accepts any distance, even a negative one or one bigger than the size, and reduces it itself, so `k % n` is not needed for correctness here. The reference still reduces it, to keep the same habit as in C++.

`shelf.subList(l - 1, r)` is not a copy. It is a view of positions `l` to `r` of the same list, so `Collections.reverse` on it changes the shelf itself. That one line is the whole `rev` operation.

**Python: slicing.** `shelf[s:] + shelf[:s]` is a left rotation by `s`, and `shelf[l - 1:r] = shelf[l - 1:r][::-1]` reverses a part in place. Python slices are half-open too.

**C: 3 reversals.** C has no rotate, but a left rotation by `s` is just 3 reversals: reverse the first `s` books, reverse the other `n - s` books, then reverse the whole shelf. Why does that work? On `10 20 30 40 50` with `s = 2`: reversing `10 20` and `30 40 50` gives `20 10 50 40 30`, and reversing all of it gives `30 40 50 10 20`. The last reversal puts the second piece in front of the first, and it also undoes the first 2 reversals inside each piece.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is `k` reduced mod `n` before it is used as an offset?
- Does `rotl` use `middle = begin + s` in C++, and a **negative** distance in Java?
- Does `rotr` use `begin + (n - s) % n` in C++, and a positive distance in Java?
- Does `rev l r` end at `begin + r` (C++) or `subList(l - 1, r)` (Java), so that position `r` is included?
- Is `k` read as a number large enough for 10^9?
- Is the shelf printed once, at the end, with single spaces?

[[code-tabs]]

The C++ code keeps the shelf in a `vector<int>`, reduces `k` with `% n`, and calls `rotate` or `reverse` once per operation. The Java code reads each line with a `BufferedReader` and a `StringTokenizer`, keeps the shelf in an `ArrayList<Integer>`, and calls `Collections.rotate` with a negative distance for `rotl` and a positive one for `rotr`, and `Collections.reverse` on a `subList` for `rev`. Both build the final line once and print it. The Python version does the same with slices.

## Testing / Reflection

Let's run the code on sample 1 and watch the shelf after each operation.

[[visual:shelf-dry-run]]

`rotl 2`: `s = 2`, and the first 2 books, 11 and 22, go to the right end: `33 44 55 66 11 22`. `rev 2 5`: positions 2 to 5 hold `44 55 66 11`, which become `11 66 55 44`, so the shelf is `33 11 66 55 44 22`. `rotr 8`: `s = 8 % 6 = 2`, and the last 2 books, 44 and 22, go to the front: `44 22 33 11 66 55`. `rev 1 6` reverses everything: `55 66 11 33 22 44`. `rotl 6`: `s = 0`, nothing moves. `rotr 1`: the last book, 44, goes to the front: `44 55 66 11 33 22`. That is the answer.

**Time complexity:** O(q · n). Each operation is 1 library call that moves at most `n` books. With `n, q ≤ 2000` that is at most about 4 · 10^6 moves.

**Space complexity:** O(n) for the shelf. `std::rotate`, `std::reverse`, `Collections.rotate` and `Collections.reverse` all work in place. The Python slices make a new list per rotation, which is still O(n).

Interesting observations:

- **Reduce first.** `k % n` turns a huge rotation into a small one, and in C++ it keeps `middle` inside the range.
- **C++ `rotate` names the new first element.** `middle = begin + s` is a left rotation by `s`.
- **Java `Collections.rotate` names the distance every element moves.** Positive is right, negative is left.
- **Ranges are half-open.** `reverse(begin + l - 1, begin + r)` and `subList(l - 1, r)` include position `r`.
- **A rotation is 3 reversals.** Useful in C, and a nice interview question on its own.

How we tested it:

- The brute force, which moves 1 book at a time and swaps for reversals, checked every small test.
- Tests with only rotations, many of them by `n - 1`, `n` or `n + 1` places, catch a swapped direction and a Java sign mix-up.
- Tests with only reversals, many of length 1 or 2, catch an end iterator that stops 1 early.
- Tests where every `k` is close to 10^9 catch a program that turns the shelf 1 step at a time.
- A shelf of 1 book checks `k % 1 = 0`.

Common mistakes:

- Using `k` directly as an offset, without `% n`.
- Swapping the 2 directions of `std::rotate`.
- Passing a positive distance to `Collections.rotate` for a left rotation.
- Ending a reversal at `begin + (r - 1)`.
- Reversing a copy of a part (for example `new ArrayList<>(shelf.subList(...))`) and forgetting to write it back.
- Rotating 1 step at a time, `k` times.

Related problems in this chapter: `dedupe-sorted-list` (`sort`, `unique` and `erase` changing a whole array in place) and `permutation-filter-count` (`next_permutation`, another library call that rearranges a whole array in place).

Interview follow-ups:

- **What if `n` and `q` were 2 · 10^5?** O(q · n) would be too slow. Keep the rotations as 1 number: an offset `off` such that shelf position `i` is array index `(i + off) % n`. `rotl k` adds `k` to `off`, and `rotr k` subtracts it, both O(1). Reversals of ranges are harder; they need a balanced tree with a "reversed" flag, such as an implicit treap.
- **What if there were only rotations?** Then the offset alone is enough, and the answer is 1 rotation by the total offset at the end: O(n + q).
- **What if a query asks which book is at position `p`, between the operations?** With only rotations, it is `shelf[(p - 1 + off) % n]`, O(1).
- **How do you rotate an array in place without the library and without a second array?** With the 3 reversals of the C reference.

**Revision card:** for whole-array rotations, reduce `s = k % n` first. C++: `rotate(b, b + s, e)` is a left rotation (`middle` becomes first), and `rotate(b, b + (n - s) % n, e)` is a right one. Java: `Collections.rotate(list, d)` moves index `i` to `i + d`, so left is `-s` and right is `+s`. Reverse positions `l..r` with `reverse(b + l - 1, b + r)` or `Collections.reverse(list.subList(l - 1, r))`.

**Reduce `k` mod `n`, know which way the library turns, and remember that every range ends 1 past its last element.**
