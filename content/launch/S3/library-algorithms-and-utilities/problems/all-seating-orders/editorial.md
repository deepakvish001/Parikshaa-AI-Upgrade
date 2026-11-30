## Problem

**You get `n` different names (`n ≤ 8`). Print every order of them, 1 per line, in lexicographic (dictionary) order, and then the number of orders.**

```
Input:
3
RK AM PS

Output:
AM PS RK
AM RK PS
PS AM RK
PS RK AM
RK AM PS
RK PS AM
6
```

Sorted, the names are AM, PS, RK, and that is the first order. Then come the other orders that start with AM, then those that start with PS, then those that start with RK.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** An order of all the names is a **permutation**. "Lexicographic order" means dictionary order: compare 2 orders seat by seat, and the first seat where they differ decides.

Break the statement into parts:

- **Every order**: each name sits exactly once in each line. No order may be missing, and none may repeat.
- **In dictionary order**: the smallest order first, the largest last.
- **The count**: 1 last line with the number of orders.

The shape of the solution:

```
sort the names                 (this is the first order)
repeat:
    print the current order
    move to the next order in dictionary order
until there is no next order
print the count
```

### Questions about the input

- How many names? **1 to 8.** The number of orders is `n!`: 1 · 2 · … · n. For `n = 8` that is 40320.
- How long is a name? **1 or 2 capital letters.** This keeps the output under 1 MiB: 40320 lines of 8 names of at most 2 letters, with spaces, is about 970000 bytes.
- Are the names sorted? **No.** They come in any order.

### Questions about the output

- `n!` lines of names, then 1 line with `n!`.

## Coming Up With The Solution

Let's do some cases by hand.

**Example 1:** the sample above → 6 orders, then `6`.

**Why this example?** The input `RK AM PS` is not the first order. It is the 5th one. A program that starts from the input order will miss 4 orders.

**Example 2:** `Z` → `Z`, then `1`.

**Why this example?** With 1 name there is exactly 1 order. The sorted order is also the last order. A loop that moves to the next order before printing prints nothing at all.

**Example 3:** `B A AB` → `A AB B`, `A B AB`, `AB A B`, `AB B A`, `B A AB`, `B AB A`, then `6`.

**Why this example?** It checks how strings compare. `A` comes before `AB`, because `A` is the start of `AB`. And `AB` comes before `B`, because the first letters `A` and `B` already decide. So the sorted order is `A AB B`.

Observations:

- `n!` is at most 40320, so printing every order is fine. The work is in printing them in the right order without missing any.
- If we can step from 1 order to the next one, we only need a starting point: the smallest order, which is the sorted list.

### Brute force

Build every order by trying each free name in each seat. Store all `n!` orders, sort the list, then print it.

```
build(seat): if all seats are full: store the order
             else for each unused name: put it here, build(seat + 1)
sort the stored orders; print them; print their count
```

This is correct. It stores all 40320 orders and sorts them, which costs O(n! · n log(n!)) time and O(n! · n) memory. At this size it still runs fast. But the library gives us a cleaner tool that needs no extra list.

### Optimal

C++ has `next_permutation(a.begin(), a.end())` in `<algorithm>`. It rearranges the range into the **next** order in dictionary order and returns `true`. If the range is already the **last** order (all names in falling order), it turns it back into the first order and returns `false`.

How does it find the next order? Take `AM RK PS`, the 2nd order:

1. From the right, find the first place where a name is smaller than the one after it. `RK > PS`, but `AM < RK`. So `i` is the seat of `AM`.
2. From the right, find the first name bigger than `AM`. That is `PS`. Swap them: `PS RK AM`.
3. The part after seat `i` is falling (`RK AM`). Reverse it so it rises: `PS AM RK`.

That is exactly the 3rd order. Step 3 is the key: after the swap, the tail is the largest possible, and reversing it makes it the smallest.

> **Note:** Java has **no** `next_permutation`. We write these 3 steps ourselves, comparing with `compareTo`. C and JavaScript write the same 3 steps. Python has `itertools.permutations`, which lists orders by the positions of its input, so it gives dictionary order only after `sorted()`.

Now the first tempting wrong turn: call `next_permutation` on the names as they were read. **But this gives the wrong answer!** `next_permutation` only walks forward. Starting from `RK AM PS` it prints `RK AM PS` and `RK PS AM`, and then it returns `false`. The 4 orders before the input are lost, and the count is 2. Sort first.

The second wrong turn is the loop shape. A student writes:

```
while (next_permutation(a.begin(), a.end())) print(a);
```

The call runs **before** the first print, so the sorted order is skipped. The sample prints 5 orders and the count 5. With 1 name it prints only `0`. The fix is `do { print(a); } while (next_permutation(...));`. The body runs first, once, on the sorted order.

> **Note:** `next_permutation` handles repeated values too: it skips equal orders. Here the names are all different, so the count is exactly `n!`.

## Writing The Solution

Sanity checks first:

- Does the sample start with `AM PS RK`, the sorted order?
- Does 1 name print the name and then `1`?
- Does `A` come before `AB`, and `AB` before `B`?

[[code-tabs]]

C++ calls `sort`, then a `do`-`while` loop with `next_permutation`, and builds the output in 1 string. Java uses `Arrays.sort` on the `String[]` and a hand-written `nextPermutation` with the same 3 steps and `compareTo`. Python sorts and loops over `itertools.permutations`. C compares names with `strcmp`, and JavaScript with `<`, which is the same dictionary order for capital letters.

> **Note:** The output can be about 970000 bytes. Print it once from a string or a `StringBuilder`, not with 40320 separate print calls.

## Testing / Reflection

Let's run the code on the first sample.

[[visual:seating-orders-dry-run]]

**Time complexity:** O(n! · n): there are `n!` orders, and each one is printed in O(n). Each `next_permutation` call is O(n) at worst and O(1) on average.

**Space complexity:** O(n) for the names, plus the output we build.

Interesting observations:

- **The sorted order is the first permutation, and the falling order is the last.** `next_permutation` moves between them in dictionary order.
- **`do`-`while` fits "use, then step".** The first value must be used before the first step.
- **Strings compare letter by letter.** A name that is the start of another comes first.

Common mistakes:

- Forgetting to sort, so the list starts in the middle.
- Using `while` instead of `do`-`while`, so the first order is lost.
- Comparing with something other than plain string order, for example by length first.
- Printing each line with its own call: slow for 40320 lines.

Related problems in this chapter: `next-arrangement` (1 call of next permutation, the 3 steps alone) and `permutation-filter-count` (walk every order with the same loop and count the ones that pass a test).

Interview follow-ups:

- **What if 2 names could be equal?** `next_permutation` already skips equal orders. The count becomes `n!` divided by the factorial of each repeat count.
- **How do you list orders from the last to the first?** Sort in falling order and use `prev_permutation`.

**Revision card:** sort the names, then `do { print; } while (next_permutation(...))`. Java writes next permutation: the last `i` with `a[i] < a[i + 1]`, swap `a[i]` with the last larger name, reverse the tail. `n!` orders, O(n! · n). No sort loses the earlier orders (WA); `while` skips the first order (WA).

**Sort first, print first, then step: that is how next_permutation lists every order.**
