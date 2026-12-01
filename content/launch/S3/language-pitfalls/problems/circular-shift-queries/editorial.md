## Problem

**`n` numbers sit in a circle of panels. Carry out `q` commands: scroll every number by `k` panels, change the number on panel `p`, or print the number on panel `p`.**

```
Input:
5 7
10 20 30 40 50
1 2
3 1
3 3
2 4 99
1 -3
3 1
3 5

Output:
40
10
99
10
```

At the start the panels show 10 20 30 40 50. A scroll by 2 moves every number 2 panels forward, and the last 2 wrap around to the front: 40 50 10 20 30. So panel 1 shows 40 and panel 3 shows 10. Then the number on panel 4, which is 20, becomes 99: 40 50 10 99 30. A scroll by -3 moves every number 3 panels back: 99 30 40 50 10. Panel 1 shows 99 and panel 5 shows 10.

The algorithm here is 1 small idea: do not move the numbers, remember how far they have moved. The traps are in the arithmetic of that 1 number. It goes negative, it can overflow, and the 2 languages we use most, C++ and Java, both compute `%` in a way that surprises people. This is why the problem sits in the chapter on language traps.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **The panels are fixed, the numbers move.** Panel 1 is always the same physical panel. A scroll changes which number it shows.
- **A scroll by `k` sends the number on panel `p` to panel `p + k`**, counted around the circle. After panel `n` comes panel 1 again.
- **A negative `k` scrolls backward.** -3 sends the number on panel `p` to panel `p - 3`, again around the circle.
- **A change `2 p v`** is about the panel as it looks right now: the number that panel `p` shows at this moment becomes `v`. It then moves with later scrolls like any other number.
- **A question `3 p`** asks what panel `p` shows right now.

The shape of the solution, before we know it:

```
read the numbers once -> keep 1 offset for all scrolls -> turn each panel into a stored index -> change or read that index -> print all answers at once
```

> **Note:** A scroll by `n` brings every number back to where it was. So only `k` modulo `n` matters. A scroll by 10^18 on 3 panels is the same as a scroll by 1, because 10^18 = 3 · 333333333333333333 + 1.

### Questions about the input

- How many panels and commands? **From 1 to 10^5 each.** If every scroll moves all `n` numbers, that is up to 10^5 · 10^5 = 10^10 moves. Too slow.
- How big is `k`? **From -10^18 to 10^18.** It fits in a 64-bit `long long` or `long`, not in an `int`.
- How big can the total scroll get? Up to 10^5 scrolls of 10^18 each: 10^23. A signed 64-bit integer ends at 9223372036854775807, about 9.2 · 10^18. So the plain sum of the `k` values does **not** fit. We will have to reduce as we go.
- How big are the numbers on the panels? Between -10^9 and 10^9. They fit in an `int`; we never add them, we only store and print them.
- Can `n` be 1? **Yes.** Then every scroll changes nothing.

### Questions about the output

- How many lines? 1 per command of type 3, and there is at least 1.
- Is the answer unique? **Yes.** Each answer is the 1 number on that panel.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers 40, 10, 99 and 10.

**Why this example?** It has a forward scroll, a change in the middle, and a backward scroll. The change hits panel 4 after the first scroll, so a program must find where the number shown on panel 4 is really stored. It also catches the most common mistake in the mapping: adding the offset where you should subtract it gives 30 instead of 40 for the very first question.

**Example 2:**

```
3 12
7 8 9
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
3 1
3 2
```

The answers are 9 and 7.

**Why this example?** 10 scrolls of 10^18 make a total of 10^19, more than a signed 64-bit integer can hold. 10^19 = 3 · 3333333333333333333 + 1, so the whole thing is just 1 scroll by 1: the panels show 9 7 8. A program that adds every `k` to 1 big variable and reduces only at the end overflows on the 10th scroll and gets a wrong remainder.

**Example 3:**

```
3 5
5 6 7
1 -1
3 1
2 3 -4
1 -1000000000000000000
3 2
```

The answers are 6 and -4.

**Why this example?** It has small and huge backward scrolls. -1 moves every number 1 panel back: 6 7 5. -10^18 = 3 · (-333333333333333334) + 2, so the second scroll is the same as a scroll forward by 2. A program that takes the remainder with a negative left side, or against an unsigned size, gets these wrong.

What do we notice?

- **The numbers never change their order around the circle.** A scroll only turns the whole circle. So we can keep the numbers where they started, in an array `b`, and keep 1 number `off`: how far the circle has turned forward in total.
- **Only `off` modulo `n` matters.** We keep `off` between 0 and `n - 1`.
- **Every panel maps to 1 index.** If the circle has turned forward by `off`, the number on panel `p` started on panel `p - off`, counted around the circle.
- **A change and a question use the same mapping.** Find the index, then write or read `b` there.

But first let's build a slow solution that we fully trust.

### Brute force

Do exactly what the ticker does: move the numbers.

```
for each command:
    if 1 k: s = k mod n; new[i] = a[(i - s) mod n] for every i; a = new
    if 2 p v: a[p - 1] = v
    if 3 p: print a[p - 1]
```

With 0-based positions, after a scroll forward by `s`, the new panel `i` shows what the old panel `i - s` showed. In Python `%` is never negative, so `(i - s) % n` is always a valid index.

Why is it correct? It keeps `a` equal to what the panels show after every command, so a change and a question are direct.

How fast is it? Each scroll costs O(n). With `n = q = 10^5` and mostly scrolls, that is about 10^10 moves. We wrote it in C++ with `std::rotate`, which moves the numbers in place, and ran it on our test with 10^5 numbers and about 9 · 10^4 scrolls. It took about 5.5 seconds on our machine. The limit is 1 second. We keep it only as a checker for small tests.

### Optimal

We stop moving the numbers.

**The state.** The array `b` holds the starting numbers and never moves. The number `off` says how far the circle has turned forward, modulo `n`. At the start `off = 0`.

**A scroll.** `off` becomes `(off + k) mod n`. Nothing else changes. That is O(1), however big `k` is.

**The mapping.** Use 0-based panels: `i = p - 1`. After a turn by `off`, the number on panel `i` is the 1 that started on panel `i - off`. So its index in `b` is `(i - off) mod n`, where `mod` means the maths remainder, always between 0 and `n - 1`.

Why minus? Think of the first scroll by 2 in Example 1. The number that started on index 0 (it is 10) is now on panel index 2. Going the other way, panel index 2 shows the number from index 2 - 2 = 0. Panel index 0 shows the number from index 0 - 2 = -2, which around a circle of 5 is index 3 (it is 40). That matches the picture: 40 50 10 20 30.

**A change `2 p v`.** `b[(p - 1 - off) mod n] = v`.

**A question `3 p`.** Print `b[(p - 1 - off) mod n]`.

Let's run Example 1 with `b = [10, 20, 30, 40, 50]` and `off = 0`:

- `1 2`: `off = (0 + 2) mod 5 = 2`.
- `3 1`: index `(0 - 2) mod 5 = 3`, so we print `b[3] = 40`.
- `3 3`: index `(2 - 2) mod 5 = 0`, so we print `b[0] = 10`.
- `2 4 99`: index `(3 - 2) mod 5 = 1`, so `b[1]` becomes 99. Now `b = [10, 99, 30, 40, 50]`.
- `1 -3`: `off = (2 - 3) mod 5 = -1 mod 5 = 4`.
- `3 1`: index `(0 - 4) mod 5 = 1`, so we print `b[1] = 99`.
- `3 5`: index `(4 - 4) mod 5 = 0`, so we print `b[0] = 10`.

The answers are 40, 10, 99 and 10. Correct. Note that `b` changed in exactly 1 place, for the 1 change command. The scrolls never touched it.

Now Example 2: `b = [7, 8, 9]`. Each scroll adds 10^18, and 10^18 mod 3 = 1. So after 10 scrolls, `off` went 1, 2, 0, 1, 2, 0, 1, 2, 0, 1. `3 1` reads index `(0 - 1) mod 3 = 2`, which is 9. `3 2` reads index `(1 - 1) mod 3 = 0`, which is 7. Correct, and `off` was never bigger than 2.

Finally Example 3, done the way C++ computes it, with `off = ((off + k % n) % n + n) % n` and the index `(p - 1 - off + n) % n`. Here `b = [5, 6, 7]` and `off = 0`:

- `1 -1`: in C++ `-1 % 3` is -1. Then `(0 - 1) % 3` is -1 again, `-1 + 3` is 2, and `2 % 3` is 2. So `off = 2`.
- `3 1`: index `(0 - 2 + 3) % 3 = 1`, so we print `b[1] = 6`.
- `2 3 -4`: index `(2 - 2 + 3) % 3 = 0`, so `b[0]` becomes -4. Now `b = [-4, 6, 7]`.
- `1 -1000000000000000000`: in C++ `-1000000000000000000 % 3` is -1, because 10^18 leaves 1 and the sign follows the left side. Then `(2 - 1) % 3` is 1, `1 + 3` is 4, and `4 % 3` is 1. So `off = 1`.
- `3 2`: index `(1 - 1 + 3) % 3 = 0`, so we print `b[0] = -4`.

The answers are 6 and -4. Correct. Look at the middle values: the biggest one was 4. Even though `k` was -10^18, nothing we computed after the first `%` was larger than 2n. That is the whole point of reducing early.

**Why is it correct?** Claim: after any commands, panel `i` shows `b[(i - off) mod n]`. At the start `off = 0`, and panel `i` shows `b[i]`. A scroll by `k` sends the number on panel `j` to panel `j + k`. So the new panel `i` shows what the old panel `i - k` showed, which was `b[(i - k - off) mod n]`. That is `b[(i - (off + k)) mod n]`, exactly the claim with the new `off`. Reducing `off` modulo `n` does not change any `(i - off) mod n`. A change writes into the 1 cell that panel `p` shows, so the claim stays true for all panels.

**How fast is it?** Reading is O(n). Each command is O(1): 1 remainder for a scroll, 1 index and 1 array access for a change or a question. In total O(n + q). Our C++ reference ran in about 10 ms on the largest tests, and the Python one well under a second.

### Where the language bites

The idea is done. The rest of this editorial is about writing `mod` correctly, because the 3 languages we compare all disagree with maths in some way.

**Trap 1: `%` is not `mod` for negative numbers.** In C++ and Java, `a % n` takes the sign of `a`. So `-7 % 5` is -2, not 3. Python's `%` takes the sign of `n`, so in Python `-7 % 5` is 3. JavaScript behaves like C++. In our mapping `p - 1 - off` is negative as soon as `p - 1 < off`, which happens all the time. The safe forms are:

```cpp
off = ((off + k % n) % n + n) % n;          // C++: off stays in 0..n-1
long long idx = (p - 1 - off + n) % n;      // p - 1 and off are both in 0..n-1
```

```java
off = Math.floorMod(off + k % n, (long) n); // Java: never negative for n > 0
int idx = (int) Math.floorMod(p - 1 - off, (long) n);
```

Where does the difference come from? Every language keeps the rule `a == (a / n) * n + a % n`. What differs is the division. C++, Java and JavaScript round `a / n` toward 0, so -7 / 5 is -1, and then -7 % 5 must be -7 - (-5) = -2. Python's `//` rounds down, toward minus infinity, so -7 // 5 is -2, and then -7 % 5 must be -7 - (-10) = 3. Both are honest; only 1 of them is the remainder you want for an index. Java's `Math.floorDiv` and `Math.floorMod` are the Python versions, built into Java.

Why does `((x % n) + n) % n` work? The first `%` gives a value from -(n - 1) to n - 1. Adding `n` makes it 1 to 2n - 1, never negative. The last `%` brings it into 0 to `n - 1`. For the index we can skip the first `%`: `p - 1 - off` is already between -(n - 1) and n - 1, so `+ n` and 1 `%` are enough.

**Trap 2: the total of the scrolls overflows.** It is tempting to keep `off += k` and reduce only when you read a panel, with a correct `((x % n) + n) % n`. In Python that is fine. In C++ and Java it breaks: 10 scrolls of 10^18 make 10^19, and a `long long` stops at 9223372036854775807. In C++ signed overflow is undefined behaviour; in practice the value wraps by 2^64 = 18446744073709551616. In Java it is defined, and it wraps the same way. Either way 10^19 becomes 10^19 - 2^64 = -8446744073709551616. That number is a multiple of 3, but 10^19 is not. So the remainder is wrong. The fix is to reduce every `k` before it is added: `k % n` is between -(n - 1) and n - 1, and `off` stays below `n`, so the sum is tiny.

> **Note:** Reducing before adding is the general rule for big sums under a modulus. `(a + b) mod n` equals `((a mod n) + (b mod n)) mod n`, so you lose nothing by reducing early, and you keep every middle value small.

**Trap 3: `%` with an unsigned `size()`.** In C++, `v.size()` is a `size_t`, an unsigned 64-bit number. When you write `k % v.size()` with a `long long k`, C++ first turns `k` into an unsigned value. A negative `k` becomes 2^64 + k, a huge positive number. Then `(2^64 + k) % n` equals `k mod n` only if `n` divides 2^64, that is, if `n` is a power of 2. For `n = 3` and `k = -1`: 2^64 - 1 = 18446744073709551615, and that is divisible by 3, so the remainder is 0. The scroll by -1 is simply lost. Store `n` in a signed `int` or `long long` and use it for every `%`.

**Trap 4: the direction of the mapping.** Writing `(p - 1 + off) % n` is natural if you think "the circle moved forward, so add". It is the inverse of what we need. Check with 1 tiny case before you code: after a scroll by 1, panel 2 must show what panel 1 showed.

**Trap 5: `k` in an `int` or a `double`.** `k` reaches 10^18, so `cin >> k` needs a `long long`. In Java, `StreamTokenizer` reads numbers as `double`, which is exact only up to 2^53 ≈ 9 · 10^15; 10^18 - 1 would arrive as 10^18. Our Java reference reads the bytes itself into a `long`. In JavaScript a `Number` has the same limit, so our reference turns `k` into a `BigInt`, takes `% BigInt(n)`, and only then converts the small remainder back to a `Number`.

### The tempting wrong turns

Here are the programs we actually ran, and what they printed.

**Wrong turn 1: plain `%` in C++.** `off = (off + k) % n` and `b[(p - 1 - off) % n]`.

**But this gives the wrong answer!** On Example 1, after the scroll by 2, the question `3 1` asks for `b[(0 - 2) % 5]`, which is `b[-2]`. That is memory before the vector. On our machine it printed 0 instead of 40; on another machine it may print any garbage or crash. Build it with `-fsanitize=address` and it stops at once with `heap-buffer-overflow`.

**Wrong turn 2: plain `%` in Java.** The same 2 lines in Java. Java checks every index, so the program does not print garbage: it stops with `ArrayIndexOutOfBoundsException: Index -2 out of bounds for length 5` on Example 1. That is a runtime error.

**Wrong turn 3: `off += k` without reducing.** On Example 2, the 10th addition overflows. With `-fsanitize=undefined` the program reports `signed integer overflow: 9000000000000000000 + 1000000000000000000 cannot be represented in type 'long long int'`. Without it, the program quietly prints 7 and 8 instead of 9 and 7.

**Wrong turn 4: `k % b.size()`.** On Example 3 the scroll by -1 becomes a scroll by 0, so it prints 5 and 6 instead of 6 and -4. `-Wall -Wextra` say nothing about this line. `-Wsign-conversion` does: it warns that converting `long long` to `long long unsigned int` may change the sign.

**Wrong turn 5: `+ off` in the mapping.** On Example 1 it prints 30, 50, 50 and 40 instead of 40, 10, 99 and 10.

**Wrong turn 6: really rotate the array.** Correct, but O(n) per scroll, and on our largest scroll test it ran about 5.5 seconds: TLE.

> **Note:** 3 of these 6 programs pass many tests. Wrong turn 3 passes every test where the scrolls are small. Wrong turn 4 passes every test where `n` is a power of 2 or no `k` is negative. Wrong turn 6 passes every small test. Only tests made for each trap catch them, so make such tests yourself before you submit.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Is `k` read into a 64-bit variable?
- Is every `k` reduced with `% n` before it is added to `off`?
- Is `off` always in 0..n-1 after a scroll, even for a negative `k`?
- Is the index `(p - 1 - off + n) % n`, with a minus?
- Is every `%` taken by a signed `n`, never by `size()`?
- Are the answers collected in 1 string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: read `n`, `q` and the numbers, then for each command either update `off` or compute the index and write or read `b`. C++ fixes the sign with `+ n`; Java uses `Math.floorMod`. Python needs neither, because its `%` is never negative for a positive `n` and its integers never overflow. C does what C++ does. JavaScript reduces `k` as a `BigInt` and does the rest with small `Number` values.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch `off`, the index of each panel, and the array `b`.

[[visual:ticker-offset-dry-run]]

`b` changes only once, for the change command. Every scroll only moves `off`, and every question is 1 subtraction and 1 remainder.

**Time complexity:** O(n + q). Each command is O(1). The brute force needs O(q · n), up to 10^10 moves.

**Space complexity:** O(n) for `b`.

Interesting observations:

- **Remember the motion, not the result.** A rotation of the whole array is 1 number. The same idea appears in many places: a circular buffer keeps a head index, a lazy segment tree keeps a pending add.
- **`%` means different things in different languages.** C++, Java and JavaScript keep the sign of the left side. Python keeps the sign of the right side. Maths wants 0 to `n - 1`. Know which 1 you are using.
- **A correct formula can still overflow on the way.** `((off % n) + n) % n` is correct maths, but `off` itself must not pass 2^63 first.
- **Unsigned types change negative numbers silently.** Mixing `size()` with a signed value is a classic way to lose a minus sign.

How we tested it:

- The brute force, in Python, checked every small test.
- Example 1 and many small tests catch plain `%` in C++ (garbage) and Java (runtime error), and the `+ off` mapping.
- Tests with 10 or more scrolls near 10^18 or -10^18 overflow an unreduced `off`.
- Tests with `n = 3` and negative `k` catch `% size()`.
- Tests with `n = 1`, with scrolls by multiples of `n`, and with changes before and after scrolls check the edges.
- A test with 10^5 numbers and about 9 · 10^4 short scrolls makes the real rotation run out of time.

A habit worth copying: when a problem has a fast trick, keep the slow, obvious version next to it. Write a tiny generator with small `n` and random `k` of both signs, run both programs on 1000 such inputs, and compare the outputs. A wrong sign or a wrong direction shows up within seconds, long before the judge sees your code.

Common mistakes:

- Using `%` as if it never returned a negative value.
- Adding all the `k` values first and reducing at the end.
- Taking `%` by `size()`.
- Adding the offset in the mapping instead of subtracting it.
- Reading `k` into an `int`, or through a `double`.
- Really rotating the array on every scroll.

Related problems in this chapter: `clock-wrap-modulo` (the same `%` trap on a clock) and `product-limit-check` (64-bit overflow).

Interview follow-ups:

- **What if a command scrolls only panels `l` to `r`?** Then 1 offset is not enough. A balanced tree with split and merge (a treap) cuts out the range, turns it, and puts it back in O(log n).
- **What if we also need the sum of the numbers on panels `l` to `r`?** Map `l` and `r` to stored indexes. The range is 1 or 2 pieces of `b`, so prefix sums (with a Fenwick tree for the changes) answer it in O(log n).
- **What if we must print the whole circle at the end?** Print `b[(i - off + n) % n]` for `i` from 0 to `n - 1`. 1 pass, O(n).
- **What if 2 circles of different sizes share the same scroll commands?** Keep 1 offset per circle, each reduced by its own size.
- **What if the console also has an undo, which cancels the last scroll?** Keep a stack of the reduced scrolls. Undo pops the last 1, `s`, and sets `off = (off - s + n) % n`. A change command can be undone the same way if you also push the old value and its index. Each undo is O(1).
- **Why not reduce only once, with `__int128` in C++?** That works here: 10^23 fits in 128 bits. But it is slower, not available in Java, and it hides the real rule, which is to reduce as you go.

**Revision card:** never move the data; `off = ((off + k % n) % n + n) % n` (Java: `Math.floorMod`); panel `p` is index `(p - 1 - off + n) % n`; reduce every `k` before adding; never `%` by `size()`; O(n + q).

**Keep 1 offset instead of moving the circle, and reduce every scroll into 0 to n - 1 at once: then `%` can never go negative and the sum can never overflow.**
