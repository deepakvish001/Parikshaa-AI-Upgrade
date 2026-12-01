## Problem

**Each shift's report is a string of `n` letters, some `G` (good) and then some `B` (bad), never a `G` after a `B`. For each of `t` shifts, print the 1-based number of the first `B`, or -1 if there is no `B`.**

```
Input:
3
8
GGGGGBBB
4
GGGG
3
BBB

Output:
6
-1
1
```

In `GGGGGBBB` the first `B` is letter 6. `GGGG` has no `B`, so -1. `BBB` is bad from the start, so the answer is 1.

At first sight this is a one-line problem: find the first `B`. Every language has a function for it. The point of the problem is different: it is your first binary search on something that is **not a sorted list of numbers**. The report is a list of yes/no answers that switch once, from "no" to "yes", and that is all binary search needs.

## Understand The Problem

> **Note:** Binary search does not need numbers. It needs a question about position `i` whose answer is "no, no, …, no, yes, yes, …, yes" as `i` goes from left to right. Here the question is "is batch `i` bad?". The machine never repairs itself during a shift, so once the answer is yes, it stays yes. We call such a question **monotone**.

Break the statement into parts:

- **Each shift is separate.** There are `t` reports, and each gets its own answer line.
- **The report has one switch at most.** All `G`, then all `B`. Either block may be empty.
- **We want the first `B`**, the place where the answer switches from no to yes.
- **Numbers start at 1.** Our strings start at index 0, so we print the index plus 1.
- **No `B` means -1.**

The shape of the solution:

```
t reports of G...GB...B -> one position (or -1) per report
```

### Questions about the input

- How long is a report? **Up to 500000 letters**, and all reports together are at most 500000 letters. So reading everything is cheap, and so is a scan. We come back to why we still binary search.
- How many shifts? **Up to 10000.** Many of them are short, so the code must reset its variables for every shift.
- Is the shape promised? **Yes.** The input never has a `G` after a `B`. Our search depends on this promise; on a report like `GBGB` it could give any of the `B` positions, and the question "first `B`" would need a scan.
- Do we need 64-bit? **No.** Positions are at most 500000.

### Questions about the output

- One line per shift, in order.
- The answer is between 1 and `n`, or -1.

## Coming Up With The Solution

Let's run some reports by hand.

**Example 1:** `GGGGGBBB` (indexes 0 to 7).

Pick the middle, index 3. It is `G`. What does that tell us? Every batch before it was made earlier, while the machine was still fine, so batches 0 to 3 are all `G`. The first `B`, if any, is right of index 3. We throw away half of the report with one check.

Next, the middle of indexes 4 to 7 is index 5. It is `B`. The machine was already broken when batch 5 was made, so every batch after it is `B` too. But the machine may have broken **earlier**. So the first `B` is index 5 or something to its left. We keep 5 as our best guess and look at indexes 4 to 4.

Index 4 is `G`. So the first `B` is right of 4. Nothing is left between 5 and 4: the answer is our best guess, index 5, which is batch 6.

**Why this example?** It shows both kinds of check and what each one rules out. A `G` rules out itself and everything to its left. A `B` rules out everything to its right, **but not itself**: it might be the answer.

**Example 2:** `GGGG`. Indexes 1, 2 and 3 are checked; all are `G`. Every check moves right, the range runs out, and we never saw a `B`. The answer is -1.

**Why this example?** The "yes" block is empty. A program that assumes there is always a `B` prints `n + 1` here, or reads past the end of the string.

**Example 3:** `BBB`. Index 1 is `B`: remember it, look left. Index 0 is `B`: remember it, look left. Nothing is left. The answer is index 0, batch 1.

**Why this example?** The "no" block is empty. It also catches a very common mistake: stopping at the first `B` you look at. That would print batch 2, and batch 2 is bad, but it is not the **first** bad batch.

**Example 4, a full hand run from index 0:** sample 3, `GGGGGGGGGB`, 10 batches. Write `lo`, `hi`, `mid`, the letter and `ans` for every round:

- `lo = 0, hi = 9`: `mid = 4`, letter `G`. Everything up to 4 is good: `lo = 5`. `ans = -1`.
- `lo = 5, hi = 9`: `mid = 7`, letter `G`: `lo = 8`. `ans = -1`.
- `lo = 8, hi = 9`: `mid = 8`, letter `G`: `lo = 9`. `ans = -1`.
- `lo = 9, hi = 9`: `mid = 9`, letter `B`. Save it: `ans = 9`, and look left: `hi = 8`.
- `lo = 9 > hi = 8`: stop. Print `9 + 1 = 10`.

**Why this example?** The answer is the very last batch, so the search must still check a range of a single batch, `lo = hi = 9`. A loop written as `while (lo < hi)` would stop one round early and never see the `B`. Four checks found it; the scan needed ten.

Observations:

- A check at a `G` and a check at a `B` give different information. The search must treat them differently.
- The answer is always a position where the letter is `B` and the letter before it is `G` (or there is no letter before it).
- Like in "largest price at most `x`", we are not looking for a value. We are looking for **the boundary** between two blocks.

A wrong turn worth seeing: "binary search finds a `B`, then walk left until the letter before is `G`." It is correct, but on `BBB…B` with 500000 letters the walk is 250000 steps, so the halving is wasted. The fix is to never stop at a `B`: keep halving to the left of it.

### Brute force

Check the batches from the first one and stop at the first `B`:

```
for i in 0 .. n - 1:
    if s[i] == 'B': return i + 1
return -1
```

It is correct, and here it is even fast enough, because the whole input is only 500000 letters. So why learn anything else?

Look at the story again. On a real factory floor, the supervisor does not get a finished string. "Checking batch `i`" means taking a bulb string from that batch to the test bench, plugging it in and looking at every bulb. That costs minutes, not nanoseconds. The scan checks up to `n` batches: in a shift of 500000 batches, 500000 tests. Binary search needs at most 19. **The measure that matters is the number of checks**, and that is O(n) for the scan against O(log n) for the halving.

Put numbers on it. For a shift of 500000 batches where the machine broke near the end, the scan tests about 500000 bulb strings. At even one minute per test, that is close to a year of bench time. The binary search tests 19 strings, which is under twenty minutes. For a shift of 8 batches the difference is small, 8 tests against 4, and that is the honest summary: halving does not matter for tiny inputs, and it matters enormously for big ones, because `log n` grows so slowly. Doubling the shift to 10^6 batches adds just one more check.

The same shape returns in places where a check is truly costly: finding the first commit that broke a build (`git bisect` does exactly this), the first day a sensor went wrong, or, later in this course, the smallest answer that passes a test that takes O(n) to run. There a scan is far too slow, and this exact search is the way.

### Optimal

Use the chapter's template, searching for the first "yes", with a variable `ans` for the best guess so far:

```
lo = 0, hi = n - 1, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if s[mid] == 'B':        // yes: the first B is mid or to its left
        ans = mid
        hi = mid - 1
    else:                    // no: the first B is to the right of mid
        lo = mid + 1
print ans + 1 if ans >= 0 else -1
```

This is the same loop as the lesson's own lower-bound search: on a "yes", save `mid` and go left; on a "no", go right.

Why is it right? The invariant:

- **Every batch left of `lo` is `G`.**
- **Every batch right of `hi` is `B`, and `ans` is the leftmost `B` we have seen** (or -1 if we have seen none).

At the start both hold trivially. A `G` at `mid` means everything up to `mid` is `G` (monotone, looking left), so `lo = mid + 1` keeps the first rule. A `B` at `mid` means everything from `mid` on is `B` (monotone, looking right), so `hi = mid - 1` keeps the second rule, and `mid` is the leftmost `B` seen so far, because every earlier `B` we saw was right of the new `hi`. The range shrinks by at least 1 every round, so the loop ends with `lo = hi + 1`. Then everything left of `lo` is `G` and everything from `lo` on is `B`, so the first `B`, if any, is at `lo`. Does `ans` hold it? The last time `hi` moved, it moved to `mid - 1` after a `B` at `mid`, and that same round set `ans = mid`. Since `hi` ends at `lo - 1`, that `mid` is exactly `lo`. If `hi` never moved, it is still `n - 1`, so `lo = n`: every batch is `G`, and `ans` is still -1.

The number of checks: the range of `n` batches becomes at most `n / 2` after each check. For `n = 500000` that is at most 19 checks, since 2^19 = 524288 is more than 500000.

> **Note:** Every branch must move **past** `mid`: `hi = mid - 1` or `lo = mid + 1`. If you write `hi = mid` inside `while (lo <= hi)`, then when `lo == hi` and that batch is `B`, `mid` equals `lo` again, `hi = mid` changes nothing, and the loop runs forever. `hi = mid` belongs to a different template, `while (lo < hi)`; do not mix the two.

**With the library.** Think of the report as numbers: `G` is 0 and `B` is 1. Then the report is sorted, and the first `B` is the `lower_bound` of 1. But as letters, `'B'` is smaller than `'G'`, so `GGGBB` is **not** sorted in letter order, and `lower_bound(s.begin(), s.end(), 'B')` on the string gives a wrong position. You would need a comparator that ranks `G` before `B`. In Python, `s.find('B')` is a scan. This is a case where writing the loop yourself is simpler than finding the right library call, and it shows you understand why binary search works.

Three wrong solutions we test against:

1. **Stop at the first `B` looked at.** It treats the problem as "find any `B`". On `BBB` it prints 2.
2. **`hi = mid` inside `while (lo <= hi)`.** An endless loop, which the judge reports as time limit exceeded, on every report that has a `B`.
3. **Print `lo + 1` after the loop.** `lo` does end at the first `B`, so this is right whenever there is a `B`. But on `GGGG` it ends at `n` and prints 5 instead of -1.

## Writing The Solution

Sanity checks first:

- Are `lo`, `hi` and `ans` reset for **every** shift?
- On `B`: `ans = mid`, then `hi = mid - 1`. On `G`: `lo = mid + 1`.
- Is the loop `while (lo <= hi)`?
- Is the answer `ans + 1`, and -1 when `ans` is still -1?
- Is the string read as one token? It has no spaces, so `cin >> s` and a tokenizer both work.

The C++ program:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        int lo = 0, hi = n - 1;
        int ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (s[mid] == 'B') {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        out += to_string(ans >= 0 ? ans + 1 : -1);
        out += '\n';
    }
    cout << out;
    return 0;
}
```

The same in Java. `charAt(mid)` reads one letter, and the answers go into a `StringBuilder`:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(br.readLine().trim());
            String s = br.readLine().trim();
            int lo = 0, hi = n - 1;
            int ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (s.charAt(mid) == 'B') {
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            out.append(ans >= 0 ? ans + 1 : -1).append('\n');
        }
        System.out.print(out);
    }
}
```

[[code-tabs]]

The search body never looks at the input format; it only asks "is batch `mid` bad?". If you put that question in a function `isBad(i)`, the same loop works for any monotone question, whether it reads a string, runs a test, or computes something about the number `i`. That is the habit to build.

## Testing / Reflection

Let's run the code on sample 1 and watch which batches are checked in each shift.

[[visual:first-bad-batch-dry-run]]

In the first shift, notice that the check at batch 6 finds a `B`, and the search does **not** stop: it checks batch 5 too, to make sure the machine did not break earlier. In the third shift, the checks at batches 2 and 1 are both `B`; only the second one is the answer.

**Time complexity:** O(log n) checks per shift, at most 19 for `n = 500000`. Reading the input is O(sum of `n`), so the program as a whole is O(sum of `n`), the same as the scan. What binary search saves here is checks, not reading. The brute force uses O(n) checks per shift.

**Space complexity:** O(n) for one report at a time.

**Check your own code.** Generate every report of length 1 to 10 (there are only `n + 1` reports of length `n`: the switch can be at any of `n + 1` places) and compare your search with the scan. That is 65 cases in all, and it catches every off-by-one in this problem.

Edge cases the tests cover:

- 1 batch, good and bad.
- All `G` (answer -1) and all `B` (answer 1), from 2 letters to 500000 letters.
- Only the last batch bad, and only the first batch good.
- The switch exactly at the middle, just left of it and just right of it.
- 10000 short shifts in one test, so variables must be reset each time.
- A report of 500000 `B` letters, aimed at the stop-at-first-`B` mistake and at the endless loop.

Common mistakes:

- Stopping at the first `B` checked.
- `hi = mid` with `lo <= hi`: an endless loop.
- Not handling the all-`G` report.
- Printing the 0-based index.
- Forgetting to reset `ans` between shifts.
- Using a library search with the default letter order, where `B` comes before `G`.

Interview follow-ups:

- **What if the report were `B…BG…G`, bad first and then good?** Then "is batch `i` good?" is the monotone question; search for the first `G`, and the last `B` is just before it.
- **What if each check cost one hour?** Then the number of checks is everything: 19 hours instead of up to 500000. This is exactly `git bisect`.
- **What if you could check in parallel, `k` batches at once?** Split the range into `k + 1` parts per round; you need about `log` base `k + 1` of `n` rounds.
- **What if there were no string at all, only a judge you can ask "is batch `i` bad?" at most 20 times?** That is an interactive problem. The same loop works unchanged: replace `s[mid] == 'B'` with a question to the judge, and 19 questions are always enough for 500000 batches.
- **What if the promise could be broken (a `G` after a `B`)?** Then the question is not monotone, binary search can give a wrong answer, and you must scan. Always check that the yes/no shape really holds before you halve.

**Revision card:** a yes/no question that switches once can be binary searched; on "yes" save `mid` and go left, on "no" go right; `ans` starts at -1; every move goes past `mid`.

**Binary search needs order, not numbers: any question that turns from no to yes exactly once can be halved.**
