## Problem

**`n` records arrive in input order, record `r` with a code `c[r]` and a name. A claimed sorted order `p[1..n]` lists the record numbers. Print `YES` if the order is sorted by code (non-decreasing) and stable (equal codes keep their input order). Otherwise print `NO NOT_SORTED` if some code is larger than the next one, else `NO NOT_STABLE`. If both rules fail, `NOT_SORTED` wins.**

```
Input:
6
3 asha
1 bilal
3 chetan
2 divya
1 esha
3 farhan
2 5 4 3 1 6

Output:
NO NOT_STABLE
```

Write the codes in Sandeep's order: records 2, 5, 4, 3, 1, 6 have codes 1, 1, 2, 3, 3, 3. That row never goes down, so the order is sorted. The code-1 tiffins are records 2 and 5, and 2 was collected before 5, so that group is fine. The code-3 tiffins appear as records 3, 1, 6. Record 1 was collected before record 3, but now it stands after it. The order is sorted, but not stable.

This is the check you would run on your own bubble, insertion or selection sort to see whether it is stable. The lesson told you which of them are; this task makes you prove it on real output.

## Understand The Problem

Let's not jump to code. There are 2 rules and 1 priority, and each can be misread.

Break the statement into parts:

- **The records have a fixed input order.** Record 1 came first, record `n` last. That order is the record number itself. We never need a separate "time" field: a smaller record number means collected earlier.
- **`p` is the claimed sorted order.** `p[1]` is the record that stands first. So the code at place `x` is `c[p[x]]`, a lookup through `p`.
- **Rule 1, sorted:** the codes in that order must be non-decreasing: `c[p[1]] ≤ c[p[2]] ≤ ... ≤ c[p[n]]`. Equal neighbours are allowed.
- **Rule 2, stable:** among records with the **same** code, the record numbers must increase from left to right. Records with different codes do not care about each other's input order at all.
- **The names are just names.** They are not part of either rule. 2 tiffins can even have the same name.
- **Priority:** if rule 1 fails, the answer is `NO NOT_SORTED`, whatever rule 2 says. Only a sorted order can be called unstable.

The shape of the solution:

```
records, p -> codes in p's order -> any code drop? NOT_SORTED -> else any equal pair out of input order? NOT_STABLE -> else YES
```

> **Note:** Stability is only defined for an order that is already sorted. "Is this order stable?" is a second question you ask after "is it sorted?". That is why the statement makes `NOT_SORTED` win: when the order is not even sorted, stability is not the problem to report.

### Questions about the input

- How many records? **From 1 to 2 · 10^4.** With `n = 1` there are no pairs and the answer is `YES`.
- How big is a code? **From 1 to 10^9.** It fits in an `int`; we only compare codes.
- Can codes repeat? **Yes, often.** Without repeats, stability can never fail.
- Can names repeat? **Yes.** Another sign that names cannot be used to tell records apart.
- Is `p` always a permutation? **Yes.** Every record appears exactly once, so we do not need to check for missing or repeated record numbers.

### Questions about the output

- How many answers are possible? **3:** `YES`, `NO NOT_SORTED`, `NO NOT_STABLE`.
- Can 2 outputs be right? **No.** The priority rule picks 1 reason when both rules fail.
- What is printed for `n = 1`? **`YES`.**

These questions are short, but 2 of them change the code: the priority decides the order of the checks, and "names are not keys" decides what we compare in rule 2.

## Coming Up With The Solution

Let's work through 3 examples by hand. For each one, first write the codes under the record numbers, then check rule 1, then rule 2.

**Example 1:** the sample above → `NO NOT_STABLE`.

```
place:   1 2 3 4 5 6
record:  2 5 4 3 1 6
code:    1 1 2 3 3 3
```

**Why this example?** It is sorted, so rule 1 passes, and the fault is inside a group of equal codes. It has 2 groups of equal codes, one fine and one broken, so a check that looks at only one group can miss it.

**Example 2:** codes `7 7 2 7` for records 1 to 4 with names sita, ravi, mohan, anil, and the order `3 1 2 4` → `YES`.

```
place:   1 2 3 4
record:  3 1 2 4
code:    2 7 7 7
name:    mohan sita ravi anil
```

**Why this example?** It is correct, but the names of the code-7 group, sita, ravi, anil, are not in alphabetical order. A program that thinks "stable" means "names sorted" says `NOT_STABLE` here. The record numbers 1, 2, 4 increase, so the group kept its input order.

**Example 3:** codes `4 4 9 6 9` and the order `2 1 3 5 4` → `NO NOT_SORTED`.

```
place:   1 2 3 4 5
record:  2 1 3 5 4
code:    4 4 9 9 6
```

**Why this example?** Both rules fail. At places 1 and 2 the equal codes have records 2, 1, out of input order. At places 4 and 5 the code goes down from 9 to 6. The stability fault comes first from the left, the sort fault later, and the answer must still be `NOT_SORTED`.

Let's do a hand run of Example 1 from place 1, the way the program will.

Rule 1, sorted, neighbour by neighbour:

- places 1, 2: codes 1, 1. Fine (equal is allowed).
- places 2, 3: codes 1, 2. Fine.
- places 3, 4: codes 2, 3. Fine.
- places 4, 5: codes 3, 3. Fine.
- places 5, 6: codes 3, 3. Fine.

No drop, so the order is sorted. Now rule 2, only for neighbours with equal codes:

- places 1, 2: code 1, records 2 and 5. 2 < 5, fine.
- places 4, 5: code 3, records 3 and 1. 3 > 1. Record 1 was collected earlier but stands later. Not stable.

We stop: the answer is `NO NOT_STABLE`.

Observations from the hand runs:

- **Rule 1 only ever needs neighbours.** If every neighbour pair is in order, then by chaining `a ≤ b ≤ c` the whole row is in order.
- **In a sorted row, equal codes stand together.** If 2 records with code 3 had a code-5 record between them, the row would go 3, 5, 3, which is a drop. So in a sorted row every group of equal codes is 1 block of neighbours.
- **So rule 2 also only needs neighbours,** but only after rule 1 has passed. Inside 1 block, if every neighbour pair has increasing record numbers, the whole block does.

Test the last observation on a row that is not sorted: records 3, 2, 1 with codes 5, 2, 5. The 2 code-5 records, 3 and 1, are out of input order, but they are not neighbours, so a neighbour check for ties sees nothing at all. That causes no harm here, because rule 1 already rejects this row as `NOT_SORTED`. But it shows why the neighbour check for stability can only be trusted after the sorted check has passed: the trick depends on equal codes standing together, and only a sorted row promises that.

### Brute force

The definition of stability talks about **every** pair of equal records, not just neighbours. So the most direct program checks every pair of places `x < y`:

```
notSorted = false, notStable = false
for x = 1 to n:
    for y = x + 1 to n:
        if c[p[x]] > c[p[y]]: notSorted = true
        else if c[p[x]] == c[p[y]] and p[x] > p[y]: notStable = true
if notSorted: print "NO NOT_SORTED"
else if notStable: print "NO NOT_STABLE"
else: print "YES"
```

It is correct straight from the definitions: sorted means no pair with a larger code first; stable means no pair of equal codes with the later record first. The priority is applied at the end, after all pairs are seen, so it cannot be fooled by the order in which faults appear.

The cost is `n (n - 1) / 2` pairs: for `n = 2 · 10^4` that is about 2 · 10^8 pair checks. In C++ that might just pass in a second; in Python it is minutes. And it checks a huge number of pairs that the observations above say we never need.

Now the tempting wrong turn. "Neighbours are enough, so 1 pass over the neighbour pairs can check both rules at once and stop at the first fault." It is fast and it looks tidy:

```
for x = 1 to n - 1:
    if c[p[x]] > c[p[x + 1]]: print "NO NOT_SORTED", stop
    if c[p[x]] == c[p[x + 1]] and p[x] > p[x + 1]: print "NO NOT_STABLE", stop
print "YES"
```

**But this gives the wrong answer!** On Example 3 it meets the equal pair `2, 1` at places 1 and 2 first and prints `NO NOT_STABLE`. It never reaches the drop from 9 to 6 at places 4 and 5, which makes the true answer `NOT_SORTED`. The lesson: when 2 faults have a priority, **finding** them and **choosing** between them are separate steps. Either finish the higher-priority check over the whole list first, or remember both flags and decide at the end.

The second wrong turn is about what stability means. "Stable means the equal ones are in a nice order, so sort them by name." No: stable means **the same order as the input**, which is the record number. Example 2 is correct with the names sita, ravi, anil in a non-alphabetical order.

> **Note:** A stable sort promises nothing about any field except the key. It only promises not to reorder records whose keys are equal. The tie-break is "who came first", never a second field, unless the task says so.

### Optimal

Put the 2 observations together and the check becomes 2 short passes over neighbour pairs.

**Pass 1 (sorted):** for `x = 1 .. n - 1`, if `c[p[x]] > c[p[x + 1]]`, the answer is `NO NOT_SORTED` and we are done. This pass must run to the end before we report anything about stability.

**Pass 2 (stable),** only if pass 1 found nothing: now equal codes stand in blocks. For `x = 1 .. n - 1`, if `c[p[x]] == c[p[x + 1]]` and `p[x] > p[x + 1]`, the answer is `NO NOT_STABLE`.

If both passes are clean, the answer is `YES`.

Why is this correct? Pass 1 is exactly rule 1 for neighbours, and neighbours are enough by chaining. If pass 1 passes, every block of equal codes is contiguous, so 2 equal records are either neighbours or have only equal records between them; inside a block, increasing neighbours mean an increasing block. So pass 2 finds a fault exactly when some pair of equal records is out of input order, which is rule 2.

```cpp
string answer = "YES";
for (int x = 1; x < n; x++) {
    if (key[p[x]] > key[p[x + 1]]) {
        answer = "NO NOT_SORTED";
        break;
    }
}
if (answer == "YES") {
    for (int x = 1; x < n; x++) {
        if (key[p[x]] == key[p[x + 1]] && p[x] > p[x + 1]) {
            answer = "NO NOT_STABLE";
            break;
        }
    }
}
cout << answer << "\n";
```

```java
String answer = "YES";
for (int x = 1; x < n; x++) {
    if (key[p[x]] > key[p[x + 1]]) {
        answer = "NO NOT_SORTED";
        break;
    }
}
if (answer.equals("YES")) {
    for (int x = 1; x < n; x++) {
        if (key[p[x]] == key[p[x + 1]] && p[x] > p[x + 1]) {
            answer = "NO NOT_STABLE";
            break;
        }
    }
}
System.out.println(answer);
```

Both programs keep `key[1..n]` by record number and `p[1..n]` as read. The code at place `x` is `key[p[x]]`. The names are read and thrown away; Java reads each one with `in.next()`, C++ into a dummy string.

There is a second correct way, worth knowing because it reuses a library. Build the one correct answer yourself: sort the record numbers `1..n` by code with a **stable** sort (`stable_sort` in C++, `Arrays.sort` on `Integer[]` or a list sort in Java, `sorted` in Python). If the result equals `p`, print `YES`. If not, compare only the codes: if the codes of `p`'s order equal the codes of the correct order, then `p` is sorted but some equal records were reordered, so `NOT_STABLE`; otherwise `NOT_SORTED`. This is O(n log n) and a bit heavier, but it is a nice proof that there is exactly 1 stable sorted order.

> **Note:** In C++, `sort` is not stable. If you use the library way, it must be `stable_sort`, or sort by the pair (code, record number). Using `sort` on equal codes may silently reorder them, and your "correct" order would itself be wrong.

## Writing The Solution

Sanity checks before you submit:

- Is the code at place `x` read as `key[p[x]]`, through `p`, and not as `key[x]`?
- Does pass 1 use `>` (a drop), so equal neighbours pass?
- Does pass 1 finish over the whole list before any `NOT_STABLE` can be printed?
- Does pass 2 compare record numbers `p[x]` and `p[x + 1]`, not names?
- Does pass 2 look only at neighbours with equal codes?
- Is `n = 1` handled? Both loops run 0 times and `YES` is printed.
- Is the output exactly `YES`, `NO NOT_SORTED` or `NO NOT_STABLE`, with 1 space?

[[code-tabs]]

All 5 programs store the codes by record number and run the 2 passes in order. Python builds the list `ks` of codes in the claimed order once, so both passes read `ks[x - 1]` and `ks[x]` directly. C and JavaScript join the 2 conditions of pass 2 with `&&`. The input is small (at most about 4 · 10^5 bytes), so plain `scanf`, `cin`, the `In` reader or a full read of stdin are all fast enough.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 passes: 5 clean neighbour pairs, then the 2 equal pairs, the second of which breaks stability.

[[visual:stable-check-dry-run]]

Pass 1 walks all 5 pairs without a drop. Pass 2 skips the pairs with different codes and checks only places 1, 2 (records 2, 5, fine) and places 4, 5 (records 3, 1, broken).

**Time complexity:** O(n). Each pass looks at `n - 1` neighbour pairs, so at most about 4 · 10^4 comparisons for `n = 2 · 10^4`, against about 2 · 10^8 pair checks for the brute force.

**Space complexity:** O(n) for the codes and the order. The names are not stored.

Interesting observations:

- **Bubble sort and insertion sort are stable because of 1 symbol.** Bubble sort swaps neighbours only when the left one is strictly greater, and insertion sort shifts only strictly greater items to the right. An equal item is never moved past another equal item. Change `>` to `>=` in either one and it stops being stable, and this check would catch it.
- **Selection sort is not stable even with the first minimum.** Its swap is long-distance: on codes `2 2 1` (records 1, 2, 3), pass 1 swaps places 1 and 3 and gives records 3, 2, 1. The 2 records with code 2 now stand as 2, 1. This check prints `NO NOT_STABLE`.
- **Stability is what makes sorting in stages work.** Sort by name first, then stable-sort by code, and the records inside each code stay sorted by name. With an unstable second sort, the first one is wasted.
- **Priorities need full passes.** Whenever 2 kinds of fault have an order of importance, do not stop at the first fault of any kind.

Common mistakes:

- Reporting the first fault met in a single pass (Example 3 shows the trap).
- Treating equal neighbours as unsorted (`>=` in pass 1).
- Comparing names in pass 2 instead of record numbers.
- Reading the code at place `x` as `key[x]` instead of `key[p[x]]`.
- Using C++ `sort` instead of `stable_sort` in the library approach.

Edge cases the tests cover: `n = 1`; 2 records in every combination; all codes equal, in input order and reversed; all codes distinct with names in reverse alphabetical order; the input order itself when the codes go down; a drop at the very first pair; a tie fault only at the last pair; names that are alphabetical while the input order is broken; equal codes that are in input order but not next to each other; large orders with only 1 to 3 distinct codes; and orders with a tie fault near the front and a drop near the end.

Interview follow-ups:

- **What if you must print the first place where each rule fails?** Run pass 1 to the end and remember its first drop; run pass 2 independently and remember its first fault; print both.
- **What if the key has 2 fields, code then day?** Compare the pair (code, day) in pass 1 and use "both fields equal" as the tie in pass 2. Nothing else changes.
- **How would you test a sort function for stability?** Give every record its input index, sort, then run exactly this check. Random inputs with very few distinct keys find unstable sorts fastest.
- **Can a sort be stable but not sorted?** Not in this task's language: stability is a property of a sorted order. In general, a stable sort is first of all a sort.

**Check sorted first and to the end, then check that equal keys kept their input order; the record number, not the name, is what stability protects.**
