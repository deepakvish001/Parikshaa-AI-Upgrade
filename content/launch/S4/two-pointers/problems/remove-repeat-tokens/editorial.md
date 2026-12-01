## Problem

**Given `n` token numbers `a[1..n]` in non-decreasing order, keep the first copy of every number at the front of the same array, in order. Print how many numbers are kept, then those numbers.**

```
Input:
8
3 3 5 7 7 7 9 12

Output:
5
3 5 7 9 12
```

The reader read token 3 twice and token 7 three times. Each number kept once gives 3, 5, 7, 9 and 12: 5 numbers.

## Understand The Problem

Let's not jump to code. The task sounds simple, "remove the repeats", but 3 small words in the statement decide how we must do it.

- **Sorted.** The numbers come in non-decreasing order. So all copies of 1 number stand **next to each other**, in 1 block. A 7 can never appear, then a 9, then a 7 again.
- **In place.** We do not build a second list. The kept numbers must end up at the **front of the same array**, in the boxes `a[0], a[1], ..., a[k - 1]` (0-based in code).
- **First copy, in order.** We keep 1 copy of each number, and the kept numbers stay in their original order. Since the list is sorted, that order is increasing.

What do we print? 2 lines: the count `k`, then the `k` kept numbers. The boxes after `a[k - 1]` may hold anything; we simply do not print them. This is exactly the contract of the classic in-place routine: it returns `k`, and only the first `k` boxes are the answer.

The shape of the solution, before we know it:

```
read n, a (sorted) -> move each new number to the front -> k = how many are kept -> print k, then a[0..k-1]
```

> **Note:** When a task says "in place", ask what the caller will read afterwards. Here it reads only the first `k` boxes. The rest of the array is free space for you, and you do not need to clean it.

### Questions about the input

- How many numbers? **From 1 to 10^5.** So `n = 1` is possible, and then there is nothing to compare.
- Is the list sorted? **Yes, non-decreasing.** Equal numbers are next to each other.
- How large is a number? **From 1 to 10^9.** It fits in an `int`, but we read into `long long` / `long`, which costs nothing.
- Can every number be the same? **Yes.** Then `k = 1`.
- Can every number be different? **Yes.** Then `k = n`, and the array does not change.

### Questions about the output

- Can `k` be 0? **No.** `n ≥ 1`, and the first number is always kept.
- Is the second line ever empty? **No,** for the same reason.
- Can several outputs be right? **No.** The kept numbers are the different values in increasing order.

Short questions, but they shape the code: the start value of the kept part, what happens with `n = 1`, and what exactly is printed.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 8`, numbers `3 3 5 7 7 7 9 12` → `5`, then `3 5 7 9 12`.

**Why this example?** It has a block of 2 (the 3s), a block of 3 (the 7s), and single numbers between and after them, including a single number at the very end. That last 12 is where one common mistake shows up.

**Example 2:** `n = 4`, numbers `6 6 6 6` → `1`, then `6`.

**Why this example?** Every number is the same. Only the first is kept, and the whole rest of the array is repeats.

**Example 3:** `n = 1`, number `42` → `1`, then `42`.

**Why this example?** There is no neighbour to compare with. Any code that looks at a second number before it checks that one exists crashes here.

Let's start from index 0 on Example 1 and do it the way a person would at a desk: read each number and decide if it is new.

- Index 0: 3. The first number is always new. Kept: `3`.
- Index 1: 3. Same as the last kept number, 3. Skip.
- Index 2: 5. Different from 3. New. Kept: `3 5`.
- Index 3: 7. Different from 5. New. Kept: `3 5 7`.
- Index 4: 7. Same as 7. Skip.
- Index 5: 7. Same as 7. Skip.
- Index 6: 9. Different from 7. New. Kept: `3 5 7 9`.
- Index 7: 12. Different from 9. New. Kept: `3 5 7 9 12`.

5 numbers kept.

Observations:

- **A number is new exactly when it differs from the last kept number.** Because the list is sorted, we never need to look further back. A number equal to some older kept value would have to be equal to the last kept one too.
- **The kept list is never longer than the part we have read.** After reading `i + 1` numbers we have kept at most `i + 1`. So the kept list fits in the front part of the array that we have already read. Writing there never overwrites a number we still need.
- **Every number is read once.** There is no going back.

The second observation is what makes "in place" possible. Two positions move through the same array: one reads, one writes, and the writer is never ahead of the reader.

### Brute force

There are 2 plain ways, and each has a problem.

The first builds a **new list**:

```
kept = empty list
for each number v in a:
    if kept is empty or the last of kept != v:
        append v to kept
print length of kept, then kept
```

It is correct and fast, O(n). It is our `brute.py`. But it uses a second list of up to `n` numbers, and the statement asks for the work to be done in the same array. In an interview, this is the answer the interviewer will accept and then say: "now without the extra list".

The second stays in place by **deleting** each repeat and shifting everything after it 1 box to the left:

```
i = 1
while i < length:
    if a[i] == a[i - 1]:
        delete a[i] (shift a[i + 1 ..] left by 1)
    else:
        i = i + 1
```

It is correct and uses no second list. But every delete moves up to `n` numbers. In Example 2, with `n` copies of 1 number, there are `n - 1` deletes, each shifting almost the whole array. For `n = 10^5` that is about `10^5 · 10^5 / 2 = 5 · 10^9` moves. That is far over the time limit. `vector::erase` in C++, `list.pop(i)` in Python and `ArrayList.remove(i)` in Java all shift like this, so a loop of them is quietly quadratic.

> **Note:** A single delete from the middle of an array is O(n), even if it is 1 line of code. A loop of deletes is O(n^2). When you see `erase`, `remove(i)` or `pop(i)` inside a loop, count the shifts.

### Optimal

Keep 2 indices in the same array:

- **`slow`**: the index of the **last kept number**. The kept list is `a[0..slow]`.
- **`fast`**: the index of the number being **read** now.

At the start, `a[0]` is kept, so `slow = 0`, and reading starts at `fast = 1`. For each `fast`:

- If `a[fast] == a[slow]`, it is a repeat of the last kept number. Do nothing; `fast` moves on.
- If `a[fast] != a[slow]`, it is new. Move `slow` 1 step and copy it there: `slow++`, `a[slow] = a[fast]`.

At the end, the kept list is `a[0..slow]`, so `k = slow + 1`.

Let's walk Example 1, `3 3 5 7 7 7 9 12` (indices 0 to 7):

- Start: `slow = 0` on the first 3.
- `fast = 1`: 3 vs `a[0] = 3`. Same. Skip.
- `fast = 2`: 5 vs 3. New. `slow = 1`, `a[1] = 5`. Front: `3 5`.
- `fast = 3`: 7 vs `a[1] = 5`. New. `slow = 2`, `a[2] = 7`. Front: `3 5 7`.
- `fast = 4`: 7 vs `a[2] = 7`. Same. Skip.
- `fast = 5`: 7 vs 7. Same. Skip.
- `fast = 6`: 9 vs 7. New. `slow = 3`, `a[3] = 9`. Front: `3 5 7 9`.
- `fast = 7`: 12 vs 9. New. `slow = 4`, `a[4] = 12`. Front: `3 5 7 9 12`.

`k = slow + 1 = 5`. The array now holds `3 5 7 9 12 7 9 12`. The last 3 boxes are leftovers, and we do not print them.

Example 2 is the other end. `slow = 0` on the first 6, and `fast` reads 6, 6 and 6. Each one equals `a[0]`, so nothing is written and `slow` never moves. `k = 1`, and we print `1` and `6`. The array is unchanged, and that is fine: its first box is the whole answer.

Example 3 needs no special code: with `n = 1` the loop `fast = 1; fast < 1` never runs, `slow` stays 0, and `k = 1`. We print `1` and `42`.

**Why is it correct?** At every moment, `a[0..slow]` holds each different value seen in `a[0..fast - 1]`, once, in order. That is true at the start (`a[0]` alone). When `a[fast]` equals `a[slow]`, it is a value we already hold, and nothing changes. When it differs, the list is sorted, so `a[fast]` is larger than every kept value, so it is new, and it goes right after them. The write at `slow + 1` is safe, because `slow + 1 ≤ fast`: that box has already been read.

Now the tempting wrong turns.

The first is to compare each number with the **next** one: "keep `a[i]` if `a[i] != a[i + 1]`". It feels natural, because it looks for the end of each block. The loop must stop at `i = n - 2` so that `a[i + 1]` exists. **But this gives the wrong answer!** The last number is never kept, because it is never `a[i]` for any `i` in the loop. On Example 1 it prints `4` and `3 5 7 9`, without the 12. On Example 3 it prints `0` and an empty line. The lesson: compare with the **last kept** number, which always exists, not with a neighbour that may not.

The second is forgetting `n = 1`. A learner who knows `a[0]` is always kept may write a `do { ... } while (fast < n);` loop. A do-while runs its body once before checking the condition, so with 1 number it reads `a[1]`. In Java that throws `ArrayIndexOutOfBoundsException`; in C++ it reads outside the array, which is undefined behaviour. Example 3 is there to catch it. A plain `for` or `while` that checks first is safe.

The third is printing the **whole array** after compacting. `k` is right, but the second line has `n` numbers: the kept part and the leftovers. On Example 1 it prints `3 5 7 9 12 7 9 12`. The leftovers are not cleaned, and they should not be printed.

> **Note:** The slow pointer is the end of the answer, and the fast pointer is the end of the input you have read. Keep the 2 roles clear, and most bugs in this pattern disappear: compare with what you **kept**, write after what you **kept**, and print what you **kept**.

**C++: slow writes, fast reads.**

```cpp
int slow = 0;
for (int fast = 1; fast < n; fast++) {
    if (a[fast] != a[slow]) {
        slow++;
        a[slow] = a[fast];
    }
}
int k = slow + 1;
cout << k << "\n";
for (int i = 0; i < k; i++) cout << (i ? " " : "") << a[i];
cout << "\n";
```

The loop starts at `fast = 1`, so it does nothing when `n = 1`. Printing stops at `k`, not at `n`.

**Java: the same, with a `StringBuilder` for the output.**

```java
int slow = 0;
for (int fast = 1; fast < n; fast++) {
    if (a[fast] != a[slow]) {
        slow++;
        a[slow] = a[fast];
    }
}
int k = slow + 1;
StringBuilder out = new StringBuilder();
out.append(k).append('\n');
for (int i = 0; i < k; i++) {
    if (i > 0) out.append(' ');
    out.append(a[i]);
}
System.out.println(out);
```

Up to 10^5 numbers are printed, so we collect them in a `StringBuilder` and print once. Calling `System.out.print` 10^5 times is much slower.

## Writing The Solution

The loop is 5 lines. Sanity checks first:

- Does `slow` start at 0, because `a[0]` is always kept?
- Does `fast` start at 1 and stop before `n`?
- Is the comparison with `a[slow]`, the last kept number, not with `a[fast + 1]`?
- Is `slow` moved **before** the copy, so the new number goes after the last kept one?
- Is `k = slow + 1`?
- Do you print only `a[0..k - 1]`?
- Does `n = 1` print `1` and the number?

[[code-tabs]]

All 5 programs run the same slow and fast loop on the array they read, with no second list. C++ and Java build the whole output in a string first, then print it once. C uses `printf` with a space before every number except the first. JavaScript slices the first `k` numbers and joins them with spaces. Python does the same with `a[:k]`.

## Testing / Reflection

Let's run the code on Example 1 and watch the kept part grow at the front.

[[visual:metro-tokens-dry-run]]

`fast` visits indices 1 to 7. 4 times it finds a new number (5, 7, 9 and 12) and writes it right after the last kept one. 3 times it finds a repeat and skips it. The front of the array becomes `3 5 7 9 12`.

**Time complexity:** O(n). `fast` moves from 1 to `n - 1` once, and each step does 1 comparison and at most 1 copy. `slow` only moves forward and never passes `fast`. For `n = 10^5` that is about 10^5 steps, against about 5 · 10^9 shifts for the delete-and-shift approach.

**Space complexity:** O(1) extra. The answer is built inside the input array. (Reading the input itself needs O(n), as always.)

Interesting observations:

- **Sorted turns "seen before?" into "same as the last kept?"** Without sorting we would need a set to remember every value.
- **The writer never passes the reader.** `slow ≤ fast` at every step, so writing at `slow` never destroys a number we have not read yet.
- **In place does not mean cleaned.** The boxes after `k - 1` keep their old values; the contract is to print only the first `k`.
- **The same 2-pointer shape solves many tasks.** Moving zeros to the end, keeping at most 2 copies, removing a given value: a reader, a writer, and a rule for when to write.

How we tested it:

- The brute force, building a new list, checked every small test.
- Tests where the last number appears once, after a long block of repeats, catch the "compare with the next one" loop that drops the last number.
- Tests with `n = 1` catch a do-while loop that reads `a[1]`.
- Tests with few different values and many repeats make the kept part much shorter than the array, so printing all `n` boxes is caught.
- Tests where every number is the same, and where every number is different, check both ends: `k = 1` and `k = n`.
- Tests with 10^5 numbers check the speed and the output size.

Common mistakes:

- Comparing with `a[i + 1]` and forgetting the last number.
- Comparing with `a[fast - 1]` and writing to `a[slow]` without thinking about which box was changed. (It happens to work here, but it is fragile.)
- Writing at `slow` and then moving it, which overwrites the last kept number.
- Using a do-while loop, or reading `a[1]` before checking `n`.
- Printing all `n` numbers, or printing `slow` instead of `slow + 1`.
- Deleting repeats one by one with `erase` or `remove(i)`, which is O(n^2).

Related problems in this chapter: `move-zeros-keep-order` (the same reader and writer, keeping non-zeros), `remove-duplicates-at-most-twice` (compare with the number 2 places back in the kept part), and `common-in-two-sorted` (2 sorted lists, 2 readers, 1 writer).

Interview follow-ups:

- **What if each number may stay at most twice?** Compare `a[fast]` with `a[slow - 1]` instead of `a[slow]`, and start `slow` at 1. That is `remove-duplicates-at-most-twice`.
- **What if the list is not sorted?** Repeats are no longer next to each other. Use a hash set of seen values, or sort first if the order may change.
- **What if the list is a linked list?** The same idea works by changing `next` links: skip a node when its value equals the last kept node's value.
- **What if you must also report how many copies each number had?** Count while `fast` moves: when a new number starts, the length of the previous block is `fast` minus where that block began.
- **Can you avoid copying when nothing repeats?** Copy only when `slow + 1 != fast`. It saves writes, which matters on slow memory, but the time complexity is the same.

**Revision card:** `slow = 0`; for `fast` from 1 to `n - 1`: if `a[fast] != a[slow]`, `slow++`, `a[slow] = a[fast]`. `k = slow + 1`; print `a[0..k - 1]`. O(n), O(1) extra.

**A reader and a writer in 1 array: compare with what you kept, write right after what you kept, and print only what you kept.**
