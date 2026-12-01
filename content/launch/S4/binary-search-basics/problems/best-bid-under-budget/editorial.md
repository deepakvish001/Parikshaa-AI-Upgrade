## Problem

**The board has `n` prices in non-decreasing order, and prices may repeat. For each of `q` purses `x`, print the largest price that is at most `x`, or -1 if every price is more than `x`.**

```
Input:
7 3
20 35 35 50 80 80 120
80 30 10

Output:
80
20
-1
```

A captain with 80 rupees can pay for a player priced exactly 80, but not 120, so his answer is 80. With 30 rupees, 35 is too much and 20 is the best. With 10 rupees nothing fits, so the answer is -1.

This kind of answer has a name: it is the **floor** of `x` in the list, the largest element that is not above `x`. You will meet it again and again, in schedules ("the last bus that leaves by 9:40"), in price lists, and inside harder searches later in the course.

## Understand The Problem

> **Note:** The answer is a **price**, not a position and not a player. If three players cost 80, the answer for a purse of 80 is simply 80. Repeats change nothing about what you print, but they do change which search you must write: a search that stops at "any 80" is fine here, while a search for "the first 80" would need more care. We will see why our search does not care.

Break the statement into parts:

- **The board is sorted, non-decreasing.** Equal prices sit next to each other.
- **"At most `x`" means `price ≤ x`.** A price equal to the purse is affordable. This one word decides between `<` and `<=` in the code.
- **We want the largest such price.** Among all affordable prices, the costliest.
- **No affordable price means -1.** This happens exactly when `x` is smaller than the first price `a_1`.
- **Captains do not change the board.** Each question is answered on the same list.

The shape of the solution:

```
sorted prices + many purses -> one price (or -1) per purse
```

### Questions about the input

- How many prices and purses? **Up to 50000 each.** So `n · q` can be 2.5 · 10^9: a full scan per captain is too slow.
- How big are the numbers? **Up to 10^9.** That fits in a 32-bit `int` (the limit is 2147483647). We never add two prices, so nothing can overflow. The index `mid` is computed as `lo + (hi - lo) / 2` anyway, by habit.
- Can a purse be bigger than every price? **Yes.** Then the answer is the last price on the board, `a_n`.
- Can a purse be smaller than every price? **Yes.** Then the answer is -1.

### Questions about the output

- One line per captain, in the order they came.
- The answer is either a price from the board or -1. It is never a number that is not on the board, like the purse itself.

## Coming Up With The Solution

Let's run some purses by hand.

**Example 1:** the sample board `20 35 35 50 80 80 120` (indexes 0 to 6) and the purse 80.

Look at the board with the purse in mind. Mark each price "fits" (≤ 80) or "too much" (> 80):

```
20   35   35   50   80   80   120
fits fits fits fits fits fits too much
```

All the "fits" come first, then all the "too much". That is not luck. The board is sorted, so if a price fits, every price to its left is smaller or equal and fits too. And if a price is too much, every price to its right is too much as well. **The answer is the last "fits".** Here it is index 5, price 80.

**Why this example?** It shows the picture the whole solution is built on: a sorted list splits into a "yes" block and a "no" block for any purse. It also has an exact match, 80, and the exact match must be taken.

**Example 2:** the same board and the purse 30.

```
20   35       35       50       80       80       120
fits too much too much too much too much too much too much
```

The last "fits" is index 0, price 20.

**Why this example?** The purse falls between two prices, 20 and 35. The answer is the smaller neighbour, never the purse itself, and never the price just above.

**Example 3:** the same board and the purse 10. Every price is "too much". There is no last "fits", so the answer is -1.

**Why this example?** It is the empty "yes" block. Any program that always reads some element of the board, like `a[i - 1]` without a check, breaks here.

Observations so far:

- For a fixed purse, the board is "fits" up to some point and "too much" after it. Either block can be empty.
- The answer is the price at the boundary, on the "fits" side.
- Repeats sit inside one block. With the purse 80 both 80s fit; with the purse 79 both are too much. Two equal prices are never split.

**A hand run from index 0.** Before writing any code, run the idea on the board for the purse 30, writing `lo`, `hi`, `mid` and the best price so far after every look:

- `lo = 0, hi = 6`: `mid = 3`, price 50. Too much, so the answer is left of index 3: `hi = 2`. Best so far: none.
- `lo = 0, hi = 2`: `mid = 1`, price 35. Too much again: `hi = 0`. Best so far: none.
- `lo = 0, hi = 0`: `mid = 0`, price 20. It fits! Remember 20, and look right for something costlier: `lo = 1`.
- `lo = 1 > hi = 0`: nothing is left. The answer is the last price we remembered, 20.

Three looks instead of seven. Notice that the first two looks found nothing useful, and that is fine: each of them still threw away half of the board. Notice also that the search did not stop when it found 20. A price that fits is only a **candidate**; the search keeps going right until it proves nothing costlier fits.

A wrong turn many learners take first: **"search for `x`, and if it is not there, take the element just before where it would be."** That idea is right in spirit, but it splits one simple search into two cases, found and not found, and each case has its own off-by-one. With repeats it gets worse: if you search for 80 and land on the first 80, "the element just before" is 50, which is wrong. The lesson: **do not search for `x`. Search for the boundary between "fits" and "too much".** That is one case, and repeats do not matter.

### Brute force

Check every price and keep the largest one that fits:

```
for each purse x:
    best = -1
    for each price p on the board:
        if p <= x and p > best:
            best = p
    print best
```

It is correct, and it does not even use the sorting. It also has no special cases: if nothing fits, `best` stays -1. We use it as the checker for the small tests.

How slow is it? It looks at all `n` prices for every captain: `n · q` steps. At the limits that is 50000 · 50000 = 2.5 · 10^9 comparisons. A C++ program does maybe 10^9 simple steps in a second, so this takes a few seconds; Python would take many minutes. Too slow.

A small improvement is to walk from the right end and stop at the first price that fits, since that is the answer. That helps when purses are large, but a purse below `a_1` still walks the whole board, so the worst case does not change.

### Optimal

We know the board looks like `fits fits … fits | too much … too much`, and we want the last "fits". That is exactly what binary search finds well: **a boundary in a list that is "yes" and then "no".**

Use the chapter's template with one extra variable, `best`, the costliest price that fitted so far:

```
lo = 0, hi = n - 1, best = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= x:          // fits
        best = a[mid]        // a candidate; maybe there is a costlier one
        lo = mid + 1         // so look to the right
    else:                    // too much
        hi = mid - 1         // the answer, if any, is to the left
print best
```

Why is this right? Keep this invariant in mind:

- **Every price left of `lo` fits** (it is at most `x`).
- **Every price right of `hi` is too much** (it is more than `x`).
- **`best` is the price at index `lo - 1`**, or -1 when `lo` is still 0.

At the start, nothing is left of 0 and nothing is right of `n - 1`, and `best = -1`: all three hold. When `a[mid]` fits, every price up to `mid` fits too (the board is sorted), so moving `lo` to `mid + 1` keeps the first rule; and `best = a[mid]` is now the price at `lo - 1`. When `a[mid]` is too much, every price from `mid` on is too much, so moving `hi` to `mid - 1` keeps the second rule. Each step makes the range `lo..hi` smaller, so the loop ends, and it ends with `lo = hi + 1`. Then everything left of `lo` fits and everything from `lo` on is too much: `lo - 1` is exactly the last "fits", and `best` holds its price, or -1 if there is no "fits" at all.

Notice what the search never does: it never compares `a[mid] == x` on its own. Equal and smaller are treated the same way, "fits". That is why repeats cost nothing. If there are three 80s and the purse is 80, the search keeps going right past all of them and stops at the boundary before 120.

How fast is it? Each look halves the range, so a captain needs at most about log2(50000), which is 16 looks. All captains together: 50000 · 16 = 8 · 10^5 looks. Reading the input is the slow part now.

**With the library.** The boundary index `lo` at the end is the number of prices that fit. The standard libraries can find it for you:

- C++: `upper_bound(a.begin(), a.end(), x) - a.begin()` is the index of the first price **greater** than `x`, which is our final `lo`. The answer is at that index minus 1, if it is at least 0.
- Python: `bisect.bisect_right(a, x)` gives the same index.
- Java has no `upper_bound` for arrays. `Arrays.binarySearch` returns **any** matching index when values repeat, so on `35 35` you cannot tell which 35 it found. That is why the lesson says: write your own search. (A `TreeSet` has `floor(x)`, but it drops repeats and costs more memory; it is fine here, since only the price matters, but the hand-written loop is simpler and faster.)

`upper_bound` and `lower_bound` are easy to mix up. `lower_bound(x)` gives the first price **at least** `x`; `upper_bound(x)` gives the first price **more than** `x`. For "the largest price at most `x`" you want `upper_bound` minus 1. Using `lower_bound` minus 1 gives "the largest price **less than** `x`", which loses the exact match.

> **Note:** Whenever you write `index - 1`, ask: can the index be 0? Here it can, whenever the purse is below `a_1`. In C++ `a[-1]` is undefined behaviour, in Java it throws, and in Python it quietly gives the **last** element. The quiet one is the most dangerous.

Three wrong solutions we test against, each a real mistake:

1. **`a[mid] < x` instead of `a[mid] <= x`.** An exact match is treated as "too much". On sample 1 the purse 80 prints 50.
2. **`a[bisect_right(a, x) - 1]` with no check.** On sample 1 the purse 10 makes the index -1, and Python prints 120, the costliest price, instead of -1.
3. **`hi = n` with `while (lo <= hi)`.** That is a mix of two templates: `hi = n` belongs to the half-open style `while (lo < hi)`. Here, when the purse covers every price, `lo` climbs to `n`, `mid` becomes `n`, and `a[n]` is outside the array. Java throws `ArrayIndexOutOfBoundsException`.

## Writing The Solution

Sanity checks first:

- Is the test `a[mid] <= x`, so an exact match fits?
- Does `best` start at -1 for **every** captain?
- Is `hi` started at `n - 1`, matching `while (lo <= hi)`?
- Does each branch skip `mid` (`mid + 1`, `mid - 1`), so the range always shrinks?
- Is the output collected and printed once, since there can be 50000 lines?

The C++ program:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lo = 0, hi = n - 1;
        int best = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= x) {
                best = a[mid];
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
```

The same in Java, with a `BufferedReader` and a `StringBuilder` for speed:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        int[] a = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = Integer.parseInt(st.nextToken());
            int lo = 0, hi = n - 1;
            int best = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] <= x) {
                    best = a[mid];
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}
```

[[code-tabs]]

The library version in C++ is two lines inside the loop:

```cpp
int i = (int)(upper_bound(a.begin(), a.end(), x) - a.begin()) - 1;
cout << (i >= 0 ? a[i] : -1) << '\n';
```

Both versions do the same work. Write the loop by hand at least once, because the same "remember and move" pattern returns in problems where no library function fits, such as searching over a number instead of a list.

## Testing / Reflection

Let's run the code on sample 1 and watch `best` change as the range shrinks for each purse.

[[visual:purse-floor-dry-run]]

In the dry run, look at the purse 80. The first middle is 50: it fits, so `best = 50` and the search moves right. The next middle is the second 80: it fits, `best = 80`, move right. The last middle is 120: too much, move left. Now `lo > hi`, and `best` is 80. The search never stopped at an 80 "because it was equal": it kept looking for a costlier one and found none.

**Time complexity:** O(log n) per captain, at most 16 looks for `n = 50000`, so O((n + q) · log n) with the reading. The brute force is O(n · q), about 2.5 · 10^9 steps at the limits.

**Space complexity:** O(n) for the board, plus the output.

Edge cases the tests cover:

- 1 price, with the purse equal to it and 1 rupee short.
- A purse below every price (all -1), and a purse at or above the costliest price.
- A purse exactly equal to a price, for every price.
- Purses that fall strictly between two prices.
- Long runs of equal prices, and a board where every price is the same.
- Prices 1 and 10^9, and the largest boards of 50000 prices.
- Big tests aimed at each wrong solution: all exact matches (for `<`), all high purses (for `hi = n`), all low purses (for the unchecked index -1).

**Check your own code against the brute force.** Before you submit, write a tiny loop that makes random boards of 1 to 8 prices from the values 1 to 10 (so repeats and exact matches happen often), random purses from 1 to 12, and compares your search with the brute force. A few thousand such cases take a second and catch almost every `<` versus `<=` or `hi = n` slip. Small value ranges matter here: with prices up to 10^9, random purses almost never equal a price, and the exact-match bug would stay hidden.

Common mistakes:

- `<` instead of `<=`.
- Reading `a[i - 1]` without checking `i > 0`.
- Mixing templates: `hi = n` with `lo <= hi`, or `hi = n - 1` with `lo < hi`.
- Searching for `x` itself and then "fixing" the not-found case.
- Using `lower_bound` minus 1 instead of `upper_bound` minus 1.
- Forgetting to reset `best` for the next captain.

Interview follow-ups:

- **The cheapest price at least `x` (the ceiling)?** Mirror it: when `a[mid] >= x`, save it and go left; else go right. In C++ that is `lower_bound`.
- **The largest price strictly less than `x`?** Change `<=` to `<`, which is exactly our first wrong solution, now on purpose. Or `lower_bound` minus 1.
- **How many players can the captain afford?** That is the final `lo`, the size of the "fits" block: `upper_bound` with no minus 1.
- **What if the purses came sorted too?** Then one pointer walking the board from left to right answers all captains in O(n + q), the two-pointer idea from earlier in this module.
- **What if prices were added and removed during the auction?** Then a sorted array is slow to update; a balanced tree (`std::multiset`, Java `TreeMap`) gives the floor in O(log n) and updates in O(log n).

**Revision card:** a sorted list splits into "fits" then "too much"; search for the boundary, not for `x`; on `a[mid] <= x` save it and go right, else go left; `best` starts at -1.

**Do not search for the value; search for the place where the answer changes from yes to no.**
