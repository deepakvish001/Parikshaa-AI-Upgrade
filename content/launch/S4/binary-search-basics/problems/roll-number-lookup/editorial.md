## Problem

**Hall 3 has `n` seats. Seat `i` holds roll number `r_i`, and the roll numbers increase from seat 1 to seat `n`. For each of `q` questions `x`, print the seat that holds `x`, or -1 if no seat does.**

```
Input:
7 3
1203 1210 1225 1240 1258 1263 1291
1240 1291 1200

Output:
4
7
-1
```

Roll 1240 sits in seat 4 and roll 1291 in seat 7. No student has roll 1200, so that line is -1.

## Understand The Problem

> **Note:** This is the blank-file problem of the chapter. Your starter holds only an empty `main`. You write the reading, the search and the printing yourself, so read the input format slowly before you type.

The shape of the solution:

```
sorted rolls + many questions -> one seat number (or -1) per question
```

Break the statement into parts:

- **The rolls are sorted and all different.** This is the fact the whole solution stands on.
- **Seats start at 1.** Arrays in our languages start at index 0, so the answer is the index plus 1.
- **A roll that is not in the hall gives -1.** It is not an error; it is a normal answer.
- **Every question is separate.** The same roll can be asked twice, and it gets the same answer twice.

### Questions about the input

- How many seats and questions? **Up to 50000 each.**
- How big is a roll number? **Up to 10^6**, so `int` is enough everywhere, and `lo + hi` cannot overflow here either.
- Can a question be smaller than every roll, or larger? **Yes.** Both must print -1.

## Coming Up With The Solution

Let's run some questions by hand.

**Example 1:** the sample, rolls `1203 1210 1225 1240 1258 1263 1291`. Hand run from index 0 for `x = 1291`:

- `lo = 0, hi = 6`, `mid = 3`, the roll is 1240. 1240 < 1291, so 1291 cannot be in seats 1 to 4. Set `lo = 4`.
- `lo = 4, hi = 6`, `mid = 5`, the roll is 1263 < 1291. Set `lo = 6`.
- `lo = 6, hi = 6`, `mid = 6`, the roll is 1291. Found: print `6 + 1 = 7`.

**Why this example?** Three looks instead of seven. Each look throws away about half of the seats that are left.

**Example 2:** `x = 1200` on the same rolls. The looks land on indexes 3, 1 and 0. Every roll there is larger, so `hi` keeps moving left. After index 0, `hi = -1` and `lo = 0`: the range is empty. Print -1.

**Why this example?** It shows how the search ends when the roll is missing: not by finding anything, but by running out of seats.

**Example 3:** one seat with roll 999999, and the question 999999.

**Why this example?** Here `lo = hi = 0` from the start. A loop written as `while (lo < hi)` never runs and wrongly prints -1. The loop must be `lo <= hi`.

Observations:

- If the middle roll is smaller than `x`, every roll to its left is smaller too, because the list is sorted. So the whole left part, middle included, can go.
- The same holds the other way when the middle roll is larger.
- The invariant is: **if `x` is in the hall, it is in seats `lo..hi`.** Every move keeps it true, and the range shrinks every time, so the loop always ends.

### Brute force

Walk the seats from the first one and stop when the roll matches.

```
for each question x:
    answer = -1
    for i in 0 .. n - 1:
        if r[i] == x: answer = i + 1; stop
    print answer
```

It is correct, and it does not even need the sorting. But a missing roll walks all `n` seats. With 50000 seats and 50000 questions that is up to 2.5 · 10^9 comparisons, far too slow, even in C++.

### Optimal

Use the sorting. Keep the range `lo..hi` that can still hold `x`. Look at the middle seat `mid = lo + (hi - lo) / 2`:

- the roll there equals `x`: answer `mid + 1`, stop;
- it is smaller than `x`: `lo = mid + 1`;
- it is larger than `x`: `hi = mid - 1`.

When `lo > hi`, no seat is left: answer -1. The range halves at every look, so a question needs at most about log2(50000), which is 16 looks. All the questions together cost about 50000 · 16 = 8 · 10^5 steps.

Why `mid = lo + (hi - lo) / 2` and not `(lo + hi) / 2`? Here both work, because indexes are below 50000. In a bigger search `lo + hi` can pass the `int` limit, so the lesson's template always uses the safe form. Keep one template and use it every time.

Wrong turns a learner really takes:

- **`while (lo < hi)`.** It stops with one seat still unchecked. Sample 3 catches it.
- **Printing `mid`.** That is the 0-based index. Seat numbers are `mid + 1`.
- **Java's `Arrays.binarySearch` printed as it is.** When the roll is absent it returns `-(insertion point) - 1`, for example -1, -3 or -8, not always -1. You must turn every negative result into -1 yourself.

## Writing The Solution

Sanity checks first:

- Does the program read `n` and `q`, then `n` rolls, then `q` questions?
- Is the loop `while (lo <= hi)`?
- Do the moves skip `mid` (`mid + 1` and `mid - 1`), so the range always shrinks?
- Is `pos` reset to -1 for every question?
- Is the answer `mid + 1`?

The C++ program:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> r(n);
    for (int& v : r) cin >> v;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lo = 0, hi = n - 1, pos = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (r[mid] == x) { pos = mid + 1; break; }
            if (r[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        cout << pos << '\n';
    }
    return 0;
}
```

The same in Java. With 50000 answers, build the output in a `StringBuilder` and print it once:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        int[] r = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) r[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = Integer.parseInt(st.nextToken());
            int lo = 0, hi = n - 1, pos = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (r[mid] == x) { pos = mid + 1; break; }
                if (r[mid] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(pos).append('\n');
        }
        System.out.print(out);
    }
}
```

[[code-tabs]]

In C++, `lower_bound(r.begin(), r.end(), x)` also works: subtract `r.begin()` to get the index, then check that the index is below `n` and that the roll there equals `x`. Writing the loop yourself once is the point of this problem.

## Testing / Reflection

Let's run the code on sample 1 and watch the range `lo..hi` shrink for each question.

[[visual:seat-search-dry-run]]

**Time complexity:** O(log n) per question, so O((n + q) · log n) at most, with the reading included. The brute force is O(n · q).

**Space complexity:** O(n) for the rolls.

Edge cases the tests cover:

- 1 seat, with the roll found and not found.
- Questions below the first roll, above the last roll, and between two rolls.
- Every seat asked once, and the same question asked many times.
- Rolls that equal their seat numbers, and rolls 1 and 1000000.
- 50000 questions that all ask for the last seat, which catches `lo < hi`.

Common mistakes:

- `lo < hi` instead of `lo <= hi`.
- Printing the 0-based index.
- Printing a negative `binarySearch` result instead of -1.
- Forgetting to reset `pos` between questions.

Interview follow-ups:

- **What if roll numbers could repeat?** Then "the seat" is not unique. The next chapter finds the first and the last seat of a value.
- **What if the list were not sorted?** Sort it once with the seat numbers kept beside the rolls, or use a hash map. The halving needs order.

**Revision card:** sorted list, range `lo..hi`, middle look, drop the half that cannot hold `x`, loop while `lo <= hi`, answer `mid + 1` or -1.

**Binary search works because sorting tells you which half cannot hold the answer.**
