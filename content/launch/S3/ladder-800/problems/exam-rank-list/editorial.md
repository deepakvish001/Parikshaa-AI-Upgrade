## Problem

**For each of `t` lists of students, each with a roll number and the marks of 2 papers, print the roll numbers in rank order: larger total first; for equal totals, the larger weaker paper first; if both are equal, the smaller roll number first.**

```
Input:
1
5
4 75 75
19 40 95
12 70 80
31 85 85
7 90 60

Output:
31 4 12 7 19
```

Roll 31 has the largest total, `85 + 85 = 170`, so it is first. Rolls 4, 12 and 7 all have a total of 150. Their weaker papers are 75, 70 and 60, so rule 2 puts them in the order 4, 12, 7. Roll 19 has `40 + 95 = 135` and comes last.

## Understand The Problem

In our own words: we get a list of students in some order. We must reorder them by a fixed rule and print only their roll numbers. The rule has 3 levels. The first level decides most places. The second and the third levels only matter when the levels above them tie.

The phrases that matter:

- **"a larger total of the 2 papers comes first"**. The first key is not given in the input. We compute it: `x + y`.
- **"the student whose weaker paper has more marks comes first"**. The second key is also computed: `min(x, y)`. And the direction is "more marks first", the same as for the total. A student with 75 and 75 beats a student with 90 and 60, though 90 is the best single paper.
- **"the smaller roll number comes first"**. The third key goes the other way: smaller first. And roll numbers are numbers, so 9 comes before 100.
- **"The order in which the records arrive does not matter."** This 1 sentence says: the input order is never a tie rule. Many sorting problems use the input order to break ties. This one does not.
- **"no 2 students in a list share"** a roll number. So after all 3 rules, no 2 students are fully tied, and the rank list is unique. There is exactly 1 correct output.

A useful fact about the keys: if 2 students have the same total and the same weaker paper, they also have the same stronger paper, because stronger = total - weaker. So after rule 2, students who still tie have exactly the same pair of marks, and only the roll number can split them.

### The clue in the statement

The words **"comes first"**, repeated in 3 numbered rules, and the request **"print the roll numbers in the order of the rank list"** point to 1 tool: a sort with a custom comparator. There is no topic tag, but a ranked list with a priority of rules is the classic shape of a comparator problem.

The second clue is quieter: **"The order in which the records arrive does not matter."** A statement that spells this out is warning you that the samples may happen to arrive in a friendly order, and that your program must not depend on it. The trap of this problem lives in that sentence.

> **Note:** When a statement lists rules like "first by A, then by B, then by C", write the comparator with exactly that many `if` levels, in exactly that order, and write the direction of each level next to it.

## Coming Up With The Solution

Let us rank small lists by hand. Each one is chosen to test 1 rule.

**Example 1:** the 3 students with 150 from sample 1: `4 75 75`, `12 70 80`, `7 90 60`.

**Why this example?** It shows rule 2 at work. The totals tie, so we look at the weaker papers: 75, 70 and 60. More marks first, so the order is 4, 12, 7. Note that by the stronger paper the order would be the opposite: 90, 80, 75 gives 7, 12, 4. Mr Bansal wants balanced students, so the weaker paper is the one that counts.

**Example 2:** the same 3 students, but arriving as `7 90 60`, `12 70 80`, `4 75 75`.

**Why this example?** Nothing about the students changed; only the input order. The answer must still be 4, 12, 7. A program whose output changes when the input lines are shuffled is not following the statement. This is the test the samples do not contain.

**Example 3:** `15 80 90` and `23 90 80`.

**Why this example?** Both totals are 170, and both weaker papers are 80. Rules 1 and 2 cannot split them, so rule 3 decides: roll 15 first. This is sample 2's first list.

**Example 4:** `100 80 70`, `9 70 80`, `99 75 75`.

**Why this example?** All 3 have a total of 150. Roll 99 has the weaker paper 75, so it is first. Rolls 100 and 9 both have the weaker paper 70: a full tie. As numbers, 9 is smaller than 100, so the answer is `99 9 100`. As text, `"100"` is smaller than `"9"`, because the first letters `'1'` and `'9'` are compared first. A program that keeps roll numbers as strings prints `99 100 9`.

**Example 5:** a list with 1 student, `5 0 0`.

**Why this example?** It is the smallest list. There is nothing to compare, and the line is just `5`. It also checks the output shape: 1 line per list, even when the list has 1 roll number, and no extra space after it.

### Brute force

The brute force does not sort. It picks the first student directly from the rules: the student who beats every other remaining student. It prints that roll number, removes the student, and repeats.

```
better(s, u):          # does s come before u?
    if total(s) != total(u): return total(s) > total(u)
    if low(s) != low(u):     return low(s) > low(u)
    return roll(s) < roll(u)

while students remain:
    best = the remaining student s with better(s, u) for every other u
    print roll(best), remove best
```

It reads like the statement, and it never relies on the order of the input. It costs `O(n^2)` comparisons per list, which is far too slow for `2 · 10^5` students, about `4 · 10^10` steps, but fine for checking small lists.

### Optimal

We sort once, with the same `better` function as the comparator:

```
sort students with:
    total larger first,
    then low larger first,
    then roll smaller first
print the rolls in that order
```

Why is the sorted order the rank list? A comparator defines, for every 2 students, which one comes first. Our comparator says exactly what the 3 rules say, and because roll numbers are all different, it never says "equal" for 2 different students. So there is exactly 1 order in which every student comes before all the students they beat, and any correct sort produces it. Sorting costs `O(n log n)`, about `2 · 10^5 · 18 ≈ 3.6 · 10^6` comparisons in the worst case.

Let us run the comparator on 3 pairs from the samples, to see each level in action:

| first | second | level that decides | result |
|---|---|---|---|
| 31 (170, 85) | 4 (150, 75) | total: 170 > 150 | 31 first |
| 4 (150, 75) | 12 (150, 70) | weaker paper: 75 > 70 | 4 first |
| 15 (170, 80) | 23 (170, 80) | roll: 15 < 23 | 15 first |

A level is only reached when every level above it ties. That is why the order of the `if` lines matters. If we checked the weaker paper first, list 1 of sample 2 would put roll 42 (weaker paper 60, total 120) before roll 8 (weaker paper 50, total 150), and print `15 23 42 8`. The levels are a priority list, not a vote.

In Python we can skip writing a comparator: sort tuples `(-total, -low, roll)`. Tuples compare key by key, from left to right, ascending. The minus signs turn "larger first" into "smaller first", so all 3 keys can be sorted ascending together.

A Python trap hides here too. It is tempting to write `sort(key=lambda s: (s.total, s.low, s.roll), reverse=True)`, because 2 of the 3 keys go "larger first". But `reverse=True` reverses **every** key, so the roll numbers come out larger first as well. Sample 2 then prints `23 15 8 42`. Only the keys that go "larger first" get a minus sign; the roll number stays as it is.

**The tempting wrong turn.** A natural first attempt is "the rank list is about the total, and ties are rare", so you sort by the total only. In C++ you even pick `stable_sort`, so that tied students "keep a fair order". You run sample 1. The 3 students with 150 arrive as 4, 12, 7, which is already their correct order by the weaker paper, so the stable sort keeps them right. Sample 2's tie, 15 then 23, also arrives in the right order. Both samples pass. **But this gives the wrong answer!** Run Example 2: the same students in the order 7, 12, 4. The stable sort keeps 7, 12, 4. The correct answer is 4, 12, 7. The statement said the input order does not matter, and this program depends on nothing else for ties.

With plain `std::sort` instead of `stable_sort` it is even worse: `std::sort` is not stable, so tied students may come out in any order, which can even differ between compilers. Either way, ties are decided by something the statement does not mention.

> **Note:** A stable sort keeps the input order for ties. That is right only when the statement says ties keep the input order. Here it says the opposite, so every tie rule must be inside the comparator.

## Writing The Solution

A checklist from the statement, before typing:

- Does the comparator check the total first, larger first?
- For equal totals, does it check `min(x, y)`, larger first, and not `max(x, y)`?
- For equal totals and equal weaker papers, does it compare roll numbers as numbers, smaller first?
- Does the comparator return a strict answer: "true" only when the first student must come before the second, never for 2 equal students?
- Is each list printed on 1 line, with single spaces between roll numbers and no space at the end?

**C++ details.** The comparator of `std::sort` must behave like `<`: it must return `false` when the 2 students are equal. Writing `<=` or `>=` breaks this rule, and `std::sort` may then read outside the array and crash. Our comparator never returns `true` for 2 equal students, because it ends with `p.roll < q.roll`.

**Java details.** `Arrays.sort` on objects, like our `int[]` records, uses a stable merge sort and a `Comparator`. A common shortcut is `return q[0] - p[0];`. That is safe here, because totals are at most 200, but with values near `2 · 10^9` the subtraction overflows and the order breaks. `Integer.compare` never overflows, so we use it for all 3 keys.

**JavaScript details.** `array.sort()` without a comparator compares the elements **as strings**, so `[100, 9].sort()` gives `[100, 9]`. With records it would compare the text of whole arrays. Always pass a comparator; ours chains the 3 differences with `||`, which moves to the next key only when the earlier difference is 0.

[[code-tabs]]

The C version uses `qsort` with a comparator that returns -1, 0 or 1. It compares the roll numbers instead of subtracting them: `p - q` as a comparator is a habit that overflows as soon as values pass about `10^9` in size.

## Testing / Reflection

Let us watch the code on sample 1.

[[visual:exam-rank-dry-run]]

The code reads the 5 records and builds the keys: 150 and 75 for roll 4, 135 and 40 for roll 19, 150 and 70 for roll 12, 170 and 85 for roll 31, and 150 and 60 for roll 7. After the sort, the line is `31 4 12 7 19`.

Both samples pass for the total-only program, so they prove nothing about the tie rules. We add tests where the input order is unfriendly:

- Sample 1's 3 tied students, in reverse order. Expected `4 12 7`; the total-only program prints `7 12 4`.
- `2 50 50` then `1 50 50`: a full tie, arriving with the larger roll number first. Expected `1 2`.
- `100 80 70`, `9 70 80`, `99 75 75`. Expected `99 9 100`; comparing roll numbers as text gives `99 100 9`.
- `5 100 0`, `6 0 100`, `7 50 50`, `8 60 40`: 4 students with the total 100. Expected `7 8 5 6`.
- 4 students with exactly the same marks and the roll numbers 4, 3, 2, 1. Expected `1 2 3 4`.
- Lists of thousands of students where only 6 different pairs of marks appear, so almost every place is decided by a tie rule.

Then the stress test: the brute force against the sort, on many small lists with marks from 0 to 6, so that ties of every kind are common.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 300 rounds matched. With the total-only program as `./sol`, the loop stopped on the first seed.

**Time complexity:** O(n log n) per list, O(N log N) in total, where N is the sum of `n`.

**Space complexity:** O(n) for the records of 1 list.

Interesting observations:

- **Computed keys are still keys.** Neither the total nor the weaker paper is in the input. We compute them once per student, when reading, instead of again in every comparison.
- **The last rule makes the answer unique.** Without rule 3, 2 students with the same marks could appear in either order, and the problem would need a special checker. Distinct roll numbers close that gap.
- **The direction of each key matters as much as its order.** Larger total, larger weaker paper, smaller roll number: 2 keys go down, 1 goes up.
- **With a full comparator, stability stops mattering.** Our comparator never calls 2 different students equal, so `std::sort`, `stable_sort`, Java's merge sort and Python's sort all give the same line. Stability only matters when the comparator leaves ties open, and here it must not.

Common mistakes:

- Sorting by the total only and trusting the input order for ties.
- Using the stronger paper, `max(x, y)`, instead of the weaker one.
- Comparing roll numbers as strings.
- Writing `<=` in a C++ comparator.
- Printing a space at the end of a line, or 1 roll number per line.

The trap this problem trains: **a comparator that ignores the tie rule.** A sort by the main key alone looks right whenever the tied records happen to arrive in the correct order, which is exactly what small samples tend to do. The hidden tests shuffle the input, and the program fails with WA. Before every submit, read the statement's ordering rules again, count them, and check that your comparator has 1 level for each rule, with the right direction. Then shuffle a sample's lines by hand and make sure the output does not change.

> **Note:** A quick self-test for any sorting problem: reverse the order of the input records and run again. If the output changes and the statement does not mention the input order, a tie rule is missing.

Related problems: `first-seen-order` in this chapter (where the order of the input does matter, so the opposite rule) and `three-key-ranking` in the chapter on containers (a comparator with 3 levels and a name as the last key).

Interview follow-ups:

- **What if Mr Bansal also wants the rank number, where students tied on both total and weaker paper share a rank?** Walk the sorted list. The rank of the student at place `i` (counting from 1) is `i`, unless the student has the same total and weaker paper as the one before; then the rank is the same as the one before.
- **What if there were 5 papers, and rule 2 used the sum of the 2 weakest papers?** Compute that key once per student by sorting their 5 marks, then use the same 3-level comparator.
- **What if `n` were `10^7` and marks still 0 to 100?** The first 2 keys have only 201 and 101 possible values. We could put students into buckets by (total, weaker paper), visit the buckets from best to worst, and sort only the roll numbers inside each bucket.
- **What if only the top 10 students of each list are needed?** We can still sort, but `std::partial_sort` in C++, or a heap of size 10, finds the top 10 in about `O(n log 10)` time. The comparator stays exactly the same; only the amount of sorting changes.

**Write every ordering rule of the statement into the comparator, in order and with its own direction; a sort that leans on the input order for ties only works until the input is shuffled.**
