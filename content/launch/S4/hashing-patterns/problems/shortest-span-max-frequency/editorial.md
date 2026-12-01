## Problem

**Given the flavour codes of `n` orders, `a[1..n]`, the top count is the largest number of times any one code appears. Find the shortest span of orders in a row whose own top count equals the top count of the whole day, and print its length and its start. On a tie, print the earliest start.**

```
Input:
7
3 5 3 8 5 5 3

Output:
5 2
```

Code 3 appears 3 times and code 5 appears 3 times, so the top count of the day is 3. A span with top count 3 must hold all 3 copies of code 3 or all 3 copies of code 5. The copies of code 3 sit at orders 1, 3 and 7, so they need the span from order 1 to order 7, which is 7 orders long. The copies of code 5 sit at orders 2, 5 and 6, so they need orders 2 to 6, which is 5 orders long. The shorter one is 5 orders starting at order 2, so we print `5 2`.

## Understand The Problem

Let's not jump to code. Two words in the statement carry the whole problem, so let's pin them down first: **top count** and **span**.

The **top count** of a list is a single number: the highest frequency of any value in it. For `3 5 3 8 5 5 3` the frequencies are 3 → 3, 5 → 3, 8 → 1, so the top count is 3. It is not the code itself, and it is not how many codes reach it. It is only the count.

A **span** is a block of orders in a row: it starts at some order `s` and has some length `L`, so it covers `a[s], a[s + 1], ..., a[s + L - 1]`. We cannot skip orders inside a span.

Now the key fact, which is easy to miss: **a span can never have a higher top count than the whole day.** A span is a part of the day, so every code appears in it at most as often as in the whole day. So "the span's top count equals the day's" means "some code appears in the span as many times as it appears in the whole day", which means **the span contains every copy of some code whose count is the top count**.

That changes the question completely. We are not searching over all spans any more. We only need to look at the codes that reach the top count, and for each of them ask: what is the shortest span that holds all of its copies?

The details that decide the output:

- **Several codes can reach the top count.** In the example both 3 and 5 do. We must look at all of them, not just the first one we meet.
- **The length counts orders, both ends included.** From order 2 to order 6 there are `6 - 2 + 1 = 5` orders, not 4.
- **Ties go to the earliest start.** If 2 top codes give spans of the same length, the one that starts first wins.
- **Orders are numbered from 1.** The start we print is 1-based, even if the array inside the code is 0-based.

The shape of the solution, before we know it:

```
read a -> count every code, remember where it first and last appears -> top = largest count
       -> for each code with the top count: span = first..last -> keep the shortest (earliest on ties) -> print
```

> **Note:** When a problem compares a part with the whole ("the span's top count equals the day's"), ask first which direction is impossible. Here the part can never beat the whole, so "equal" really means "the part contains everything of something". That one sentence turns a search over all spans into a search over a few codes.

### Questions about the input

- How many orders? **From 1 to 2 · 10^5.** A single order is allowed.
- How big is a code? **From 1 to 10^9.** That is far too large for an array indexed by the code: an array of 10^9 counters would need 4 GB. We need a hash map, or sorting.
- Can codes repeat? **Yes, that is the whole point.** A code can appear anywhere, any number of times.
- Can every code be different? **Yes.** Then the top count is 1.

### Questions about the output

- Is there always an answer? **Yes.** The whole day is a span, and its top count is the day's top count, trivially. So the shortest span exists and has length at most `n`.
- What if every code appears once? **The top count is 1, and a single order already has top count 1.** The earliest such span is order 1, so the answer is `1 1`.
- Can several outputs be right? **No.** The tie rule fixes the start.

Short questions, but each one shapes the code: the hash map instead of an array, the `+ 1` in the length, the scan over every top code and the strict comparison for ties.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `3 5 3 8 5 5 3` → `5 2`.

**Why this example?** 2 different codes reach the top count, and the one that appears first (code 3) has the longer span. A solution that stops at the first top code prints `7 1`. It also shows that the shortest span is not just "the densest block": code 5 sits at orders 2, 5 and 6, with orders 3 and 4 in between, and those must be included.

**Example 2:** `4 9 9 4 2 2` → `2 2`.

**Why this example?** Every code appears twice, so all 3 codes are top codes. Code 4 needs orders 1 to 4. Code 9 needs orders 2 to 3 and code 2 needs orders 5 to 6. 2 spans tie at length 2, and the earlier one, starting at order 2, must win. A solution with `<=` instead of `<` prints `2 5`.

**Example 3:** `7 1 2 3 4` → `1 1`.

**Why this example?** Every code is different, so the top count is 1. Every single order is a span of length 1 with top count 1. This is the smallest possible answer, and the tie rule picks order 1.

Let's start from index 0 on Example 1 and keep a small table as we read the orders. For each code we write its count, its first position and its last position (1-based here, to match the orders):

- Order 1, code 3: count 1, first 1, last 1.
- Order 2, code 5: count 1, first 2, last 2.
- Order 3, code 3: count 2, first 1, last 3.
- Order 4, code 8: count 1, first 4, last 4.
- Order 5, code 5: count 2, first 2, last 5.
- Order 6, code 5: count 3, first 2, last 6.
- Order 7, code 3: count 3, first 1, last 7.

After the pass the top count is 3. The codes with count 3 are 3 and 5. Code 3 needs orders 1 to 7, length 7. Code 5 needs orders 2 to 6, length 5. The answer is `5 2`.

Observations:

- **The span must contain every copy of 1 top code.** That follows from "a part can never beat the whole".
- **For a top code `x`, the shortest such span is exactly `first[x]` to `last[x]`.** It cannot be shorter, because it must reach both the first and the last copy. And that span really works, because it contains all `top` copies of `x`.
- **Other codes inside the span do not matter.** They cannot push the span's top count above the day's.
- **So we only need 3 numbers per code:** its count, its first position and its last position. All 3 come from 1 pass.

### Brute force

The direct way follows the statement word by word: try every span and check its top count.

```
top = top count of the whole day
best = none
for l = 1 to n:
    clear the counts, high = 0
    for r = l to n:
        add a[r] to the counts, high = max(high, count of a[r])
        if high == top:
            if best is none or r - l + 1 < best length: best = (r - l + 1, l)
            stop growing this l      // a longer span from l cannot be shorter
print best
```

This is clearly correct. For a fixed start `l`, the top count of `a[l..r]` only grows as `r` grows, so the first `r` that reaches `top` gives the shortest span from `l`. We try every `l` in order and replace the best only on a strictly shorter length, so ties keep the earliest start.

How slow is it? For each `l` the inner loop can run all the way to `n`. Think of `3 1 2 4 5 ... 3` where the only repeated code sits at both ends: from every start after order 1 the inner loop never reaches the top count and runs to the end. That is about `n · n / 2` steps. For `n = 2 · 10^5` that is **2 · 10^10 steps**, each with a hash map update. Even C++ needs far more than 1 second for that. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** "For each start, grow until the condition holds, then stop" is a good brute force when the condition only gets easier as the span grows. It is correct, but its worst case is still about `n^2 / 2`, and the tests are built to reach that case.

### Optimal

The observations already give the whole algorithm. We need, for every code, its count, its first position and its last position. 3 hash maps, filled in 1 pass:

```
for i = 0 to n - 1:
    x = a[i]
    if x is not in first: first[x] = i
    last[x] = i
    cnt[x] = cnt[x] + 1
top = largest value in cnt
for every code x, in order of first[x]:
    if cnt[x] == top:
        length = last[x] - first[x] + 1
        if length < best_len: best_len = length, best_start = first[x] + 1
print best_len, best_start
```

Why "in order of `first[x]`"? Because the tie rule is about the start, and the start of the span for `x` is `first[x]`. If we visit the codes in order of their first position and replace only on a strictly shorter length, the first code with the shortest length wins, and that is the earliest start. Python dicts and JavaScript Maps keep insertion order, so visiting the keys of `first` does it for free. In C++ and Java we keep a small list `order` and append a code the first time we see it.

Let's walk Example 2 with 0-based positions, `4 9 9 4 2 2`:

- `i = 0`, code 4: `first[4] = 0`, `last[4] = 0`, `cnt[4] = 1`.
- `i = 1`, code 9: `first[9] = 1`, `last[9] = 1`, `cnt[9] = 1`.
- `i = 2`, code 9: `last[9] = 2`, `cnt[9] = 2`.
- `i = 3`, code 4: `last[4] = 3`, `cnt[4] = 2`.
- `i = 4`, code 2: `first[2] = 4`, `last[2] = 4`, `cnt[2] = 1`.
- `i = 5`, code 2: `last[2] = 5`, `cnt[2] = 2`.

The top count is 2, and every code has it. In order of first position:

- Code 4: `3 - 0 + 1 = 4`. Shorter than the starting `n + 1 = 7`, so best is 4 at order 1.
- Code 9: `2 - 1 + 1 = 2`. Shorter, so best is 2 at order 2.
- Code 2: `5 - 4 + 1 = 2`. Not shorter, only equal, so the best stays at order 2.

We print `2 2`. Correct.

**Why is it correct?** Any span whose top count equals `top` contains all `top` copies of some code `x` with `cnt[x] = top`, so it covers positions `first[x]` to `last[x]` and its length is at least `last[x] - first[x] + 1`. On the other side, the span `first[x]..last[x]` itself contains all `top` copies of `x`, and no code can appear more than `top` times in it, so its top count is exactly `top`. So the shortest answer is the smallest `last[x] - first[x] + 1` over the top codes, and the visiting order handles ties.

Now the tempting wrong turns.

The first is to stop at the first top code. You find `top = 3`, scan the codes, see that code 3 has count 3, print its span and stop. On Example 1 that prints `7 1`. **But this gives the wrong answer!** Code 5 also has count 3, and its copies are packed closer together. The lesson: "the code with the highest count" is not unique. When the problem says "the shortest", every candidate must be compared.

The second wrong turn is the length. From position 1 to position 5 the difference is 4, and it feels like the length. But the span holds positions 1, 2, 3, 4 and 5: that is 5 orders. Writing `last - first` makes every answer 1 too small. A quick check with 1 order: `first = last`, so `last - first = 0`, but a span of 1 order has length 1.

The third wrong turn is a plain count array. In many earlier problems the values were small, like marks from 0 to 100, and `int cnt[101]` was perfect. Here a code can be 10^9. `cnt[a[i]]` with `a[i] = 10^9` on an array of size 100001 writes far outside the array. In C++ that is undefined behaviour: it can crash, or quietly corrupt other data. A count array beats a map only when the values are small and known. Here they are not, so we use a hash map.

The fourth wrong turn is `<=` in the comparison. It still finds the shortest length, but on a tie the later code replaces the earlier one, and Example 2 prints `2 5`. When a problem has a tie rule, the operator is part of the answer.

**C++: 3 hash maps and a list of codes in first-seen order.**

```cpp
unordered_map<long long, int> cnt, first, last;
cnt.reserve(2 * n); first.reserve(2 * n); last.reserve(2 * n);
vector<long long> order;
for (int i = 0; i < n; i++) {
    long long x = a[i];
    if (!first.count(x)) { first[x] = i; order.push_back(x); }
    last[x] = i;
    cnt[x]++;
}
int top = 0;
for (auto &kv : cnt) top = std::max(top, kv.second);
int bestLen = n + 1, bestStart = 0;
for (long long x : order) {
    if (cnt[x] == top) {
        int length = last[x] - first[x] + 1;
        if (length < bestLen) { bestLen = length; bestStart = first[x] + 1; }
    }
}
cout << bestLen << " " << bestStart << "\n";
```

The `reserve` calls make room for all the keys up front, so the maps do not rehash again and again while we insert 2 · 10^5 codes.

**Java: the same with `HashMap` and `merge`.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>(), first = new HashMap<>(), last = new HashMap<>();
ArrayList<Integer> order = new ArrayList<>();
for (int i = 0; i < n; i++) {
    int x = a[i];
    if (!first.containsKey(x)) { first.put(x, i); order.add(x); }
    last.put(x, i);
    cnt.merge(x, 1, Integer::sum);
}
int top = 0;
for (int c : cnt.values()) top = Math.max(top, c);
int bestLen = n + 1, bestStart = 0;
for (int x : order) {
    if (cnt.get(x) == top) {
        int length = last.get(x) - first.get(x) + 1;
        if (length < bestLen) { bestLen = length; bestStart = first.get(x) + 1; }
    }
}
System.out.println(bestLen + " " + bestStart);
```

`cnt.merge(x, 1, Integer::sum)` is the short way to write "add 1 to the count of `x`, starting from 0". One Java trap: `cnt.get(x) == top` compares an `Integer` with an `int`, so Java unboxes and compares the numbers, which is what we want. Comparing 2 `Integer` objects with `==` would compare references and break for counts above 127.

## Writing The Solution

If the observations are clear, this part is short. Sanity checks first:

- Do the maps use a key type that holds codes up to 10^9? (`int` holds up to about 2.1 · 10^9, so `int` keys are fine; `long long` is fine too.)
- Is `first[x]` set only the first time `x` appears, and `last[x]` on every appearance?
- Is the length `last - first + 1`?
- Are all top codes compared, not just the first one?
- Are the codes visited in order of their first position, with a strict `<`?
- Is the printed start 1-based?

[[code-tabs]]

The Python, C++, Java and JavaScript programs do 1 pass with hash maps, then 1 short loop over the codes. The C program has no hash map, so it sorts pairs of (code, position): equal codes then sit side by side in order of position, and each run gives the count, the first position and the last position directly. Sorting costs O(n log n), still far below the brute force. Java reads the input with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 maps fill up.

[[visual:rush-span-dry-run]]

The pass ends with counts 3 → 3, 5 → 3 and 8 → 1. Code 3 is checked first and gives a span of 7. Code 5 gives 5, which is shorter, so the answer becomes 5 starting at order 2.

**Time complexity:** O(n) on average. The pass does `n` hash map updates, each O(1) on average, and the second loop visits each distinct code once. For `n = 2 · 10^5` that is a few hundred thousand map operations, against about 2 · 10^10 steps for the brute force. The C version that sorts is O(n log n).

**Space complexity:** O(d), where `d` is the number of distinct codes, at most `n`: 3 numbers per code.

Interesting observations:

- **A part can never beat the whole.** That one fact turns "find a span with the same top count" into "cover every copy of 1 top code".
- **First and last positions are as useful as counts.** A frequency map tells you how often; a first/last map tells you where. Many span problems need both.
- **"The most frequent value" is often not unique.** Always ask what happens when several values share the top count.
- **Insertion order is a free tie breaker.** Visiting codes in order of first appearance and using `<` gives the earliest start with no extra comparison.

How we tested it:

- The brute force, growing a span from every start, checked every small test.
- Tests where the first top code has the longest span catch the "stop at the first top code" mistake.
- Tests where many codes tie on both count and span length, like a repeating block `1 2 3 1 2 3 ...`, catch `<=`.
- Tests with codes near 10^9 crash a plain count array.
- Tests with 1 order, with every code equal, and with every code different cover the smallest and largest answers.
- Tests with `n = 2 · 10^5` check the speed.

Common mistakes:

- Printing the span of the first top code only.
- Writing `last - first` instead of `last - first + 1`.
- Using `<=` and printing the latest start on a tie.
- Indexing an array by a code that can be 10^9.
- Printing a 0-based start.
- In Java, comparing 2 `Integer` objects with `==`.

Related problems in this chapter: `matching-jersey-pairs` (a frequency map turned into a count of equal pairs), `common-step-size` (the most frequent value with its own tie rule) and `equal-row-column-pairs` (a frequency map over whole rows instead of numbers).

Interview follow-ups:

- **What if you must print the span itself?** Print `a[s..s + L - 1]`; you already know `s` and `L`.
- **What if the orders arrive as a stream and you must answer after each order?** Keep the 3 maps and also the current top count and current best. When a code's count passes the top count, the top count rises and the best becomes that code's span. When it equals the top count, compare its span with the best. Each order is O(1).
- **What if you want the shortest span in which some code appears at least `k` times, for a given `k`?** For each code, look at every window of `k` consecutive copies in its list of positions: the span is `pos[j + k - 1] - pos[j] + 1`. That is O(n) in total over all codes.
- **What if the codes are small, say 1 to 100?** Then 3 plain arrays of size 101 replace the maps and the code gets simpler and faster. That is exactly when a count array beats a map.

**Revision card:** 1 pass fills `cnt[x]`, `first[x]`, `last[x]`; `top` = largest count; for each top code the span is `last[x] - first[x] + 1`; keep the shortest, codes in first-seen order, replace only on `<`; print the length and `first + 1`.

**When a part must match the whole, ask which direction is impossible: here the span can never beat the day, so it must swallow every copy of 1 top code, and first and last positions give that span at once.**
