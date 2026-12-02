## Problem

**A menu has `n` dishes, numbered from 0. Each order arrives as 1 number `m`: bit `i` of `m` is 1 exactly when dish `i` is in the order. For each order, print the names of its dishes in menu order, then the total price, or `none 0` when the order is empty.**

```
Input:
4
dal 40
roti 10
paneer 90
lassi 35
3
5
0
14

Output:
dal paneer 130
none 0
roti paneer lassi 135
```

The code 5 is `0101` in base 2. Reading from the right, bit 0 is 1, bit 1 is 0, bit 2 is 1 and bit 3 is 0. So the order is dish 0 (`dal`) and dish 2 (`paneer`), and the total is `40 + 90 = 130`. The code 0 has no bit set, so it prints `none 0`. The code 14 is `1110`: bits 1, 2 and 3 are set, so the order is `roti`, `paneer` and `lassi`, for `10 + 90 + 35 = 135`.

## Understand The Problem

This problem is about 1 idea that the whole chapter is built on: **a whole number can stand for a set**. Before we write any code, let's make sure that idea is completely clear, because every later problem in the chapter uses it.

A number like 13 is written in base 2 as `1101`. Each digit of that form is called a **bit**, and we number the bits **from 0, starting at the right**. Bit 0 is the 1s digit, bit 1 is the 2s digit, bit 2 is the 4s digit, bit 3 is the 8s digit. So 13 is `8 + 4 + 1`, and its bits 0, 2 and 3 are 1 while bit 1 is 0.

Now think of the `n` dishes as `n` boxes in a row, box `i` for dish `i`. An order puts a tick in some of the boxes. If we write the ticks as bits, with a tick in box `i` meaning bit `i` is 1, the whole order becomes 1 number. That number is called a **mask** or a **bitmask**: it hides every dish that is not ticked and shows every dish that is. With `n` dishes there are exactly `2^n` different masks, from 0 (nothing ticked) to `2^n - 1` (everything ticked), and each mask is a different order. That is why the waiters can use 1 number for any order at all.

The task is the reverse direction. We are given the number, and we must recover the set: which boxes are ticked, in which order to print them, and what they cost together.

Let's fix the details the output depends on:

- **Dishes are numbered from 0.** The first dish in the input is dish 0 and belongs to bit 0, the lowest bit. This is the single most important line of the statement. If you number the dishes from 1 in your head, every answer shifts.
- **Print in menu order.** Dish 0 first, then dish 1, and so on. That is the order of increasing bit index, which is *right to left* in the written binary form.
- **The empty order is special.** For `m = 0` there is no name to print, so the statement asks for the word `none`, then the total 0.
- **The total is small.** At most 20 dishes of at most 10^5 rupees each is `2 · 10^6`, far below the 32-bit limit of about `2.1 · 10^9`. A plain `int` is enough. We do not need 64-bit here, and it is good to *know why*, instead of using `long long` everywhere by habit.

The shape of the solution:

```
read the menu -> for each code m: for i = 0 .. n-1: is bit i of m set? -> collect names and add prices -> print
```

> **Note:** Bits are numbered from 0 at the right, the lowest bit. "Bit `i`" always means the digit worth `2^i`. When a statement links item `i` to bit `i`, item 0 is the lowest bit, and the first item of the input is item 0.

### Questions about the input

- How many dishes? **From 1 to 20.** So a mask is below `2^20 = 1048576`, which fits easily in an `int`.
- Can 2 dishes have the same name? **No.** The names are all different, and none of them is `none`, so the word `none` in the output is never confused with a dish.
- What can a code be? **Any number from 0 to `2^n - 1`.** A code never has a bit set at position `n` or above, so there is no "dish that does not exist".
- How many codes? **Up to 3000.** That keeps the output under 1 MB even when every order has all 20 dishes.

### Questions about the output

- How many lines? **Exactly `q`,** 1 per code, in the input order.
- What separates the words? **Single spaces,** with the total as the last word of the line.
- Can several outputs be right? **No.** The menu order fixes the order of the names.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's decode a few codes by hand first, slowly, the way a beginner should.

**Example 1:** the menu `dal 40, roti 10, paneer 90, lassi 35` and the codes 5, 0, 14 → `dal paneer 130`, `none 0`, `roti paneer lassi 135`.

**Why this example?** It has an order from the low end (bit 0 is in), the empty order, and an order from the high end (bit 0 is out, bit 3 is in). A program that numbers the dishes from 1 gets the first and the last line wrong, and a program that forgets `none` gets the middle line wrong.

**Example 2:** the menu `chai 15, samosa 20, jalebi 25` and the codes 7, 4, 1 → `chai samosa jalebi 60`, `jalebi 25`, `chai 15`.

**Why this example?** 7 is `111`, the full order. 4 is `100`, only the highest bit, which is the *last* dish, `jalebi`. 1 is `001`, only the lowest bit, the *first* dish, `chai`. This pair, 4 and 1, is the cleanest test of the direction of the bits: the digit you write first on paper belongs to the last dish.

**Example 3:** the menu `idli 30, dosa 50, vada 20, upma 25, poha 15` and the codes 16, 31, 10 → `poha 15`, `idli dosa vada upma poha 140`, `dosa upma 75`.

**Why this example?** 16 is `10000`, a single high bit. 31 is `11111`, all 5 dishes. 10 is `01010`, every other dish starting from bit 1. That last code is not a palindrome in binary, so reading it in the wrong direction gives a different answer.

Let's start from index 0 on the code 14 of Example 1 and decode it by hand, bit by bit. To read bit `i` of a number, divide the number by `2^i` (dropping the remainder) and look at whether the result is odd.

- Bit 0: `14 / 1 = 14`, even, so bit 0 is 0. `dal` is out.
- Bit 1: `14 / 2 = 7`, odd, so bit 1 is 1. `roti` is in, total 10.
- Bit 2: `14 / 4 = 3`, odd, so bit 2 is 1. `paneer` is in, total 100.
- Bit 3: `14 / 8 = 1`, odd, so bit 3 is 1. `lassi` is in, total 135.

The order is `roti paneer lassi 135`. Notice that we walked from bit 0 upwards, and that is exactly menu order. No sorting is needed: if we test the bits in increasing order and print a name as soon as we find its bit, the names come out in the right order by themselves.

Observations:

- **Each dish is decided by 1 bit,** independently of the others. There is no search, only `n` small yes/no questions per code.
- **Walking `i` from 0 to `n - 1` gives menu order for free.**
- **The code 0 is the only code with no dish.** Every other code has at least 1 bit set.
- **The total is at most `2 · 10^6`,** so no overflow is possible with 32-bit integers.

### Brute force

Suppose you did not yet trust bits. You know that every order is some subset of the menu, and that the subset `S` has the code "sum of `2^i` over all dishes `i` in `S`". So a natural first idea is: **try every subset, compute its code, and stop at the one that equals `m`**.

```
for each code m:
    for every subset S of the n dishes:     // 2^n subsets
        c = 0
        for each dish i in S: c = c + 2^i
        if c == m: print the names of S and their total; stop
```

This is correct, because 2 different subsets always have 2 different codes (base 2 digits are unique), so exactly 1 subset matches.

How slow is it? For `n = 20` there are `2^20`, about 10^6, subsets, and computing each code takes up to 20 steps. That is about `2 · 10^7` steps **for 1 order**. With 3000 orders, it is about `6 · 10^10` steps, which would take minutes even in C++. And the search is pure waste: the code already *tells* us the subset. We are searching for something written on the paper in front of us.

The brute force we use to check the tests, `brute.py`, is a gentler version of the same thinking: it writes `m` in base 2 by repeated division by 2, collects the digits lowest first, and ticks dish `i` when digit `i` is 1. That is exactly the hand method above, and it is fast enough for checking.

> **Note:** A brute force that "searches for the answer" is sometimes searching for something the input already gives you. Before you loop over all subsets, ask whether the subset is written in the input in another form. Here it is: the mask *is* the subset.

### Optimal

We need 1 fast question: **is bit `i` of `m` equal to 1?** Programs answer it with the shift and the AND operators, which you met in the bit manipulation chapter.

- `m >> i` shifts `m` right by `i` places. That drops bits 0 to `i - 1` and moves bit `i` to position 0. It is the same as dividing by `2^i` and dropping the remainder, exactly our hand method.
- `x & 1` keeps only bit 0 of `x`. It is 1 when `x` is odd and 0 when `x` is even.

So `(m >> i) & 1` is 1 exactly when bit `i` of `m` is 1. An equivalent test is `m & (1 << i)`: `1 << i` is the number with only bit `i` set (it is `2^i`), and the AND keeps bit `i` of `m` and clears everything else. The result is `2^i` when the bit is set and 0 when it is not. Note that it is **not 1** when the bit is set (unless `i = 0`), so you must compare it with 0, never with 1.

Let's walk Example 1 with this test.

The code 5, in binary `0101`:

- `i = 0`: `5 >> 0 = 5`, `5 & 1 = 1`. Take `dal`, total 40.
- `i = 1`: `5 >> 1 = 2`, `2 & 1 = 0`. Skip `roti`.
- `i = 2`: `5 >> 2 = 1`, `1 & 1 = 1`. Take `paneer`, total 130.
- `i = 3`: `5 >> 3 = 0`, `0 & 1 = 0`. Skip `lassi`.

The line is `dal paneer 130`.

The code 0: every test gives 0, nothing is taken, so we print `none 0`.

The code 14, in binary `1110`: bits 1, 2 and 3 give 1, bit 0 gives 0, so the line is `roti paneer lassi 135`. These are the same 3 lines as the expected output.

**Why is it correct?** For each `i`, `(m >> i) & 1` is bit `i` of `m`, and by the statement that bit is 1 exactly when dish `i` is in the order. The loop asks this for every `i` from 0 to `n - 1`, so every chosen dish is found and no other dish is taken. The names are appended as `i` grows, so they come out in menu order. The total is the sum of the prices of exactly those dishes. When no bit is set, the list is empty and we print the special word.

How fast is it? Each code costs `n` tests, so all codes cost `q · n`, at most `3000 · 20 = 60000` tests. That is nothing.

Now the tempting wrong turns. Each of them is a real mistake that learners make on their first mask problem, and each is caught by the tests.

**Wrong turn 1: numbering the dishes from 1.** We usually count from 1, so it feels natural to store the dishes in `name[1..n]` and test bit `i` for dish `i`. On the code 5 that tests bits 1 to 4, finds only bit 2, and prints `roti 10`. **But this gives the wrong answer!** The statement links the first dish to bit 0. The lesson: when you store items 1-based, the item at position `i` belongs to bit `i - 1`. It is simpler to store them 0-based, so that item `i` and bit `i` share the same index.

**Wrong turn 2: the precedence trap.** In C++ (and C), the line

```cpp
if (m & (1 << i) == 1)
```

does not mean what it looks like. The operator `==` binds **tighter** than `&`, so the compiler reads it as `m & ((1 << i) == 1)`. For `i = 0`, `(1 << 0) == 1` is true, which is 1, so the test is `m & 1`, correct by luck. For every other `i`, `(1 << i) == 1` is false, which is 0, so the test is `m & 0 = 0`, always false. The program only ever finds dish 0. On Example 1 it prints `dal 40`, `none 0`, `none 0`. Java refuses to compile this line (it does not mix `int` and `boolean`), which is 1 reason Java people meet this bug less. The lesson: **always put brackets around a bit expression before comparing it**, and compare a masked value with 0, not with 1: `(m & (1 << i)) != 0`.

**Wrong turn 3: reading the binary string from the left.** In Python, `bin(14)` is the string `'0b1110'`. It is tempting to take `'1110'` and give its first character to dish 0. But the first character of the written form is the **highest** bit. For 14 that gives `dal roti paneer 140` instead of `roti paneer lassi 135`. For a code like 5, `101`, the mistake hides, because `101` reads the same both ways. That is why Examples 2 and 3 have codes like 4, 1 and 10, which are not palindromes. The lesson: the written form of a number goes from the high bit to the low bit; bit 0 is at the *right end*.

**Wrong turn 4: forgetting the empty order.** If you build the line as "the names joined with spaces, then a space, then the total", the code 0 prints ` 0`, with an empty name list and a leading space. The statement asks for `none 0`. The lesson: an empty set is a real case of every mask problem. Mask 0 always exists, and you must decide what it prints.

Let's also see the code in the 2 languages we walk through in this course.

**C++: test each bit from 0 upwards.**

```cpp
for (int j = 0; j < q; j++) {
    int m;
    cin >> m;
    string line;
    int total = 0;
    for (int i = 0; i < n; i++) {
        if ((m >> i) & 1) {      // bit i is 1: dish i is in the order
            line += name[i];
            line += ' ';
            total += price[i];
        }
    }
    if (line.empty()) line = "none ";
    out += line + to_string(total) + "\n";
}
```

Here `name` and `price` are 0-based arrays, so dish `i` and bit `i` share an index. The space after each name also serves as the space before the total, so the line comes out as `dal paneer 130` with no extra space.

**Java: the same loop.**

```java
for (int j = 0; j < q; j++) {
    int m = in.nextInt();
    StringBuilder line = new StringBuilder();
    int total = 0;
    for (int i = 0; i < n; i++) {
        if (((m >> i) & 1) == 1) {   // bit i is 1: dish i is in the order
            line.append(name[i]).append(' ');
            total += price[i];
        }
    }
    if (line.length() == 0) line.append("none ");
    out.append(line).append(total).append('\n');
}
```

In Java, `(m >> i) & 1` is an `int`, not a `boolean`, so it must be compared with 1 (or with 0) to be used in an `if`. Here comparing with 1 is right, because the shift brought the bit to position 0. With `m & (1 << i)` you would compare with 0 instead.

## Writing The Solution

This is the chapter's blank-file problem: the starter has only an empty `main`, and the reading, the loops and the printing are all yours. Here is the plan for the whole program, top to bottom:

1. Read `n`. Read `n` pairs of a name and a price into 2 arrays, index 0 first.
2. Read `q`. For each of the `q` codes, read `m`.
3. For `i` from 0 to `n - 1`, if bit `i` of `m` is 1, add `name[i]` to the line and `price[i]` to the total.
4. If nothing was added, the line is `none`. Print the line and the total.

Sanity checks before you submit:

- Is dish `i` stored at index `i`, with the first dish at index 0?
- Is the bit test bracketed: `(m >> i) & 1` or `(m & (1 << i)) != 0`?
- Does the loop go from `i = 0` up to `n - 1`, so the names come out in menu order?
- Does the code 0 print `none 0`?
- Is there exactly 1 space between words, and no space at the end of a line?
- Is the output collected in a buffer, so 3000 lines are written in 1 go?

[[code-tabs]]

All 5 programs follow the same plan. The Python one reads every word of the input with 1 call to `split()`, which treats names and numbers alike, and picks the names and prices from that list with slices. C and C++ test `(m >> i) & 1` directly in the `if`, because a non-zero `int` counts as true there. Java compares with 1. JavaScript's `>>` works on 32-bit integers, which is fine, because a code is below `2^20`. Nobody needs a 64-bit type, as the largest total is `2 · 10^6`.

## Testing / Reflection

Let's run the code on Example 1 and watch each set bit add 1 dish.

[[visual:order-decode-dry-run]]

For the code 5, bits 0 and 2 fire and the total climbs 40, 130. For the code 0 nothing fires and the line becomes `none 0`. For the code 14, bits 1, 2 and 3 fire and the total climbs 10, 100, 135.

**Time complexity:** O(n + q · n). Reading the menu is O(n), and each code is `n` bit tests. With `n = 20` and `q = 3000` that is 60000 tests, against about `6 · 10^10` steps for the "search every subset" idea.

**Space complexity:** O(n) for the menu, plus the output buffer.

Interesting observations:

- **A mask is a set written as a number.** Bit `i` answers "is item `i` in?". Every problem in this chapter starts from this.
- **`n` items give `2^n` masks,** from 0 to `2^n - 1`. That is why `n ≤ 20` is the usual limit for "every subset" problems: `2^20` is about a million.
- **Testing bits from 0 upwards gives index order with no sorting.**
- **`1 << i` is safe here.** In C++ and Java, `1 << i` is a 32-bit `int`, which is fine up to `i = 30`. For masks over 31 bits you need `1LL << i` in C++ and `1L << i` in Java. With `n ≤ 20` we are far from that edge.
- **Not every bit problem needs 64-bit.** Here the largest total is `2 · 10^6`. Knowing the bound is better than guessing.

How we tested it:

- The brute force, which decodes each code by repeated division, checked every small test.
- Codes with only bit 0 and only the top bit catch numbering from 1.
- Codes like 4, 6, 10 and 14, which read differently from the 2 ends, catch reading the binary string from the left.
- Tests with many single-bit codes catch the precedence trap, which finds only dish 0.
- Tests where half the codes are 0 catch a missing `none`.
- The largest tests have 20 dishes, every price 10^5 and 3000 full orders, for the biggest output and the largest total, `2000000`.

Common mistakes:

- Linking the first dish to bit 1 instead of bit 0.
- Writing `m & (1 << i) == 1` in C++, or comparing `m & (1 << i)` with 1.
- Reading `bin(m)` from the left.
- Printing an empty name list for the code 0.
- Printing a space at the end of the line, or 2 spaces between words.
- Printing the names from the highest index down.

Related problems in this chapter: `submask-listing` (list every mask that is inside a given mask), `tiffin-pack-best-taste` (every mask of the items at once, to find the best pack), and `panel-switch-fewest-presses` (masks of switches and masks of lamps together).

Interview follow-ups:

- **How would you go the other way, from a list of dish names to a code?** Keep a map from name to index, and for each name do `m = m | (1 << index)`. The OR sets the bit; doing it twice does no harm.
- **How do you count the dishes in an order without a loop?** Use the built-in popcount: `__builtin_popcount(m)` in C++, `Integer.bitCount(m)` in Java, `bin(m).count("1")` in Python.
- **What if the menu had 50 dishes?** A mask would need 50 bits, so it must be a 64-bit type, and the shift must be `1LL << i` or `1L << i`. With `1 << i` the shift is done in 32 bits and the program is wrong for `i ≥ 31`.
- **How do you remove a dish from an order?** `m & ~(1 << i)` clears bit `i`. To toggle it, `m ^ (1 << i)`.
- **How do you list all `2^n` possible orders?** Loop `m` from 0 to `(1 << n) - 1` and decode each one with the same inner loop. That costs `2^n · n` steps, which is the starting point of the subset problems later in this chapter.

**Revision card:** item `i` ↔ bit `i`, bits from 0 at the right; test with `(m >> i) & 1` or `(m & (1 << i)) != 0`, always bracketed; loop `i` from 0 up for index order; mask 0 is the empty set; O(n) per mask.

**A mask is a set in disguise: number the items from 0, test each bit with brackets, and always decide what the empty set prints.**
