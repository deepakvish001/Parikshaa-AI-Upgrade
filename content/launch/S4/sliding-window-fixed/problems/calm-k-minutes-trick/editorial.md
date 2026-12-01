## Problem

**Given the customers of `n` minutes, `c[1..n]`, a sleepy flag for each minute, `t[1..n]`, and a length `k`, choose at most 1 window of `k` minutes in a row that becomes alert. Print the largest number of happy customers. A customer is happy when their minute is alert, either by nature (`t[i] = 0`) or thanks to the chai.**

```
Input:
8 3
4 2 1 6 4 3 5 5
0 1 1 0 1 1 0 1

Output:
23
```

Minutes 1, 4 and 7 are alert anyway, and they give `4 + 6 + 5 = 15` happy customers. The chai can cover 3 minutes in a row. The best place is minutes 6 to 8: minute 6 rescues 3 customers, minute 7 was already alert, minute 8 rescues 5. That adds 8, so the answer is `15 + 8 = 23`.

## Understand The Problem

Let's not jump to code. Let's first see what the chai really changes, because that is the whole trick of this problem.

Every customer belongs to exactly 1 of 2 kinds:

- **Customers of alert minutes** (`t[i] = 0`). They are happy, chai or no chai. Nothing Bholu does can change them.
- **Customers of sleepy minutes** (`t[i] = 1`). They are unhappy, **unless** their minute falls inside the chai window. Then they become happy.

So the answer is a sum of 2 parts:

```
answer = base + rescued
base    = sum of c[i] over the alert minutes        (fixed, does not depend on the window)
rescued = sum of c[i] over the sleepy minutes inside the window
```

The first part is one number for the whole day. Only the second part depends on where Bholu drinks the chai. So the question becomes: **which window of `k` minutes rescues the most customers?**

Let's make that concrete with a helper list. For every minute let

```
g[i] = c[i] if t[i] = 1, else 0        (the same as c[i] * t[i])
```

`g[i]` is "what minute `i` adds if the chai covers it". An alert minute adds 0, because its customers are already counted in `base`. A sleepy minute adds all of its customers. Now `rescued` for the window starting at `s` is simply `g[s] + g[s + 1] + ... + g[s + k - 1]`, a plain sum of `k` consecutive values. And we want the largest such sum. That is a **fixed-size sliding window**.

How many windows are there? A window of `k` minutes that starts at `s` ends at `s + k - 1`, and that must be at most `n`. So `s` runs from 1 to `n - k + 1`, which gives **`n - k + 1` windows**. With `n = 8` and `k = 3` that is 6.

The shape of the solution, before we know it:

```
read c, t -> base = alert customers -> slide a window of k over g = c * t -> keep the largest -> print base + largest
```

> **Note:** When a choice affects only part of the total, split the total into a fixed part and a changing part first. Then optimise only the changing part. Here the alert customers are the fixed part, and mixing them into the window is the most common mistake.

### Questions about the input

- How many minutes? **From 1 to 2 · 10^5.**
- How long does the chai last? **From 1 to `n` minutes.** `k = n` is allowed: then the only window is the whole day and every customer is happy.
- How many customers in a minute? **From 0 to 10^9.** A minute can be empty.
- What are the flags? **Only 0 or 1.** 1 means sleepy.
- How big can the answer be? **Up to `n · 10^9 = 2 · 10^14`.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 minutes of 10^9 make 3 · 10^9, more than an `int` holds.

### Questions about the output

- Must Bholu drink the chai? **No, at most once.** But drinking it never hurts, since every `g[i] ≥ 0`. So we may assume he always drinks it.
- Can the answer be 0? **Yes,** when every `c[i]` is 0.
- What if no minute is sleepy? **Then every window rescues 0,** and the answer is the total of all customers.

Each question changes a line of the code: the 64-bit type, the starting value of the best window, and what we add inside the window.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 8, k = 3`, customers `4 2 1 6 4 3 5 5`, flags `0 1 1 0 1 1 0 1` → `23`.

**Why this example?** It mixes alert and sleepy minutes. The best window (minutes 6 to 8) contains an alert minute, minute 7, with 5 customers. A program that slides over all customers would count those 5 twice. And the first sleepy minute, minute 2, is not where the best window starts.

**Example 2:** `n = 5, k = 2`, customers `3 0 4 4 1`, flags `1 1 1 1 1` → `8`.

**Why this example?** Bholu is sleepy all day, so `base = 0` and the answer is only the best window. The windows rescue 3, 4, 8 and 5. Starting at the first sleepy minute gives only 3.

**Example 3:** `n = 4, k = 2`, customers `2 3 1 5`, flags `0 0 0 0` → `11`.

**Why this example?** Bholu is alert all day. The chai rescues nobody, so the answer is just the total, 11. A program that adds a window of all customers prints `11 + 6 = 17`, which is more customers than came to the stall.

Let's start from index 0 on Example 1, in 0-based minutes as the code sees them. First the base:

- `i = 0`: alert, base becomes 4.
- `i = 1`, `i = 2`: sleepy, skip.
- `i = 3`: alert, base becomes 10.
- `i = 4`, `i = 5`: sleepy, skip.
- `i = 6`: alert, base becomes 15.
- `i = 7`: sleepy, skip.

So `base = 15`. Now the helper list `g = c * t`:

```
i:    0  1  2  3  4  5  6  7
c:    4  2  1  6  4  3  5  5
t:    0  1  1  0  1  1  0  1
g:    0  2  1  0  4  3  0  5
```

The 6 windows of 3, added by hand:

- minutes 0 to 2: `0 + 2 + 1 = 3`
- minutes 1 to 3: `2 + 1 + 0 = 3`
- minutes 2 to 4: `1 + 0 + 4 = 5`
- minutes 3 to 5: `0 + 4 + 3 = 7`
- minutes 4 to 6: `4 + 3 + 0 = 7`
- minutes 5 to 7: `3 + 0 + 5 = 8`

The largest is 8, so the answer is `15 + 8 = 23`. That is the brute force in words.

Observations:

- **The base never changes.** We count it once, in 1 pass.
- **Only `g` matters for the window.** Alert minutes are 0 in `g`, so they can sit inside the window without harm.
- **Every `g[i] ≥ 0`.** So the best window is at least 0, and drinking the chai is never a loss.
- **2 neighbouring windows share `k - 1` minutes.** Minutes 3 to 5 and 4 to 6 share minutes 4 and 5. Adding them again is wasted work.

### Brute force

The plain way tries every start and adds the window from scratch.

```
base = sum of c[i] where t[i] = 0
best = 0
for s = 0 to n - k:
    gain = 0
    for j = s to s + k - 1:
        if t[j] == 1: gain = gain + c[j]
    best = max(best, gain)
print base + best
```

It is clearly correct: it checks every window and adds exactly the customers that window rescues.

How slow is it? It does `n - k + 1` windows of `k` steps each, so `(n - k + 1) · k` steps. For `k = 1` that is `n`, and for `k = n` it is also `n`. The worst is in the middle, near `k = n / 2`: about `n^2 / 4`. For `n = 2 · 10^5` that is **10^10 steps**. Even fast C++ needs several seconds for that, and the limit is 1 second. Our big tests use `k` near `n / 2`, so this really times out. On small tests it is a fine checker.

> **Note:** A cost like `(n - k + 1) · k` is small at both ends and largest in the middle. When you estimate a window brute force, plug in `k = n / 2`, not `k = 1` or `k = n`.

### Optimal

Look at 2 neighbouring windows: minutes `i - k` to `i - 1`, and minutes `i - k + 1` to `i`. The second one is the first one **minus minute `i - k`** (it leaves on the left) **plus minute `i`** (it comes in on the right). Everything in between is shared. So we never need to add a whole window again:

```
win = win + g[i] - g[i - k]
```

1 addition and 1 subtraction per step, instead of `k` additions. That is the slide: **one in, one out**.

The index arithmetic, once more, because this is where bugs live. In 0-based code the window that ends at `i` covers `i - k + 1` to `i`. The first full window ends at `i = k - 1`, so we build it with a plain loop over `0..k-1`. Then `i` runs from `k` to `n - 1`, and each step slides by 1. That gives `1 + (n - k) = n - k + 1` windows, which matches our count.

Let's walk Example 1 with the slide. The first window is `g[0] + g[1] + g[2] = 0 + 2 + 1 = 3`, so `best = 3`.

- `i = 3`: in `g[3] = 0`, out `g[0] = 0`. `win = 3`. Not more than 3.
- `i = 4`: in `g[4] = 4`, out `g[1] = 2`. `win = 5`. Best becomes 5.
- `i = 5`: in `g[5] = 3`, out `g[2] = 1`. `win = 7`. Best becomes 7.
- `i = 6`: in `g[6] = 0`, out `g[3] = 0`. `win = 7`. Not more.
- `i = 7`: in `g[7] = 5`, out `g[4] = 4`. `win = 8`. Best becomes 8.

The windows 3, 3, 5, 7, 7, 8 are exactly the ones we added by hand, which is a good self-check. We print `15 + 8 = 23`.

**Why is it correct?** After the first window, `win` holds the sum of `g` over minutes 0 to `k - 1`. Each step removes the minute that leaves and adds the minute that comes in, so after the step for `i`, `win` holds exactly the sum over `i - k + 1` to `i`. Every one of the `n - k + 1` windows is seen once, and `best` keeps the largest. Since `rescued` depends only on the window and `base` does not, `base + best` is the best possible day.

We do not even need to build `g` as an array. `c[i] * t[i]` is `g[i]`, because `t[i]` is 0 or 1. So the update is `win += c[i] * t[i] - c[i - k] * t[i - k]`.

Now the tempting wrong turns.

The first is to **slide the window over all customers**, `win += c[i] - c[i - k]`, and print `base + best`. It feels natural: "the chai window makes these minutes happy, so add their customers". On Example 2 it even works, because every minute is sleepy. **But this gives the wrong answer!** On Example 3 it prints 17, and on Example 1 it prints `15 + 13 = 28`. The alert customers inside the window are already in `base`, and the window adds them a second time. The lesson: when you split a total into parts, every item must land in exactly 1 part.

The second wrong turn is greedy: **drink the chai at the first sleepy minute.** "Fix the problem as soon as it appears" sounds wise. On Example 1 the first sleepy minute is minute 2 (1-based), and the window of minutes 2 to 4 rescues only `2 + 1 + 0 = 3`, so it prints 18. The best rush of sleepy customers comes later. The lesson: "earliest" is not "largest". When the problem asks for the best window, compare all of them.

The third wrong turn is **an `int` total.** With 3 minutes of 10^9 customers, the true answer is 3 · 10^9, but an `int` stops at about 2.1 · 10^9 and wraps to a negative number. In Java that is a silent wrong answer.

> **Note:** For a fixed window of length `k` in 0-based code: the window ending at `i` is `[i - k + 1, i]`, the first full window ends at `k - 1`, the element that leaves when `i` comes in is `i - k`, and there are `n - k + 1` windows. Check all four with `k = n`: 1 window, nothing ever leaves.

**C++: base once, then slide over the rescued counts, in `long long`.**

```cpp
long long base = 0;
for (int i = 0; i < n; i++)
    if (t[i] == 0) base += c[i];
long long win = 0;
for (int i = 0; i < k; i++) win += c[i] * t[i];
long long best = win;
for (int i = k; i < n; i++) {
    win += c[i] * t[i] - c[i - k] * t[i - k];
    if (win > best) best = win;
}
cout << base + best << "\n";
```

Keep `c` in a `vector<long long>`, so that `c[i] * t[i]` is a 64-bit product. With `k = n` the second loop never runs, and `best` is the first and only window: every sleepy customer is rescued.

**Java: the same with `long`.**

```java
long base = 0;
for (int i = 0; i < n; i++)
    if (t[i] == 0) base += c[i];
long win = 0;
for (int i = 0; i < k; i++) win += c[i] * t[i];
long best = win;
for (int i = k; i < n; i++) {
    win += c[i] * t[i] - c[i - k] * t[i - k];
    if (win > best) best = win;
}
System.out.println(base + best);
```

Here `c` is a `long[]` and `t` an `int[]`; the product of a `long` and an `int` is a `long`, so nothing overflows.

## Writing The Solution

If the split into base and rescued customers is clear, the code is short. Sanity checks first:

- Is `base` the sum of `c[i]` only where `t[i] = 0`?
- Does the window add `c[i] * t[i]`, never plain `c[i]`?
- Is the first window `0..k-1`, and does the slide start at `i = k`?
- Does the minute that leaves have index `i - k`?
- Does `best` start at the first window, and is every value 64-bit?

[[code-tabs]]

All 5 programs count the base in 1 pass, build the first window, then slide it with 1 addition and 1 subtraction per minute. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals of 2 · 10^14 are safe. Java reads the input with the `In` reader, because 4 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the window slide.

[[visual:chai-window-dry-run]]

The base is 15. The first window rescues 3, and then the slide gives 3, 5, 7, 7 and 8. The best is 8, and the program prints 23.

**Time complexity:** O(n). 1 pass for the base, `k` steps for the first window, and `n - k` slide steps. For `n = 2 · 10^5` that is under 6 · 10^5 steps, against 10^10 for the brute force at `k = n / 2`.

**Space complexity:** O(n) to store `c` and `t`. The window itself needs only 2 numbers, `win` and `best`.

Interesting observations:

- **Split the answer into a fixed part and a window part.** The chai only touches sleepy minutes, so only they go into the window.
- **The window values can be derived.** `c[i] * t[i]` turns two lists into one list of "rescue values", with 0 where nothing can change.
- **All rescue values are at least 0.** So using the chai never hurts, and the best window is at least 0.
- **`k = n` means 1 window.** Every customer of the day is happy, and the answer is the sum of all `c`.

How we tested it:

- The brute force, which recounts the whole day for every window, checked every small test.
- Tests where alert minutes carry many customers catch the window over all customers.
- Tests where the first sleepy minute is early and the big sleepy rush is at the end catch the greedy start.
- Tests with answers above 2^31 catch an `int` total.
- Tests with `n = 2 · 10^5` and `k` about `n / 2` make the brute force do about 10^10 steps.
- Small tests with `k = 1`, `k = n`, no sleepy minute and no customers cover the corners.

Common mistakes:

- Adding `c[i]` instead of `c[i] * t[i]` in the window, which counts alert customers twice.
- Starting the chai at the first sleepy minute instead of comparing all windows.
- Removing `c[i - k + 1]` instead of `c[i - k]` when sliding, which drops a minute that is still inside.
- Keeping the totals in an `int`.
- Re-adding every window, O(n · k).

Related problems in this chapter: `vowel-rich-window` (the same slide, counting letters instead of customers), `k-hour-rain-average` (the plain best window, compared with an average) and `max-points-ends-k-cards` (where the window you slide is the part you do **not** take).

Interview follow-ups:

- **What if Bholu has 2 cups for 2 separate windows?** For each end point, keep the best window that ends before it, and combine it with the best window that starts after it. That is `two-windows-max-total` later in this chapter.
- **What if the chai lasts as long as he likes, but each sleepy minute rescued costs 1 rupee and he has `b` rupees?** Then the window length changes, and you need a variable-size window, which the next chapter teaches.
- **What if you must also print the start minute?** Keep the start of the best window, and replace it only on a strictly larger total, so the earliest start wins ties.
- **What if the input is a stream and you cannot store it?** Keep the last `k` rescue values in a queue of size `k`, so the value that leaves is still known.

**Revision card:** `base` = alert customers; slide a window of `k` over `c[i] * t[i]`; `win += g[i] - g[i - k]`; answer `base + best`; O(n), 64-bit.

**Before you slide anything, ask what the window really changes: put only that inside the window, and count everything else once outside it.**
