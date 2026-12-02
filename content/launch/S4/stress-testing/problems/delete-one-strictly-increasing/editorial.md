## Problem

**Given `n` readings `a[1..n]`, decide whether leaving out exactly 1 of them makes the rest strictly increasing. Print `YES k` with the smallest position `k` that works, or `NO`.**

```
Input:
7
2 4 6 3 8 9 11

Output:
YES 4
```

The log goes up until 6 and then drops to 3. Leaving out the 6 gives `2 4 3 8 9 11`, which still drops. Leaving out the 3 gives `2 4 6 8 9 11`, which climbs all the way. So position 4 works, and it is the only one.

In the stress-testing chapter this problem plays a special role: it has **4 tempting shortcuts**, and every one of them passes all 3 samples. We will meet each shortcut, see why it feels right, and then let a small random-test program find a failing log for each, most of them on its very first try.

## Understand The Problem

Let's not jump to code. A yes/no question with a "smallest position" attached is easy to half-read.

The statement has **4 parts**:

- **The readings:** `a[1..n]`, odometer values. They can repeat, and the log can go down anywhere.
- **Strictly increasing:** every reading is **larger** than the one before it. **Equal readings in a row are not allowed.** So `3 5 5 8` is not strictly increasing.
- **Exactly 1 removal:** we must leave out 1 reading, **even if the log is already correct.** We cannot leave out 0 and we cannot leave out 2.
- **The answer:** `YES k` with the **smallest** position `k` whose removal works, or `NO`.

2 small cases follow from the rules, and they are worth writing down before any code:

- **A correct log:** removing any reading keeps it correct, so every position works and the answer is `YES 1`.
- **A log of 2 readings:** after the removal 1 reading is left, and 1 reading alone is strictly increasing. So the answer is always `YES 1`, even for `5 5` or `9 3`.

> **Note:** When the output asks for "the smallest position that works", ask the interviewer whether positions are 1-based and what to print when every position works. Here they are 1-based, and "every position works" means `YES 1`.

The shape of the solution, before we know it:

```
read n and a[1..n] -> find where the log first goes wrong -> try the few removals that could fix it -> print YES k or NO
```

### Questions about the input

- How many readings? **From 2 to 10^5.**
- How big is a reading? **From 1 to 10^9.** Every value fits in an `int`, but we keep `long long` / `long` for comfort.
- Can readings repeat? **Yes,** and a repeat in a row is a bad place.
- Is the log sorted? **Not necessarily.** That is the whole question.

### Questions about the output

- What is printed? **1 line:** `YES k` or `NO`.
- Which `k` when several work? **The smallest.**
- Can `k` be `n`? **Yes,** when the fix is leaving out the last reading.
- Can it be `NO` for `n = 2`? **No,** as we saw above.

Now we know the task. Let's look for the solution.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** Sample 1, `2 4 6 3 8 9 11` → `YES 4`.

**Why this example?** It has exactly 1 drop, and only 1 of the 2 readings around it can go: the later one.

**Example 2:** Sample 2, `3 1 4 1 5` → `NO`.

**Why this example?** The log drops twice, at `3 1` and at `4 1`. 1 removal changes the log only around 1 position, so it cannot fix 2 drops this far apart.

**Example 3:** Sample 3, `10 20 30 40` → `YES 1`.

**Why this example?** The log is already correct, and the rule "exactly 1 removal" still applies. Every position works, so 1 is printed.

**Example 4:** `1 5 3 4` → `YES 2`.

**Why this example?** The drop is `5 3`, but this time the culprit is the **earlier** reading, the 5. Leaving out the 3 gives `1 5 4`, still a drop. Leaving out the 5 gives `1 3 4`. Not one of the samples looks like this.

**Example 5:** `5 6 1 2` → `NO`.

**Why this example?** It has only 1 drop, `6 1`, yet no removal fixes it. Leaving out the 6 gives `5 1 2`; leaving out the 1 gives `5 6 2`. "Only 1 drop" does not mean "fixable".

**Example 6:** `1 3 3 5` → `YES 2`.

**Why this example?** The bad place is 2 equal readings. Leaving out either 3 works, so both positions 2 and 3 work, and the smallest, 2, must be printed.

Let's start from position 1 and do Example 1 the plain way: leave out each position in turn and check the rest.

- Leave out position 1 (the 2): `4 6 3 8 9 11`. 6 then 3 drops. No.
- Leave out position 2 (the 4): `2 6 3 8 9 11`. 6 then 3 drops. No.
- Leave out position 3 (the 6): `2 4 3 8 9 11`. 4 then 3 drops. No.
- Leave out position 4 (the 3): `2 4 6 8 9 11`. Climbs all the way. **Yes**, stop here: this is the smallest position that works.

Observations:

- **Call a bad place an `i` with `a[i] ≥ a[i + 1]`.** A log is strictly increasing exactly when it has no bad place. Note the `≥`: an equal pair is bad.
- **Look at the first bad place `i`.** If we leave out any reading other than `a[i]` and `a[i + 1]`, both of them stay, still side by side, so this bad place stays. **So only positions `i` and `i + 1` (0-based) can work.**
- **Everything before the first bad place is fine,** by definition of "first". Everything after it is unknown: there may be more bad places.
- **Smallest position:** of the 2 candidates, `i` comes first. So try `i` first, and only if it fails try `i + 1`.

That last observation is the whole method. But first, the shortcuts.

**Wrong turn 1: always remove the later one.** "The drop is caused by the small number that came too early, so remove `a[i + 1]`." On Sample 1 that removes the 3: correct. On Sample 2 it removes the first 1, gets `3 4 1 5`, still bad, prints NO: correct. On Sample 3 there is no bad place: `YES 1`, correct. **But this gives the wrong answer** on Example 4: it removes the 3, gets `1 5 4`, and prints NO, while removing the 5 works. And on Example 6 it prints `YES 3` instead of `YES 2`. **Lesson: when there are 2 candidates, try both. A rule of thumb about which one is "usually" guilty is a guess, and the samples cannot tell a guess from a proof.**

**Wrong turn 2: count the bad places.** "1 removal can fix 1 bad place. So 0 bad places is `YES 1`, 1 bad place is YES, and 2 or more is NO." Samples: 1 bad place, `YES 4` (with the later position); 2 bad places, NO; 0, `YES 1`. All pass. **But this gives the wrong answer** on Example 5, `5 6 1 2`: 1 bad place, so it says YES, but no removal works. The first half of the rule is true: 2 or more bad places can never be fixed (we prove it below). The second half is false: 1 bad place may need a removal that creates a new bad place. **Lesson: a count tells you how many problems there are, not whether the fix works. Check the fix.**

**Wrong turn 3: `>` instead of `≥`.** The right method, but the bad place is written `a[i] > a[i + 1]`, as in "the log goes down". On the samples there are no equal readings, so it passes. **But this gives the wrong answer** on `3 3 3`: it sees no bad place and prints `YES 1`, yet `3 3` is not strictly increasing. **Lesson: "strictly increasing" fails on `≥`, not on `>`. Read the word "strictly" into the comparison.**

**Wrong turn 4: check only the neighbours, and forget the ends.** A smart shortcut: with exactly 1 bad place `i`, removing `a[i]` works if `a[i - 1] < a[i + 1]`, and removing `a[i + 1]` works if `a[i] < a[i + 2]`, because every other pair is already fine. That is correct. But to avoid reading outside the array, it is written `i - 1 >= 0 && a[i - 1] < a[i + 1]`. When `i = 0` the check is false, and the code concludes that removing `a[0]` fails. **But it works!** With nothing before it, removing the first reading just drops the bad pair. On `5 1 2 3` this prints NO instead of `YES 1`. The same slip at the other end makes `2 3 4 1` print NO instead of `YES 4`. **Lesson: when a check is missing a neighbour, decide what "no neighbour" means for the question. Here it means "always fine", not "never fine".**

### Brute force

The plain way is the hand run above: leave out each position from the left, and check the rest.

```
for j = 1 .. n:
    if the log without position j is strictly increasing:
        print "YES", j and stop
print "NO"
```

It is clearly correct. It tries every position, in increasing order, so the first one that works is the smallest. The check uses `≤` as failure, so equal readings are handled. The first and last positions are treated like any other. It has no shortcut to get wrong, and that makes it the referee for our stress test.

How slow is it? Each check walks up to `n - 1` readings, and there are `n` positions: up to about `n^2 = 10^10` steps for `n = 10^5`. A scan can stop early at the first drop, so it is fast when the problem is near the start. When the only problem is near the end, every scan walks almost the whole log. Our C++ version takes 6 to 8 seconds on those tests, against a 1 second limit.

### Optimal

Use the observations:

```
find the first i (0-based) with a[i] >= a[i + 1]
if there is none: print "YES 1"
else if the log without position i is strictly increasing: print "YES", i + 1
else if the log without position i + 1 is strictly increasing: print "YES", i + 2
else: print "NO"
```

At most 3 scans of the log: 1 to find the bad place and 2 checks. O(n).

Let's walk Example 1, `2 4 6 3 8 9 11` (0-based positions in the scan, 1-based in the answer):

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | 2 | 4 | 6 | 3 | 8 | 9 | 11 |

- `i = 0`: 2 < 4, fine.
- `i = 1`: 4 < 6, fine.
- `i = 2`: 6 ≥ 3. **First bad place, `bad = 2`.**
- Try leaving out index 2 (position 3, the 6): the rest is `2 4 3 ...`, and 4 then 3 fails.
- Try leaving out index 3 (position 4, the 3): the rest is `2 4 6 8 9 11`, all fine. **`YES 4`.**

And Example 4, `1 5 3 4`: the first bad place is at index 1 (5 ≥ 3). Leaving out index 1 gives `1 3 4`, fine, so the answer is `YES 2`, and we never even try index 2. Example 5, `5 6 1 2`: bad place at index 1 (6 ≥ 1); without index 1, `5 1 2` fails; without index 2, `5 6 2` fails; `NO`. Example 6, `1 3 3 5`: bad place at index 1 (3 ≥ 3); without index 1, `1 3 5` works; `YES 2`.

**Why can 2 bad places never be fixed by 1 removal?** Removing `a[j]` deletes the 2 pairs that touch `j`, `(j - 1, j)` and `(j, j + 1)`, and creates 1 new pair, `(j - 1, j + 1)`. Every other pair stays. So 2 bad places can only both vanish if both are pairs that touch `j`: `a[j - 1] ≥ a[j]` and `a[j] ≥ a[j + 1]`. But then `a[j - 1] ≥ a[j + 1]`, and the new pair is bad. Either way, a bad place survives. Our method does not need this fact (it checks the whole log after the removal), but it explains why Sample 2 is NO and why the count shortcut is right about "2 or more".

> **Note:** The method checks the **whole** log after each removal, not just the neighbours. That costs 2 extra scans, but it removes every chance of an edge-case mistake: there is no `i - 1` or `i + 2` to fall off. When a full check is cheap, prefer it to a clever local check.

**C++.**

```cpp
int bad = -1;
for (int i = 0; i + 1 < n; i++)
    if (a[i] >= a[i + 1]) { bad = i; break; }
auto worksWithout = [&](int skip) {
    long long last = -1;   // every reading is at least 1
    for (int k = 0; k < n; k++) {
        if (k == skip) continue;
        if (a[k] <= last) return false;
        last = a[k];
    }
    return true;
};
if (bad == -1) cout << "YES 1\n";
else if (worksWithout(bad)) cout << "YES " << bad + 1 << '\n';
else if (worksWithout(bad + 1)) cout << "YES " << bad + 2 << '\n';
else cout << "NO\n";
```

**Java.**

```java
int bad = -1;
for (int i = 0; i + 1 < n; i++)
    if (a[i] >= a[i + 1]) { bad = i; break; }
String out;
if (bad == -1) out = "YES 1";
else if (worksWithout(a, bad)) out = "YES " + (bad + 1);
else if (worksWithout(a, bad + 1)) out = "YES " + (bad + 2);
else out = "NO";
System.out.println(out);

// elsewhere in the class:
static boolean worksWithout(long[] a, int skip) {
    long last = -1;   // every reading is at least 1
    for (int k = 0; k < a.length; k++) {
        if (k == skip) continue;
        if (a[k] <= last) return false;
        last = a[k];
    }
    return true;
}
```

`last = -1` works as "nothing kept yet" because every reading is at least 1. If readings could be any number, we would use a flag or start from the first kept reading instead.

**Complexity boxes.** The brute force is O(n^2). O(n) means a constant number of passes, which is what we have. Sorting would destroy the order we are checking, and a hash map has nothing to look up. O(n) is also the best possible, since any reading could be the bad one and we must read them all.

### How a stress test finds it

Let's pretend we did not think through Examples 4 to 6. We wrote a shortcut, it passed the samples, and the judge said Wrong Answer. Here is the stress test, in **3 parts**:

1. **A generator with a seed:** logs of 2 to 9 readings, 2500 of each size, every reading random from 1 to 5. With only 5 values, equal readings and drops are everywhere.
2. **A brute force we trust:** leave out each position from the left and check the rest.
3. **A compare loop:** the 2 functions return the answer as 1 number, the position for YES and 0 for NO, and the loop stops at the first disagreement.

**The seed** is the same tiny generator in both languages, `state = state · 6364136223846793005 + 1442695040888963407` with 64-bit wrap-around, so C++ and Java make the same tests.

Here is the program, with the first shortcut, "always remove the later one", in `fast`.

```cpp
#include <bits/stdc++.h>
using namespace std;

unsigned long long state = 1;   // the seed: change it to get other tests
long long rnd(long long lo, long long hi) {
    state = state * 6364136223846793005ULL + 1442695040888963407ULL;
    return lo + (long long)((state >> 33) % (unsigned long long)(hi - lo + 1));
}

bool increasingWithout(const vector<long long>& a, int skip) {
    long long last = -1;
    for (int k = 0; k < (int)a.size(); k++) {
        if (k == skip) continue;
        if (a[k] <= last) return false;
        last = a[k];
    }
    return true;
}

int brute(const vector<long long>& a) {   // smallest 1-based position that works, 0 for NO
    for (int j = 0; j < (int)a.size(); j++)
        if (increasingWithout(a, j)) return j + 1;
    return 0;
}

int fast(const vector<long long>& a) {   // the solution under test
    int n = a.size();
    for (int i = 0; i + 1 < n; i++)
        if (a[i] >= a[i + 1]) return increasingWithout(a, i + 1) ? i + 2 : 0;
    return 1;
}

int main() {
    for (int t = 1; t <= 20000; t++) {
        int n = 2 + (t - 1) / 2500;   // 2500 tests of each size 2..9
        vector<long long> a(n);
        for (auto& x : a) x = rnd(1, 5);
        int b = brute(a), f = fast(a);
        if (b != f) {
            printf("test %d: n = %d\n", t, n);
            for (long long x : a) printf("%lld ", x);
            printf("\nbrute %d, fast %d (0 means NO)\n", b, f);
            return 0;
        }
    }
    printf("all 20000 tests agree\n");
    return 0;
}
```

The same program in Java:

```java
import java.util.*;

public class Main {
    static long state = 1;   // the seed: change it to get other tests
    static long rnd(long lo, long hi) {
        state = state * 6364136223846793005L + 1442695040888963407L;
        return lo + (state >>> 33) % (hi - lo + 1);
    }

    static boolean increasingWithout(long[] a, int skip) {
        long last = -1;
        for (int k = 0; k < a.length; k++) {
            if (k == skip) continue;
            if (a[k] <= last) return false;
            last = a[k];
        }
        return true;
    }

    static int brute(long[] a) {   // smallest 1-based position that works, 0 for NO
        for (int j = 0; j < a.length; j++)
            if (increasingWithout(a, j)) return j + 1;
        return 0;
    }

    static int fast(long[] a) {   // the solution under test
        int n = a.length;
        for (int i = 0; i + 1 < n; i++)
            if (a[i] >= a[i + 1]) return increasingWithout(a, i + 1) ? i + 2 : 0;
        return 1;
    }

    public static void main(String[] args) {
        for (int t = 1; t <= 20000; t++) {
            int n = 2 + (t - 1) / 2500;   // 2500 tests of each size 2..9
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = rnd(1, 5);
            int b = brute(a), f = fast(a);
            if (b != f) {
                System.out.println("test " + t + ": n = " + n);
                StringBuilder sb = new StringBuilder();
                for (long x : a) sb.append(x).append(' ');
                System.out.println(sb);
                System.out.println("brute " + b + ", fast " + f + " (0 means NO)");
                return;
            }
        }
        System.out.println("all 20000 tests agree");
    }
}
```

**What it finds for each shortcut** (seed 1; C++ and Java print the same):

- **Always remove the later one.** It stops at **test 1**: `n = 2`, readings `5 4`. Brute 1, fast 2. The very first random log is a drop of 2 readings, where both removals work and the smaller position is 1. The shortcut never tries the earlier one.
- **Count the bad places** (put the count rule in `fast`). Also **test 1**, `5 4`: brute 1, fast 2, for the same reason. Suppose we "fix" it by printing the earlier position of the single bad place. Run again, and the loop stops at **test 2510**: `n = 3`, readings `2 3 1`. Brute 3, fast 2. 1 bad place, and the earlier removal leaves `2 1`. The count cannot tell us which removal works, or whether any does.
- **`>` instead of `≥`.** It passes every 2-reading log (all of them are `YES 1` anyway) and stops at **test 2503**, the 3rd log of 3 readings: `5 1 1`. Brute 0 (NO), fast 1. It sees `5 > 1`, removes the 5, and accepts `1 1` as increasing.
- **Neighbour checks that forget the ends.** **Test 1**, `5 4`: brute 1, fast 0. With 2 readings, both candidates are ends, so both checks are skipped and it says NO.
- **The correct method**, trying index `bad` and then `bad + 1` with full scans, prints `all 20000 tests agree`.

**Shrinking.** The tests the loop finds are already tiny, because it starts with 2 readings. `5 4` cannot be shrunk at all, and `2 3 1` and `5 1 1` lose their meaning if any reading is removed. When a loop stops at a bigger test, shrink it the usual way: remove 1 reading, run both functions, and keep the shorter log while they still disagree; then make the numbers smaller.

Notice what the samples and the stress test have in common, and what they do not. Both are tests. The samples were picked by a person, so they cover what the person thought about. The loop's very first test, `5 4`, is something no person would choose as a sample, because it looks too simple. It broke 3 of the 4 shortcuts.

> **Note:** A stress test is only as good as its brute force. Keep the brute force as plain as possible: no early "if" for the ends, no counting tricks, just "try every position and check everything". If the brute itself has a bug, both programs can agree on a wrong answer.

## Writing The Solution

If the 2 candidates are clear, the code is short. Sanity checks first:

- Is the bad place found with `a[i] >= a[i + 1]`, so equal readings count?
- Does "no bad place" print `YES 1`, not `YES n` or a missing line?
- Is position `bad` tried before `bad + 1`, so the smallest working position wins?
- Does the check scan the **whole** log, skipping only 1 index?
- Are the answers printed 1-based (`bad + 1`, `bad + 2`)?
- Does `n = 2` give `YES 1` in every case?

**About the input size.** Up to 10^5 readings. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java reads with the small `In` class (a `BufferedReader` with a `StringTokenizer`).

[[code-tabs]]

The C++, Java and Python references write the 2 tries as a small loop over the candidates `bad` and `bad + 1`, so the dry run can show each try. The C and JavaScript versions put the scan in a helper function, `increasing_without` / `increasingWithout`, and call it twice, exactly like the pseudocode. All of them use `last = -1` as the "nothing kept yet" value, which is safe because every reading is at least 1.

## Testing / Reflection

Let's run the code on Sample 1. We watch the scan stop at the first bad place, and then the 2 tries.

[[visual:odometer-dry-run]]

The scan compares 2 and 4, 4 and 6, then finds 6 and 3. Leaving out position 3 fails, leaving out position 4 works, and `YES 4` is printed.

**Time complexity:** O(n): 1 scan to find the first bad place and at most 2 checks of `n` readings each. For `n = 10^5` that is about `3 · 10^5` steps, against up to `10^10` for the brute force.

**Space complexity:** O(n) to hold the readings. The checks use O(1) extra space, because they skip an index instead of building a new array.

Interesting observations:

- **The first bad place narrows `n` candidates to 2.** Everything else follows from that one sentence.
- **Trying 2 candidates beats guessing 1.** It costs 1 extra scan and removes a whole family of wrong answers.
- **A full check beats a local one.** The local neighbour check is correct in theory, but its edge cases are where the bugs live.
- **"Strictly" is a `≥` in the failure test.** Many array problems change their answer between "increasing" and "strictly increasing"; read which one you have.
- **The smallest failing test is often the smallest possible input.** 3 of the 4 shortcuts fail on `5 4`, a 2-reading log.

How we tested it:

- The brute force checked every small test.
- Logs where only the earlier reading can go (`1 5 3 4`, a far too large reading in the middle) and 2 equal readings where both work (`1 3 3 5`) catch "always remove the later one".
- 1 bad place with no fix (`5 6 1 2`, and 2 increasing halves where the second is lower) catch the bad-place count.
- Equal readings (`3 3 3`, `1 2 2 2 3`, and long logs with 1 equal pair) catch `>` instead of `≥`.
- Fixes at the first position (`5 1 2 3`), at the last (`2 3 4 1`, and a 10^5-reading log fixed only at position `n`), and 2-reading logs catch the forgotten ends.
- 10^5 readings whose only problem is in the last 5 catch the O(n^2) brute force.

Common mistakes:

- Removing only the later (or only the earlier) reading of the bad place.
- Answering from the number of bad places alone.
- `>` in place of `≥`.
- Neighbour checks that treat a missing neighbour as a failure.
- Printing `YES n` (or `NO`) for a log that is already correct.
- 0-based positions in the output.

Related problems in this chapter: `longest-stretch-sum-at-most-s` (a familiar method that passes the samples and breaks on negative values) and `closest-pair-on-circle` (a sorted scan that forgets the joint between the last and the first). In all 3 the samples pass and the hidden edge breaks the code; in all 3 a small stress test finds it.

Interview follow-ups:

- **What if you may remove at most 1 reading, not exactly 1?** Then a correct log needs no removal. Ask what to print in that case, for example `YES 0`.
- **What if the log must be non-decreasing instead?** Change the failure test from `≤` to `<` in the checks and the bad place from `≥` to `>`; the 2-candidate idea is the same.
- **What if you may change 1 reading to any value instead of removing it?** At the first bad place, try lowering `a[i]` to `a[i - 1] + 1` or raising `a[i + 1]` to `a[i] + 1`, and check each, again 2 candidates.
- **What is the fewest removals to make the log strictly increasing?** That is `n` minus the longest strictly increasing subsequence, an O(n log n) problem with a different tool.
- **How would you test that version?** The same stress loop, with a brute force that tries every subset on logs of up to 10 readings.

**Revision card:** find the first `i` with `a[i] ≥ a[i + 1]`; none → `YES 1`; else only `i` and `i + 1` can work; check `i` first, then `i + 1`, each with a full scan using `≤` as failure; O(n); shortcuts that pass the samples and fail: always the later one, counting bad places, `>` for `≥`, forgotten ends; stress-test with a plain brute on logs of 2 to 9 readings from 1 to 5.

**When there are only 2 candidates, try both and check each one fully: a shortcut that guesses saves 1 scan and costs a Wrong Answer, and a 20-line stress loop shows it on the very first random log.**
