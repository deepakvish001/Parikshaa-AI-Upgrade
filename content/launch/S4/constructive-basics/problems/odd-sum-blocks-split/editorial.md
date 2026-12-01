## Problem

**For each ledger you get `n` entries `a[1..n]` (positive, negative or 0) and a number `k`. Cut the pages into exactly `k` non-empty runs of consecutive pages so that every run has an odd total. Print YES and the last page of each run, or NO if it cannot be done.**

```
Input:
2
6 3
3 2 5 4 7 8
4 2
1 2 3 5

Output:
YES
1 3 6
NO
```

In ledger 1 the booklets `3 | 2 5 | 4 7 8` have the totals 3, 7 and 19, all odd, so the right ends are 1, 3 and 6. In ledger 2 there is no way to make 2 booklets with odd totals, and we will prove it.

## Understand The Problem

This is a **construction problem with a yes/no part**. For some ledgers we must prove that no binding exists and print NO. For the others we must build one binding and print it. A checker reads our ends and tests them, so any correct binding is accepted.

Let's name the pieces.

- **An entry:** `a[i]`, the number on page `i`. It can be negative, and it can be 0.
- **A booklet:** a run of pages `l..r` that follow each other. Its total is `a[l] + ... + a[r]`.
- **A binding:** `k` booklets that cover pages 1 to `n` in order, with no gaps and no overlaps. We describe it by the right ends `r[1] < r[2] < ... < r[k] = n`: booklet 1 is pages `1..r[1]`, booklet 2 is pages `r[1] + 1..r[2]`, and so on.

**What does "odd" mean for negative numbers?** A number is odd when it is not divisible by 2. So -7, -1, 1 and 7 are odd; -4, 0 and 4 are even. This is maths, and it is easy to agree with. The trap is in code, and we will meet it soon.

> **Note:** As in every problem with a checker, your YES line does not have to match the sample. In Sample 2, ledger 2 (`-1 -1 -1 -1 -1`, `k = 3`), the sample prints `1 2 5`, but `1 4 5` (booklets `-1 | -1 -1 -1 | -1`) and `2 3 5` are just as correct. **Satisfy the rule, do not copy the sample.**

The shape of the solution:

```
read t -> for each ledger read n, k, a[1..n] -> decide YES or NO -> if YES build the k ends -> print
```

### Questions about the input

- How many ledgers? **From 1 to 10^4.**
- How many pages? **From 1 to 10^5 in a ledger,** and **at most 10^5 pages in all ledgers together.**
- How many booklets? **From 1 to `n`.** `k = n` means every page is its own booklet.
- How big is an entry? **From -10^9 to 10^9.** A booklet total can reach about `10^5 · 10^9 = 10^14`, past 32 bits. We will see that we never need the totals, only their parity.

### Questions about the output

- What do we print for YES? **2 lines: `YES`, then `k` increasing ends, the last one equal to `n`.**
- What do we print for NO? **Only the line `NO`.**
- Is the answer unique? **YES or NO is unique,** because it is a fact about the ledger. **The ends usually are not,** and any correct ends are accepted.
- How big is the output? At most 10^5 ends in all, under 600 KB. Build it in 1 string.

## Coming Up With The Solution

Before any code, let's think about what decides whether a total is odd.

**Parity of a sum.** Add numbers one by one and watch only "odd or even". Adding an even number never changes the parity. Adding an odd number always flips it. So **a total is odd exactly when it contains an odd number of odd entries.** The even entries, however big, do not matter at all. The total `2 + 5 = 7` is odd because it has 1 odd entry; `4 + 7 + 8 = 19` is odd because it has 1 odd entry; `1 + 2 + 3 = 6` is even because it has 2.

That one fact turns the problem into a question about **how many odd entries each booklet gets.** Let `c` be the number of odd entries in the whole ledger.

Let's try small ledgers by hand.

**Example 1:** `a = 3 2 5 4 7 8`, `k = 3` → YES, `1 3 6`.

**Why this example?** Here `c = 3 = k`. Every booklet gets exactly 1 odd entry. We can end booklet 1 at the first odd entry (page 1), booklet 2 at the second (page 3), and booklet 3 takes the rest, which holds the third odd entry (page 5) and the even entries around it.

**Example 2:** `a = 1 2 3 5`, `k = 2` → NO.

**Why this example?** Here `c = 3` and `k = 2`. Each of the 2 booklets needs an odd number of odd entries: 1 or 3 or 5... 2 odd numbers add up to an even number, so 2 booklets together hold an even number of odd entries. But the ledger has 3, which is odd. **No cutting can fix that.** This is the **parity invariant**.

**Example 3:** `a = 2 4 6`, `k = 3` → NO.

**Why this example?** `c = 0`. Every booklet has only even entries, so every total is even. More generally, each booklet needs at least 1 odd entry, so **we need `c ≥ k`**.

**Example 4:** `a = -1 -1 -1 -1 -1`, `k = 3` → YES, for example `1 2 5`.

**Why this example?** `c = 5` and `k = 3`, so there are more odd entries than booklets. A booklet may hold 3 odd entries: `-1 -1 -1` has the total -3, which is odd. It also shows negative odd entries, which matter in the code.

**Example 5:** `a = 0`, `k = 1` → NO.

**Why this example?** The smallest NO. The only booklet is the whole ledger, and 0 is even.

From these, 2 conditions appear:

1. **`c ≥ k`**, because each booklet needs at least 1 odd entry.
2. **`c` and `k` have the same parity**, because each booklet holds an odd number of odd entries, and the sum of `k` odd numbers has the parity of `k`.

Are they enough? Let's build a binding whenever both hold. **Put exactly 1 odd entry into each of the first `k - 1` booklets, and everything else into the last one.** Concretely: end booklet `j` (for `j = 1..k - 1`) right at the page of the `j`-th odd entry, and end the last booklet at page `n`. The last booklet then holds the remaining `c - (k - 1)` odd entries. Since `c - k` is even, `c - k + 1` is odd. So the last booklet has an odd number of odd entries too, and an odd total.

**A wrong turn first.** The quickest program tests oddness with `x % 2 == 1`. In Python that is fine: `-3 % 2` is `1` in Python. But in C++, Java and JavaScript, `-3 % 2` is `-1`, because the remainder takes the sign of the left number. So `-3 % 2 == 1` is false, and every negative odd entry is counted as even. On Sample 2, ledger 1 (`-3 4 -6 2 8`, `k = 1`), such a program counts `c = 0` and prints NO. **But this gives the wrong answer!** The total is 5, which is odd. **Lesson: test oddness with `x % 2 != 0` (or `(x & 1) == 1`, which works on negative numbers in two's complement). Never compare a remainder with 1 when the number can be negative.**

**A second wrong turn.** Someone reasons: "each booklet gets 1 odd entry, so we need exactly `k` odd entries". The program prints YES only when `c == k`. On Example 4 (`c = 5`, `k = 3`) it prints NO. **But this gives the wrong answer!** A booklet with 3 odd entries is also odd. **Lesson: when you guess a condition from 1 or 2 examples, test it on a case with more of everything. Here the true rule is `c ≥ k` with equal parity, not `c = k`.**

**A third wrong turn.** Another program checks only `c ≥ k` and forgets the parity. On Example 2 (`c = 3`, `k = 2`) it prints YES with the ends `1 4`: booklet 1 is `1` (total 1), booklet 2 is `2 3 5` (total 10). **But this gives the wrong answer!** The last booklet got 2 odd entries. **Lesson: when the construction puts "everything else" in the last part, check that the last part also follows the rule. That check is exactly where the second condition comes from.**

### Brute force

The simplest correct program tries every binding. A binding is a choice of `k - 1` cut points among the `n - 1` gaps between pages. For each choice, compute each booklet total and test that all are odd.

```
for each set of k-1 cut points among 1..n-1 (in increasing order):
    ends = cuts + [n]
    if every booklet total is odd: print YES and ends, stop
print NO
```

It is clearly correct, because it looks at every binding. But the number of sets is `C(n - 1, k - 1)`. For `n = 20, k = 10` that is 92,378, still fine. For `n = 10^5, k = 3` it is about `5 · 10^9`, and for `k` near `n/2` it is astronomically large. The brute force is a helper for tiny ledgers only.

A smarter search goes page by page: the next booklet may end at any page where its running total is odd, then search the rest. On a YES ledger it finds an answer quickly, but on a NO ledger with many odd entries it must try every possibility before it can say NO, and the number of possibilities is huge. Our hidden tests include exactly such ledgers: 10^5 pages and `k = 3` with the wrong parity.

Where is the waste? The search does not know the parity invariant, so it cannot see that a NO ledger is hopeless. 1 count, `c`, decides everything.

### Optimal

**The rule.** Count `c`, the number of odd entries. Then:

- If `c < k` or `c - k` is odd: print **NO**.
- Otherwise print **YES**, and the ends: the pages of the first `k - 1` odd entries, then `n`.

**Why NO is right when `c < k`.** Every booklet with an odd total contains at least 1 odd entry (a booklet of only even entries has an even total). The booklets do not share pages, so `k` odd booklets need at least `k` different odd entries. With fewer than `k`, no binding works.

**Why NO is right when `c - k` is odd.** Booklet `j` holds `o[j]` odd entries, and `o[j]` must be odd. The booklets cover every page once, so `o[1] + o[2] + ... + o[k] = c`. A sum of `k` odd numbers is odd when `k` is odd and even when `k` is even: it has the parity of `k`. So `c` has the parity of `k`, and `c - k` is even. If `c - k` is odd, no binding works. **This is the invariant: whatever cuts we choose, the parities of the booklet totals always add up to the parity of the whole ledger.**

**Why the construction is right when both tests pass.**

- **The ends increase and end at `n`.** The first `k - 1` odd entries are on increasing pages. The `(k - 1)`-th odd entry is on a page before the `k`-th odd entry (which exists, because `c ≥ k`), so it is on a page before `n`. So `r[k - 1] < n = r[k]`, and every booklet is non-empty.
- **Booklets 1 to `k - 1` are odd.** Booklet `j` runs from just after the `(j - 1)`-th odd entry to the `j`-th odd entry, so it holds exactly 1 odd entry, the one at its end. 1 is odd.
- **The last booklet is odd.** It holds the other `c - (k - 1) = (c - k) + 1` odd entries. `c - k` is even, so this count is odd.

So both directions hold: the 2 tests are exactly the condition for YES.

**A second view, with prefix parities.** Let `P[i]` be the parity of `a[1] + ... + a[i]`, with `P[0] = 0` (even). A booklet `l..r` has an odd total exactly when `P[l - 1]` and `P[r]` differ. So a binding with ends `r[1] < ... < r[k]` is a walk `P[0], P[r[1]], P[r[2]], ..., P[r[k]]` in which **every step flips the parity**. After `k` flips we are back at even if `k` is even, and at odd if `k` is odd, so `P[n]` must have the parity of `k`. That is the parity test again, since `P[n]` is the parity of `c`. And each flip needs a page where `P` has the other value; the pages where `P` changes are exactly the odd entries, which is where the condition `c ≥ k` comes from. Our construction picks the first `k - 1` such pages, where `P` flips for the first `k - 1` times. This view is worth remembering, because it also solves the variants in the follow-ups below, where a block must have an even total.

Let's run Sample 1, ledger 1, `a = 3 2 5 4 7 8`, `k = 3`:

| page | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| a | 3 | 2 | 5 | 4 | 7 | 8 |
| odd? | yes | no | yes | no | yes | no |

The odd pages are 1, 3, 5, so `c = 3`. `c ≥ 3` and `c - k = 0` is even: YES. The first `k - 1 = 2` odd pages are 1 and 3, so the ends are `1 3 6`. Booklets: `3` (total 3), `2 5` (total 7), `4 7 8` (total 19).

Ledger 2, `a = 1 2 3 5`, `k = 2`: the odd pages are 1, 3, 4, so `c = 3`, and `c - k = 1` is odd: NO.

Sample 2, ledger 2, `a = -1 -1 -1 -1 -1`, `k = 3`: every page is odd, `c = 5`, `c - k = 2` is even: YES. The first 2 odd pages are 1 and 2, so the ends are `1 2 5`, and the last booklet `-1 -1 -1` has 3 odd entries and the total -3.

**Other correct bindings.** The construction is not the only one. Any choice of ends where each of the first `k - 1` booklets has an odd number of odd entries works, as long as the last one also does. For example, the first booklet could take the first 3 odd entries instead of 1. A checker handles all of these the same way, which is why we can choose the simplest.

**How to write the checker.** The checker must decide YES or NO from the input itself, by counting `c` and using the 2 tests, and then check the printed ends:

1. Read the first token of the ledger. If it is NO, accept only if no binding exists. If it is YES, reject if no binding exists.
2. After YES, read exactly `k` tokens. Each must be a positive integer.
3. They must strictly increase, none may exceed `n`, and the last must equal `n`.
4. For each booklet, compute its total (or just count its odd entries) and reject if it is even.
5. After the last ledger, any extra token is an error.

Each step is O(n) per ledger, because the booklets do not overlap. A checker that skips step 3 would accept ends that leave the last pages out, which is the bug of one of our wrong solutions.

> **Note:** You never need the booklet totals themselves, only their parity. That also removes any overflow worry: the totals can reach about 10^14, but the parity of an entry is all the solution reads.

**Complexity boxes.** The brute force is exponential. Can sorting help? No: the pages must stay in order. A greedy "cut whenever the running total is odd" makes as many booklets as it can, which is not exactly `k`. The counting rule is O(n), and we cannot do better, because every entry must be read: 1 changed entry can flip the answer.

## Writing The Solution

The code is short once the 2 tests and the construction are clear. Sanity checks first:

- Is oddness tested with `x % 2 != 0`, not `x % 2 == 1`?
- Is `c` compared with `k` using `>=`, not `==`?
- Is the parity test `(c - k) % 2 == 0`, and does it run only after `c >= k`? (In C++ and Java `c - k` is then non-negative, so the `%` is safe.)
- Are exactly `k - 1` odd pages printed, followed by `n`?
- For `k = 1`, is the YES line just `n`?
- Is NO printed alone, with no second line?

**C++.**

```cpp
vector<int> odd;
for (int i = 0; i < n; i++) {
    long long x;
    cin >> x;
    if (x % 2 != 0) odd.push_back(i + 1);
}
int cnt = (int)odd.size();
if (cnt >= k && (cnt - k) % 2 == 0) {
    out += "YES\n";
    for (int j = 0; j < k - 1; j++) {
        out += to_string(odd[j]);
        out += ' ';
    }
    out += to_string(n);
    out += '\n';
} else {
    out += "NO\n";
}
```

`x` is a `long long` only out of habit; the entries fit in an `int`, and we never add them up.

**Java.**

```java
int[] odd = new int[n];
int cnt = 0;
for (int i = 0; i < n; i++) {
    long x = in.nextLong();
    if (x % 2 != 0) odd[cnt++] = i + 1;
}
if (cnt >= k && (cnt - k) % 2 == 0) {
    out.append("YES\n");
    for (int j = 0; j < k - 1; j++) out.append(odd[j]).append(' ');
    out.append(n).append('\n');
} else {
    out.append("NO\n");
}
```

In Java, as in C++, `-3 % 2` is `-1`. The test `x % 2 != 0` is true for both `1` and `-1`, so it is safe. `x % 2 == 1` would miss every negative odd entry.

**About the output.** Build all lines in 1 string (`string` in C++, `StringBuilder` in Java) and print once. With 10^4 ledgers, printing line by line with flushing would waste time.

**Test it with the checker.** Run the solution on many random small ledgers, with negative entries and every `k` from 1 to `n`, and give each output to the checker. Also run the brute force on the same ledgers: since YES or NO is unique, the 2 programs must agree on the first word, even if their ends differ. That catches a wrong condition at once, while the checker catches wrong ends.

[[code-tabs]]

All 5 programs do the same thing: read the ledger, collect the pages of the odd entries, apply the 2 tests, and print. The JavaScript version reads numbers with `Number`, which holds every entry exactly, and uses `% 2 !== 0`, since JavaScript also gives `-3 % 2 === -1`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the odd pages being collected, and then the 2 tests deciding each ledger.

[[visual:odd-booklets-dry-run]]

Ledger 1 finds the odd pages 1, 3, 5 and prints `1 3 6`. Ledger 2 finds 3 odd pages for 2 booklets, and the parity test says NO.

**Time complexity:** O(n) per ledger, 1 pass to find the odd pages and at most `k` ends to print. Over all ledgers that is O(total of n), at most 10^5 steps, against exponential for the brute force.

**Space complexity:** O(n) for the list of odd pages. We could stop collecting after `k - 1` of them and only count the rest, but the list is small anyway.

Interesting observations:

- **Only parity matters.** Even entries are invisible to the question. Reducing every entry to "odd or even" makes the problem a counting problem.
- **The invariant gives the NO.** The parities of the parts always add up to the parity of the whole, whatever the cuts. That is why NO can be proved without searching.
- **"Everything else into the last part" is a standard construction.** It works whenever you can check the last part separately, and the check gives the missing condition.
- **Negative remainders are a language detail.** Python's `%` follows the divisor's sign; C, C++, Java and JavaScript follow the dividend's.
- **The answer to YES/NO is unique, the binding is not.** A checker must test the property, and your stress test should compare only the YES/NO word with the brute force.

How we tested it:

- The brute force, trying every set of cuts, checked every small ledger.
- Ledgers where all odd entries are negative, which catch `x % 2 == 1`.
- `c = k`, `c > k` with equal parity, `c > k` with the other parity, and `c < k`.
- Ledgers with no odd entry, and with the only odd entry on the last page.
- `k = 1` and `k = n`, the 2 extremes, up to 10^5 pages.
- Ledgers of 10^5 pages with `k = 3` and the wrong parity, which make the cut search explode.

Common mistakes:

- Testing `x % 2 == 1` in C++, Java or JavaScript.
- Requiring `c == k`.
- Forgetting the parity test and printing a YES whose last booklet is even.
- Ending the last booklet at the `k`-th odd entry instead of at page `n`.
- Searching all cut points, which is exponential.

Related problems in this chapter: `k-distinct-gaps-order` (another print-any construction with a checker), `spaced-ones-string` (a binary string with `k` ones and no 2 adjacent, where a counting bound decides -1) and `runs-binary-string` (a binary string with a given number of changes, again with bounds from the counts).

Interview follow-ups:

- **What if every booklet must have an even total instead?** Then each booklet needs an even number of odd entries, so `c` must be even, but that is not enough: `1 1` with `k = 2` has `c = 2` and still fails. Booklet `j` ends at `r[j]`, and its total is even exactly when the prefix parities at `r[j - 1]` and `r[j]` are equal. So the ends must be pages where the prefix sum is even, and the question becomes: are there at least `k - 1` pages before `n` with an even prefix sum, with the whole sum even? Working through that is a good exercise.
- **What if the booklets need not be contiguous (any pages may go together)?** Then only the counts matter: the same 2 tests, `c ≥ k` and `c ≡ k (mod 2)`, plus `n ≥ k`.
- **What if we want the most booklets possible?** With `c ≥ 1` the answer is `k = c`: 1 odd entry in each booklet, and `c - c = 0` is even. With `c = 0` no binding exists for any `k`.
- **What if the entries change between questions?** Keep the count of odd entries and the positions of the odd entries in an ordered set; each change updates both in O(log n).

**Revision card:** parity of a sum = parity of the number of odd terms; `c` = odd entries; YES exactly when `c ≥ k` and `c - k` even; ends = first `k - 1` odd pages, then `n`; test `x % 2 != 0`; O(n).

**When a construction asks for many parts with the same property, find what is preserved when you add the parts up: it gives the NO, and "1 small part at a time, the rest at the end" usually gives the YES.**
