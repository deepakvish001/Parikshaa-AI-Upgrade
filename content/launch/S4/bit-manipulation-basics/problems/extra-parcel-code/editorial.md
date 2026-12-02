## Problem

**The morning list has `n` parcel codes. The evening list has the same codes plus exactly 1 extra code, and both lists are shuffled. Codes can repeat, and go up to 10^18. Print the extra code.**

```
Input:
4
12 7 30 7
7 41 30 12 7

Output:
41
```

The morning list has 12, 7, 30 and 7. The evening list has 7, 41, 30, 12 and 7. Every morning code is still there, the two 7s included, and 41 is new. So the extra code is 41.

## Understand The Problem

Let's not jump to code. A clear picture of the 2 lists saves us from the traps that hide in this one.

The shape is simple: **2 lists in, 1 number out.**

```
morning: n codes  -> evening: the same n codes + 1 extra, in any order -> print the extra
```

Now let's read each word of the statement carefully.

- **"The same codes"** means the same **multiset**: if 7 is in the morning list twice, it is in the evening list at least twice.
- **"Plus exactly 1 extra code"** means the evening list has `n + 1` codes, and taking away the morning codes leaves 1 code.
- **"Shuffled"** means position `k` in one list has nothing to do with position `k` in the other.
- **"Codes can repeat"** is the important one. The extra code **can be a code that is already in the list.** If the morning list is `5 9 5` and the evening list is `9 5 5 5`, the extra parcel has code 5. It is not "a code that is new"; it is "1 more copy of some code".

> **Note:** "Find the extra one" sounds like "find the code that is not in the other list". With repeats, those are different questions. Before choosing a tool, ask: can the answer be a value that also appears in the other list? Here, yes.

### Questions about the input

- How many codes in the morning? **From 1 to 2 · 10^4.** The evening list has 1 more.
- How big is a code? **From 1 to 10^18.** That passes the `int` limit of about 2.1 · 10^9, so codes need `long long` in C++ and `long` in Java.
- Can codes repeat? **Yes,** in both lists.
- Are the lists sorted? **No.** Any order.

### Questions about the output

- Is there always an answer? **Yes,** exactly 1 extra code.
- Can there be 2 right answers? **No.** The extra copy has 1 code value.

Short questions, but 2 of them change the plan: the 64-bit size, and the repeats.

## Coming Up With The Solution

Let's look at 3 examples first.

**Example 1:** morning `12 7 30 7`, evening `7 41 30 12 7` → `41`.

**Why this example?** It is small, it has a repeat (7 twice) that must cancel correctly, and the extra code is new. We will trace it with the dry run.

**Example 2:** morning `5 9 5`, evening `9 5 5 5` → `5`.

**Why this example?** The extra parcel has a code that is already there. "Evening codes that are not in the morning list" is empty here, so any set-based idea breaks.

**Example 3:** morning `1000000000000000000 3000000000`, evening `3000000000 999999999999999999 1000000000000000000` → `999999999999999999`.

**Why this example?** The codes are huge. Every code is above `2^31`, so 32-bit totals wrap, and the sum of codes is far beyond `int`.

Let's start from index 0 on Example 1 and do it the way a clerk would: take each evening code and look for it in the morning list, crossing out what we match.

- Evening `7`: found at morning index 1, cross it out. Left: `12 30 7`.
- Evening `41`: not in what is left. **This is the extra.**
- (For a check, keep going.) Evening `30`: found, cross out. Left: `12 7`.
- Evening `12`: found. Left: `7`.
- Evening `7`: found. Left: nothing.

So 41 is the extra. In Example 2 the same method works too: `9` matches, `5` matches, `5` matches, and the last `5` finds nothing left to match. Crossing out handles repeats, because each copy is matched once.

Observations:

- **We must look at every code.** The extra one can be anywhere in the evening list, so any method reads all `2n + 1` codes: at least O(n).
- **Order does not matter**, so the answer can only depend on **how many times each code appears** in each list.
- **For every code value, the evening count is the morning count, except for 1 value where it is 1 more.** That value is the answer.
- **A code that is in both lists is "paired".** If we had an operation where a pair destroys itself, only the extra would survive.

### Brute force

The crossing-out method, in code: for each evening code, count how many times it appears in the evening list and in the morning list. The code with 1 more in the evening is the answer.

```
for each code c in evening:
    cntB = number of times c appears in evening
    cntA = number of times c appears in morning
    if cntB == cntA + 1: print c and stop
```

It is clearly correct: it checks the exact rule from the observations. How slow is it? For each of the `n + 1` evening codes it scans `2n + 1` codes. With `n = 2 · 10^4` that is about `2 · 10^4 · 4 · 10^4 = 8 · 10^8` comparisons. C++ might squeeze that into a few seconds, Python cannot. It is also a lot of work for a question that has a 1-pass answer.

Our `brute.py` uses the same idea with a dictionary (`Counter`): count every evening code, subtract the morning counts, print the code that is left with 1. That is O(n) time but O(n) memory.

Now let's try the tools from the toolbox one by one.

**Idea 1: sort both lists.** After sorting, the 2 lists match position by position until the extra code pushes the evening list 1 place to the right. The first position `k` where `A[k] != B[k]` gives the answer `B[k]`; if there is no such position, the extra is the last code `B[n]`. That is O(n log n). **But a tempting slip gives the wrong answer!** If you sort only the morning list, as one learner's solution does, the evening list is still shuffled. On Example 2, sorted morning `5 5 9` against evening `9 5 5 5` mismatches at position 0 and prints 9. The lesson: a position-by-position comparison means something only when **both** lists are in the same order.

**Idea 2: a set difference.** "Print the evening code that is not in the morning set." On Example 1 it prints 41. **But on Example 2 it fails:** both sets are `{5, 9}`, the difference is empty, and Python's `pop()` on an empty set crashes. The lesson: a set forgets how many copies there are. When counts matter, use counts, not a set.

**Idea 3: sums.** The evening total minus the morning total is exactly the extra code, because every paired code is added once and subtracted once:

```
extra = (B[0] + ... + B[n]) - (A[0] + ... + A[n - 1])
```

It handles repeats and needs O(1) memory. The trap is the size. 2 · 10^4 codes of 10^18 add up to 2 · 10^22, which is more than a 64-bit `long` holds (about 9.2 · 10^18). What happens then depends on the language:

- In **Java**, `long` arithmetic is defined to wrap modulo `2^64`. Both totals wrap, but their **difference** is still right modulo `2^64`, and since the true answer is between 1 and 10^18, the printed value is correct. This surprises many people.
- In **C++**, overflow of a signed `long long` is **undefined behaviour**. It usually wraps the same way, but the compiler is allowed to assume it never happens. Use `unsigned long long` for the totals if you take this route; unsigned arithmetic is defined to wrap.
- With **32-bit** totals, such as an `int`, the answer is only right modulo `2^32`. Our wrong Java solution keeps the totals in `int` (and Java's `+=` silently narrows each `long` to `int`), so Example 3 prints a small wrong number.

So the sum works if you are careful, but it is easy to get wrong. Is there an operation that pairs things up with no carries at all?

### Optimal

Yes: **XOR**. Its 3 facts are all we need:

- `x ^ x = 0`: a code XORed with itself disappears.
- `x ^ 0 = x`: XOR with 0 changes nothing.
- XOR is **commutative and associative**: the order of the values does not matter, so shuffling does not matter.

XOR all `2n + 1` codes from both lists together. Group equal codes. A code that appears `c` times in the morning and `c` times in the evening appears `2c` times in all: an even number, so the copies cancel in pairs to 0. The extra code's value appears `2c + 1` times: an odd number, so 1 copy survives. Everything else is 0, and `0 ^ extra = extra`.

There is a second way to see it, bit by bit. **XOR is addition modulo 2 in every bit position, with no carry.** For bit `b`, count how many of the `2n + 1` codes have bit `b` set. Every paired code adds an even amount to that count; only the extra code can make it odd. So bit `b` of the XOR is exactly bit `b` of the extra code. Because there is no carry, no bit ever leaks into a higher place, and **nothing can overflow**: the XOR of numbers below `2^60` is again below `2^60` (10^18 < 2^60).

Let's check the bit view on Example 2, where the answer repeats an existing code. The 7 codes are five 5s and two 9s. `5 = 0101` and `9 = 1001`. Count the 1s in each bit:

- **Bit 0:** both 5 and 9 have it, so all 7 codes do. 7 is odd, so bit 0 of the answer is 1.
- **Bit 1:** no code has it. 0 is even, so bit 1 is 0.
- **Bit 2:** only the 5s have it, 5 of them. Odd, so bit 2 is 1.
- **Bit 3:** only the 9s have it, 2 of them. Even, so bit 3 is 0.

The answer is `0101 = 5`. The 2 copies of 9 left no trace, and the odd copy of 5 gave its bits. No idea about "new codes" was needed.

> **Note:** If you ever check bit `b` of a code with a mask, the mask must be 64-bit: `1LL << b` in C++ and `1L << b` in Java. Codes use bits up to 59, and a plain `1 << b` is a 32-bit `int`: undefined behaviour in C++ for `b ≥ 31`, and `1 << (b % 32)` in Java. The XOR solution never needs a mask, which is one more reason to like it.

Let's run Example 1 in binary. `12 = 1100`, `7 = 111`, `30 = 11110`, `41 = 101001`. Start with `acc = 0` and go through the morning list, then the evening list:

```
morning:  0 ^ 12 = 12    12 ^ 7 = 11    11 ^ 30 = 21    21 ^ 7 = 18
evening: 18 ^ 7  = 21    21 ^ 41 = 60   60 ^ 30 = 34    34 ^ 12 = 46    46 ^ 7 = 41
```

The middle values look random, and that is fine: XOR only promises the **final** value. After all 9 codes, `acc = 41`. On Example 2: `5 ^ 9 ^ 5 = 9`, then `9 ^ 9 ^ 5 ^ 5 ^ 5 = 5`. The 4 copies of 5 cancel in 2 pairs, the 5th survives. On Example 3 the 2 paired codes cancel and `999999999999999999` is left, with no overflow anywhere.

**Why is it correct?** Let `T` be the XOR of all `2n + 1` codes. Because XOR is commutative and associative, we may reorder them so that equal codes stand together. For a code value `v` that appears an even number of times, its copies XOR to 0. The evening list has 1 more copy of exactly 1 value, the extra code `e`, so `e` is the only value with an odd total count, and its copies XOR to `e`. So `T = 0 ^ 0 ^ ... ^ e = e`.

**C++: 1 accumulator in `long long`.**

```cpp
int n;
cin >> n;
long long acc = 0;
for (int k = 0; k < n; k++) {
    long long v;
    cin >> v;
    acc ^= v;
}
for (int k = 0; k <= n; k++) {
    long long v;
    cin >> v;
    acc ^= v;
}
cout << acc << "\n";
```

**Java: the same with `long`.**

```java
int n = in.nextInt();
long acc = 0;
for (int k = 0; k < n; k++) acc ^= in.nextLong();
for (int k = 0; k <= n; k++) acc ^= in.nextLong();
System.out.println(acc);
```

We never store the lists. We read a code, XOR it in, and forget it. That is O(1) memory, which the sort, the set and the dictionary cannot match.

## Writing The Solution

If the XOR facts are clear, the program is a few lines. Sanity checks first:

- Is the accumulator 64-bit (`long long` / `long`) and started at 0?
- Does the evening loop read `n + 1` codes, not `n`?
- Are the codes read with `nextLong` / `long long`, not `int`?
- Does the method still work when the extra code repeats an existing one? (XOR: yes. Set: no.)

[[code-tabs]]

All 5 programs XOR the `2n + 1` codes into 1 accumulator and print it. C++, Java and C use 64-bit integers. JavaScript numbers are exact only up to `2^53`, about 9 · 10^15, and codes go up to 10^18, so the JavaScript program reads every code as a `BigInt` and XORs with `^` on `BigInt` values. Python integers have no size limit.

## Testing / Reflection

Let's run the code on Example 1 and watch the accumulator.

[[visual:extra-parcel-dry-run]]

The morning codes take `acc` to 18; the evening codes take it through 21, 60, 34 and 46 to 41. Each code that was in both lists has been XORed in twice and has vanished.

**Time complexity:** O(n): 1 XOR per code, `2n + 1` in all, about 4 · 10^4 steps at the limit. **Space complexity:** O(1): 1 accumulator, no lists.

Compare the methods we met:

| Method | Time | Memory | Repeats? | Overflow risk |
|---|---|---|---|---|
| count each code | O(n^2) | O(n) | yes | none |
| sort both | O(n log n) | O(n) | yes | none |
| set difference | O(n) | O(n) | **no** | none |
| sum difference | O(n) | O(1) | yes | **yes** |
| XOR | O(n) | O(1) | yes | none |

Interesting observations:

- **XOR is a sum without carries.** Each bit is added modulo 2, so pairs cancel and nothing overflows.
- **Order never matters for XOR,** so "shuffled" costs nothing.
- **Sets forget counts.** Any time the answer can be a value that is also in the other list, a set is the wrong tool.
- **A wrapping sum can still be right.** In Java, `long` wraps modulo `2^64`, and the difference of 2 wrapped totals is correct when the answer fits. In C++ use `unsigned long long` to get the same defined wrap.

How we tested it:

- The brute force with a `Counter` checked every small test.
- Tests where the extra code repeats an existing code, or where every code is the same value, break the set difference.
- Tests where every code is at least `2^31` break 32-bit totals.
- Tests with the extra code first, last, or anywhere in a shuffled list break the "sort only one list" walk.
- Tests with `n = 2 · 10^4` codes near 10^18 make the input about 800 KB and check the speed of the reading.

Common mistakes:

- Using a set, and losing the extra copy of a repeated code.
- Sorting only 1 list, or comparing 2 shuffled lists position by position.
- Keeping totals in `int`, or reading codes with `nextInt`.
- Reading only `n` evening codes, so the last one is never seen.
- In JavaScript, using plain numbers for codes above `2^53`.

Interview follow-ups:

- **What if the extra parcel can be anywhere and 1 morning parcel is also missing?** XOR then gives `extra ^ missing`. Split the codes by any bit that is 1 in that value and XOR each group: that finds both. It is the next chapter's trick.
- **What if every code appears exactly 3 times except 1?** XOR fails, because 3 copies leave 1 copy. Count each bit modulo 3 instead: that is `thrice-seen-but-one` in this chapter.
- **What if the lists are too big to keep in memory?** XOR already reads each code once and forgets it, so it works on a stream.
- **Can the sum idea be rescued in C++?** Yes, with `unsigned long long`: the wrap is then defined, and the difference is right modulo `2^64`.

**Revision card:** XOR every code of both lists into 1 64-bit accumulator; pairs cancel (`x ^ x = 0`), the extra code is left (`x ^ 0 = x`); order and repeats do not matter; O(n) time, O(1) memory, no overflow.

**When everything comes in pairs except one, XOR lets the pairs destroy each other, with no carry, no overflow and no memory.**
