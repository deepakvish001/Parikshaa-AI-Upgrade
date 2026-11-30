## Problem

**There are `t` garlands. In each one, every 2 flowers `i < j` of the same kind are tied by a thread of length `j - i`. Print the total thread length of every garland.**

```
Input:
3
5
2 7 2 2 7
4
7 7 7 7
3
1 2 3

Output:
9
10
0
```

In garland 1 the flowers of kind 2 stand at positions 1, 3 and 4. Their 3 threads are 2, 3 and 1 long. The 2 flowers of kind 7 stand at 2 and 5, with a thread of 3. The total is 9. In garland 2 all 4 flowers are of kind 7, and the 6 threads are 1, 2, 3, 1, 2 and 1 long: 10. Garland 3 has 3 different kinds and no thread at all.

The idea for 1 garland is short, and it fits in 1 line of code. This problem is in this chapter for the other half of the work: the program around that line. There are up to 10^4 garlands in 1 input. The program must read them fast, start every garland from a clean state without paying too much for it, keep a 64-bit answer, and print everything at once. That frame is the contest template, and here every part of it matters.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **Every garland is a separate task.** The positions start from 1 in each garland, and a thread never joins 2 garlands. The kind 7 in garland 1 has nothing to do with the kind 7 in garland 2.
- **Every pair of the same kind counts once.** 3 flowers of 1 kind give 3 threads, 4 give 6, and `n` give `n · (n - 1) / 2`.
- **A thread's length is the distance of the positions,** `j - i`, not the number of flowers between them.
- **We print 1 number per garland,** in the order of the input.

The shape of the solution, before we know it:

```
read t -> for each garland: read n and the kinds, compute its total, make the state clean again -> print all t totals at once
```

> **Note:** "Many test cases in 1 file" is a format, not a detail. Read the limits on `t` and on the sum of `n` together. They tell you what may cost O(n) per test, and what must not cost more than that.

### Questions about the input

- How many garlands? **From 1 to 10^4.**
- How long is 1 garland? **From 1 to 2 · 10^5 flowers.**
- How many flowers in all? **At most 2 · 10^5, summed over every garland.** This is the key limit. 1 garland can be huge, or 10^4 garlands can be small, but not both. So O(n) work per garland is O(2 · 10^5) in all. But any fixed cost per garland, like clearing an array of 10^6 cells, is paid 10^4 times.
- How big is a kind? **From 1 to 10^6.** So a kind can be an index into an array of size 10^6 + 1. We do not need a hash map.
- How big is an answer? Take 1 garland of `n = 2 · 10^5` flowers of 1 kind. For each distance `d` from 1 to `n - 1` there are `n - d` pairs, so the total is the sum of `d · (n - d)`, which is `(n^3 - n) / 6`. For `n = 2 · 10^5` that is **1333333333300000**, about 1.3 · 10^15. An `int` ends at 2147483647. The answer must be `long long` in C++ and `long` in Java.

### Questions about the output

- How many lines? **Exactly `t`,** 1 per garland, and a 0 for a garland without threads.
- Is the output unique? **Yes.** The total is fixed by the garland.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers 9, 10 and 0.

**Why this example?** Garland 1 mixes 2 kinds, so we see that threads of different kinds are simply added. Garland 2 has 1 kind 4 times, which shows that every pair counts, not only neighbours. And kind 7 appears in both garlands. A program that carries anything from garland 1 into garland 2 will see 2 extra flowers of kind 7 and print a wrong number.

**Example 2:**

```
2
1
1000000
6
1000000 5 1000000 5 5 1000000
```

The answers are 0 and 16.

**Why this example?** It uses the largest kind, 1000000. In garland 2 that kind stands at 1, 3 and 6, with threads of 2, 5 and 3. Kind 5 stands at 2, 4 and 5, with threads of 2, 3 and 1. The total is 16. Garland 1 also had a flower of kind 1000000. A program that clears only the first `n` cells of its arrays after garland 1 clears only cell 1, so the old flower of kind 1000000 is still there in garland 2.

**Example 3:** 1 garland of 2345 flowers, all of kind 1.

The answer is `(2345^3 - 2345) / 6` = 2149201880.

**Why this example?** It is the smallest garland of 1 kind whose answer passes 2147483647. With an `int` answer, Java prints -2145765416. The real tests go up to 1.3 · 10^15.

**Example 4:**

```
2
3
4 4 4
2
4 4
```

The answers are 4 and 1.

**Why this example?** Both garlands use only kind 4. Garland 1 has threads of 1, 2 and 1. Garland 2 has 1 thread of 1. If the program does not clean its state after garland 1, garland 2 prints -2, a negative length.

What do we notice?

- **Threads can be counted from their right end.** Every thread ends at exactly 1 flower `j`, the right one of its pair. If we add, for each `j`, the threads that end at `j`, we count every thread exactly once.
- **The threads that end at `j` depend only on the earlier flowers of the same kind.** Not on their order, not on other kinds.
- **Each garland starts from nothing.** Whatever we remember about kinds must be forgotten between garlands.

But first let's build a slow solution that we fully trust.

### Brute force

For each garland, look at every pair:

```
for each garland:
    total = 0
    for j in 2..n:
        for i in 1..j-1:
            if c[i] == c[j]: total += j - i
    print total
```

Why is it correct? It is the statement, word for word: every pair `i < j` of the same kind adds `j - i`. Each garland has its own `total`, so nothing leaks from 1 garland to the next.

How fast is it? A garland of `n` flowers has `n · (n - 1) / 2` pairs. For 1 garland of 2 · 10^5 flowers that is about 2 · 10^10 pairs. Our C++ version did not finish in 30 seconds on such a test, against a limit of 1 second. We keep it, written in Python, as a checker for the small tests.

### Optimal

Fix 1 flower `j` of kind `x`. Say `k` earlier flowers are of kind `x`, at positions `p1, p2, ..., pk`. The threads that end at `j` add:

```
(j - p1) + (j - p2) + ... + (j - pk) = k * j - (p1 + p2 + ... + pk)
```

So we need only 2 numbers per kind: how many flowers of that kind we have seen in this garland, and the sum of their positions. Call them `cnt[x]` and `pos[x]`. Walk the garland from left to right. At flower `j` of kind `x`:

1. add `cnt[x] · j - pos[x]` to the answer;
2. then `cnt[x]` goes up by 1, and `pos[x]` goes up by `j`.

Step 1 comes before step 2, so a flower is never tied to itself.

Let's run garland 1 of Example 1, the kinds 2 7 2 2 7:

| `j` | kind `x` | `cnt[x]`, `pos[x]` before | adds | answer |
|---|---|---|---|---|
| 1 | 2 | 0, 0 | 0 · 1 - 0 = 0 | 0 |
| 2 | 7 | 0, 0 | 0 | 0 |
| 3 | 2 | 1, 1 | 1 · 3 - 1 = 2 | 2 |
| 4 | 2 | 2, 4 | 2 · 4 - 4 = 4 | 6 |
| 5 | 7 | 1, 2 | 1 · 5 - 2 = 3 | 9 |

The answer is 9. Flower 4 adds 4, which is the threads 4 - 1 = 3 and 4 - 3 = 1 together.

Now garland 2, the kinds 7 7 7 7, **with clean arrays**: flower 2 adds 1 · 2 - 1 = 1, flower 3 adds 2 · 3 - 3 = 3, and flower 4 adds 3 · 4 - 6 = 6. The answer is 10.

And garland 2 of Example 2, the kinds 1000000 5 1000000 5 5 1000000, again with clean arrays. Flowers 1 and 2 are the first of their kinds and add 0. Flower 3 is of kind 1000000: 1 earlier flower at position 1, so it adds 1 · 3 - 1 = 2. Flower 4 is of kind 5: 1 earlier flower at 2, so it adds 1 · 4 - 2 = 2. Flower 5 is of kind 5: 2 earlier flowers at 2 and 4, so it adds 2 · 5 - 6 = 4. Flower 6 is of kind 1000000: 2 earlier flowers at 1 and 3, so it adds 2 · 6 - 4 = 8. The total is 2 + 2 + 4 + 8 = 16, the same as the 6 threads counted 1 by 1.

**Why is it correct?** Every thread `(i, j)` ends at exactly 1 flower, `j`. When we stand at `j`, the arrays hold exactly the flowers `1` to `j - 1` of this garland, because we update them only after using them and we start each garland clean. So `cnt[x]` and `pos[x]` count exactly the earlier flowers of kind `x`, and step 1 adds exactly the threads that end at `j`. Over all `j`, every thread is added once.

**How fast is it?** O(1) per flower, so O(n) per garland and O(2 · 10^5) over the whole input. That is, if the cleaning is cheap too.

### The reset: 3 ways, and only 1 is right

The arrays have 10^6 + 1 cells each, because a kind can be as large as 10^6. Between 2 garlands they must be clean again.

- **Do not clean them.** Then garland 2 of Example 1 starts with `cnt[7] = 2` and `pos[7] = 7`, from garland 1. Flower 1 of garland 2 adds 2 · 1 - 7 = -5. The garland prints 2, and garland 3 prints -2.
- **Clean them all with `memset` or `fill` before each garland.** It is correct. But 2 arrays of 10^6 `long long` values are 1.6 · 10^7 bytes. With 10^4 garlands that is 1.6 · 10^11 bytes to write, while the garlands themselves have only 2 · 10^5 flowers. Our version of this ran about 7 seconds.
- **Clean only what this garland used.** After the garland, walk its flowers again and set `cnt[c[j]]` and `pos[c[j]]` back to 0. A garland of `n` flowers touched at most `n` cells, so this costs O(n), the same as reading the garland. In all it is O(2 · 10^5).

The 3rd way is the answer. It needs the garland's kinds a 2nd time, so we keep them in a small array `c` of size `n + 1`, made per garland.

> **Note:** "Clear only what you touched" works for any array you index by value: counts, last positions, visited marks. The rule is simple: the reset must cost no more than the work of the test case itself.

### The template in each language

This is the frame we use for every multi-test problem from now on, in C++:

```cpp
#include <bits/stdc++.h>
using namespace std;

string out;

void solve() {
    // read 1 test case, compute, append to out with '\n'
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) solve();
    cout << out;
}
```

**C++.** `ios::sync_with_stdio(false)` lets `cin` read in big blocks, and `cin.tie(nullptr)` stops `cin` from flushing `cout` before every read. The answers go into 1 `string` with `'\n'` and are printed once at the end. `endl` would flush after every line. With 10^4 lines that costs little, but with 10^6 lines it is a real slowdown, so the habit is `'\n'`. The big arrays are global and `static`. Inside `solve()` they would live on the stack, and 1.6 · 10^7 bytes is more than a usual stack of 8 MB, so the program would crash. They would also be made again for every garland.

**C++ types.** `cnt` and `pos` are `long long`, and so is the answer. The product `cnt[x] · j` can reach 2 · 10^5 · 2 · 10^5 = 4 · 10^10 on its own. If `cnt` were an `int` array, `cnt[x] * j` would be computed in `int` and overflow before it is added to a `long long` answer. Write `1LL * cnt[x] * j`, or keep `cnt` as `long long`.

**Java.** The template has 3 parts. A small `FastReader` class wraps a `BufferedReader` and a `StringTokenizer`: `next()` takes the next token, and reads a new line only when the current one is used up. A `PrintWriter` around a `BufferedWriter` collects the output, and `pw.flush()` at the very end writes it out. `solve(in, pw)` handles 1 garland. The arrays are `static long[]`, made once. A `new long[1000001]` inside `solve` would make 1.6 · 10^7 bytes per garland, 10^4 times, and the time would go to memory and the garbage collector.

**Java types.** `long` for `cnt`, `pos` and the answer. With `int` arrays, write `(long) cnt[x] * j`, and keep the answer `long`.

**Python.** Read every token at once with `sys.stdin.buffer.read().split()`, and walk them with 1 index `p`. `cnt` and `pos` are lists of size 10^6 + 1, made once at the top. Python integers never overflow, so the 64-bit question does not exist here. A `dict` made new for every garland would also be correct, and it cleans itself. The list with a reset is a little faster and matches the C++ code.

**JavaScript.** Read all of stdin, split it into tokens, and walk them with 1 pointer. `Float64Array` gives arrays of numbers made once. The answer stays below 1.4 · 10^15, and 2^53 is about 9 · 10^15, so a `Number` is exact.

**C.** The C reference reads the whole input with `fread` and parses the numbers by hand, which is the fastest reader there is. It writes every answer with `sprintf` into 1 buffer and prints it with 1 `fwrite`.

> **Note:** Debug output goes to `cerr` or `System.err`, never to `cout` or `System.out`. A line like `cerr << "garland " << g << " ans " << ans << '\n';` inside `solve()` shows which garland goes wrong first, and the judge ignores it. Remove it before you submit a file of 10^4 garlands, because it still costs time.

### Testing the template on your own machine

A multi-test program has 2 kinds of bugs: the formula is wrong, or the frame is wrong. The samples catch neither very well, because they have only 2 or 3 small garlands. 2 cheap habits catch both.

**A stress test against the brute force.** Write a tiny generator that prints a random input with a few garlands of up to 8 flowers, with kinds from 1 to 3, so that kinds repeat inside and across garlands. Then run both programs on it in a loop and stop at the first difference:

```
for i in $(seq 1 500); do
    python3 gen.py $i > in.txt
    ./main < in.txt > a.txt
    python3 brute.py < in.txt > b.txt
    cmp -s a.txt b.txt || { echo "differs on seed $i"; break; }
done
```

A missing reset or a reset of `1..n` shows up within the first few seeds, on an input small enough to check by hand.

**A timing test at the limits.** Make 2 big files: 1 garland of 2 · 10^5 flowers, and 10^4 garlands of 20 flowers. Run `time ./main < big.txt` on both. The 1st file finds an O(n^2) idea, and the 2nd finds a cost per garland, like a full `memset`. The reading itself is not the problem here: 2 · 10^5 numbers are read in a few milliseconds with the template. The template is a habit for the problems where the input is 10 times bigger, and for those it decides the verdict.

### The tempting wrong turns

**Wrong turn 1: forget the reset.** The formula is right, the reading is fast, and the 1st garland is right. It is natural to test only that 1 garland.

**But this gives the wrong answer!** From garland 2 on, the arrays still hold the earlier garlands. In Example 1, garland 2 prints 2 instead of 10, and garland 3 prints -2. In Example 4, garland 2 prints -2. A negative total thread length is a clear sign that old state leaked in.

**Wrong turn 2: reset the whole arrays every time.** `memset(cnt, 0, sizeof cnt)` at the start of `solve()` looks safe and clean. It is correct, and it gets TLE: 10^4 garlands of 20 flowers each clear 1.6 · 10^7 bytes 10^4 times.

**Wrong turn 3: reset `cnt[1..n]`.** This clears `n` cells, so it is fast, and it feels like "clear what we used". But the kinds are not positions. In Example 2, garland 1 has `n = 1`, so only cell 1 is cleared, and the kind 1000000 survives. Garland 2 prints 23 instead of 16.

**Wrong turn 4: an `int` answer.** Every input number fits in an `int`, so `int ans` looks fine. Example 3 already needs 2149201880, and Java prints -2145765416.

**Wrong turn 5: the brute force.** It is correct, and O(n^2) per garland gets TLE on the garland of 2 · 10^5 flowers.

**Wrong turn 6: count pairs and multiply.** Someone may think: "kind 2 has 3 flowers, so 3 pairs, times an average distance". The pairs have different lengths, and there is no single average to use. The formula `k · j - (sum of positions)` is the exact version of this idea.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Is `t` read once, and is `solve()` called exactly `t` times?
- Are the positions counted from 1 in every garland?
- Is step 1 (add `cnt[x] · j - pos[x]`) done before step 2 (update `cnt[x]` and `pos[x]`)?
- After the garland, are exactly the used kinds set back to 0?
- Are `cnt`, `pos` and the answer 64-bit?
- Are the big arrays made once, outside `solve()`, and are all answers printed once?

[[code-tabs]]

The C++ and Java code match line by line: global arrays `cnt` and `pos` of size 10^6 + 1, a `solve()` that reads `n` and the kinds, adds `k · j - s` for each flower and then updates the kind, a 2nd loop that clears the used kinds, and a `main` that reads `t` and calls `solve()` `t` times. C++ collects the answers in a `string`, and Java prints them through a `PrintWriter` flushed once. Python keeps the same 2 lists, JavaScript uses `Float64Array`, and C parses 1 buffer by hand.

## Testing / Reflection

Let's run the Python reference on a small input of 2 garlands, `3 5 3 3` and then `5 5`, and watch the counts of the current kind and the answer.

[[visual:garland-threads-dry-run]]

In garland 1 the first 2 flowers add nothing: each is the first of its kind. Flower 3 is the 2nd flower of kind 3 and adds 1 · 3 - 1 = 2. Flower 4 is the 3rd and adds 2 · 4 - 4 = 4. The answer is 6, and the kinds 3 and 5 are cleared. In garland 2 the 1st flower of kind 5 finds a count of 0, not the 1 left from garland 1, so the 2nd one adds just 1 · 2 - 1 = 1.

**Time complexity:** O(sum of n). Every flower is read once, used once and cleared once. The brute force is O(n^2) per garland, and the full reset adds O(10^6) per garland.

**Space complexity:** O(10^6) for the 2 arrays indexed by kind, plus O(n) for the kinds of the current garland.

Interesting observations:

- **Count each pair at its right end.** That turns a sum over pairs into 1 pass with a count and a sum per kind.
- **The sum-of-n limit decides the reset.** Work per test case must be O(n), and that includes the cleaning.
- **The template is part of the solution.** Fast reading, 1 `solve()` per test, 1 print at the end, big arrays made once: get any of these wrong and a correct formula still fails.
- **A negative answer is a debugging gift.** A length can never be negative, so a negative total points straight at a missing reset or an overflow.

How we tested it:

- The brute force, which checks every pair, checked every small test.
- Garlands that reuse the kinds of earlier garlands, in every random test, catch a missing reset.
- Garlands where a large kind follows a short garland catch a reset of `1..n` only.
- A test of 10^4 garlands with 20 flowers each, and one of 10^4 garlands of 1 flower, make the full reset run out of time.
- A garland of 2 · 10^5 flowers of 1 kind gives the largest answer, 1333333333300000.
- A garland of 2345 flowers of 1 kind gives 2149201880, just past the `int` range.
- A garland of 2 · 10^5 flowers of 9 kinds makes the brute force run out of time.

Common mistakes:

- Not resetting between test cases.
- Resetting the whole array for every test case.
- Resetting by index range instead of by the values used.
- Big arrays declared inside `solve()`: a stack overflow in C++, slow allocation in Java.
- An `int` answer, or `cnt[x] * j` computed in `int`.
- Updating `cnt[x]` before adding, which ties a flower to itself.
- `endl` or a flush after every answer.
- Forgetting `flush()` on the Java `PrintWriter`.

Related problems in this chapter: `names-after-count` (reading a count and then the items that follow it) and `scattered-number-tokens` (numbers spread over lines in any way, read as a token stream).

Interview follow-ups:

- **What if the thread were `j - i - 1`, the flowers strictly between?** Each pair loses 1, so subtract the number of same-kind pairs. At flower `j` add `cnt[x] · j - pos[x] - cnt[x]` instead.
- **What if we want the sum of squared distances?** `(j - p)^2 = j^2 - 2 · j · p + p^2`, so also keep the sum of squared positions per kind. The answer then needs more care with the size: it can pass 2^63, so use `__int128` in C++ or `BigInteger` in Java.
- **What if the kinds could be up to 10^9?** An array is too big. Use a hash map made new for each garland, or sort the kinds of the garland and give them small numbers first.
- **What if we did not want any reset loop?** Keep a 3rd array `seen[x]`, the number of the garland that last touched kind `x`. If `seen[x]` is not the current garland, treat `cnt[x]` and `pos[x]` as 0 and set `seen[x]`. This "version stamp" makes the reset free.

**Revision card:** at flower `j` of kind `x` add `cnt[x] · j - pos[x]`, then `cnt[x] += 1` and `pos[x] += j`; the answer reaches 1.3 · 10^15, so use 64 bits; make the arrays once and, after each garland, clear only the kinds it used; not resetting is WA, `memset` per garland is TLE with 10^4 garlands, clearing `1..n` is WA; template: fast I/O, read `t`, `solve()` per garland, print once; O(sum of n).

**Count each thread at its right end, clean only what a garland touched, and let the template carry the 10^4 garlands: then a 1-line formula becomes a fast, correct program.**
