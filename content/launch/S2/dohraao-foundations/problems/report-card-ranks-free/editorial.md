## Problem

**We get the marks of `n` students, each from 0 to 100. A student's rank is 1 plus the number of students with strictly more marks. Print every student's rank in the input order.**

```text
Input              Output
5                  3 2 3 1 5
78 92 78 100 65
```

Two students are above 78 (92 and 100), so both 78s get rank 3. Only 100 is above 92, so 92 gets rank 2. Nobody is above 100. Four students are above 65, so it gets rank 5.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks for Polya's four steps on every problem: understand, plan, code, check. We start with step one.

> **Note:** This is a revision problem, so the statement does not name the tool. Look at the range of the values: marks are whole numbers **from 0 to 100**. A value range this small is the strongest hint in the whole problem. It points to one box per possible value.

Let's break the statement into its **key parts**:

- We get `n` marks, in the order of the **attendance register**.
- The rank of a student is **1 + the number of students with strictly more marks**. "Strictly more" means equal marks are **not** counted.
- Equal marks give **equal ranks**, and the rank after a tie is **skipped**: `100 78 78 65` gives `1 2 2 4`, not `1 2 2 3`.
- We print the ranks in the **input order**, not from the topper down. This is important.
- All ranks go on **one line**, with single spaces.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read n and the n marks
    // for each student: find how many students have strictly more marks
    //     rank = 1 + that number
    // print the ranks in input order, on one line
    return 0;
}
```

We know the formula. What we do not know yet is how to find "how many have more marks" fast for every student.

### Questions about the students

- How many? **Up to `2·10^5`.**
- Can there be only one student? **Yes**, and then the rank is 1.
- Can everybody have the same marks? **Yes**, and then everybody has rank 1.

### Questions about the marks

- Range? **Whole numbers from 0 to 100.** Only **101** different values are possible.
- Can marks repeat? **Yes**, very often: with `2·10^5` students and 101 values, most marks repeat many times.
- Is the input sorted? **No**. It is in register order.

> **Note:** "How many different values can there be?" is a question worth asking in every problem. Here the answer is 101, while the number of students is `2·10^5`. When the values are much fewer than the items, counting the values is usually the fast plan.

### Questions about the output

- What is the range of a rank? **From 1 to `n`.** Rank `n` is possible only when one student is below all the others.
- Is the output ever empty? **No**, there is at least one student.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

This is step two of Polya: the plan. Let's look at a few examples first.

```text
78 92 78 100 65  ->  3 2 3 1 5
```

**Why this example?** It has a tie (two 78s), the marks are not in order, and the lowest mark gets the largest rank. Every part of the rule shows up.

```text
0 0 100 100 100 50  ->  5 5 1 1 1 4
```

**Why this example?** It uses both ends of the range, 0 and 100. Three toppers share rank 1, and the next rank is 4, so it checks the skip after a tie.

```text
55 55 55  ->  1 1 1
```

**Why this example?** Everybody is equal. Nobody has strictly more marks, so everybody is rank 1. A solution that counts "more or equal" prints `3 3 3`.

We will use the first example for our hand run. It is small, unsorted, and has a tie.

Some observations:

- The rank of a student depends **only on the mark**, not on the student. Two students with 78 always get the same rank.
- So there are at most **101 different answers**, one per mark.
- "The number of students with more than `v` marks" is the number with `v + 1`, plus the number with `v + 2`, and so on up to 100.
- If we know how many students got each mark, that sum is easy.

### Brute force

The rule itself is a plan: for each student, walk all students and count those with strictly more marks.

```python
ranks = []
for k in range(n):
    above = 0
    for j in range(n):
        if marks[j] > marks[k]:
            above += 1
    ranks.append(1 + above)
```

This is correct, and it is a perfect checker for small tests: it is the statement written in Python. But it costs `n · n` comparisons. For `n = 2·10^5` that is `4·10^10`, far too many for any language.

The waste: the 78 of student 1 and the 78 of student 3 count the same students twice. With 101 possible marks, most of the work is repeated.

### Optimal

Let's use the observations one by one.

**Step 1: count every mark.** Make `cnt` with one box per mark, `0..100`, and add 1 to `cnt[v]` for every student. This is the count array from the frequency chapter.

**Step 2: a first fast idea.** For a student with mark `v`, the number above is `cnt[v + 1] + cnt[v + 2] + ... + cnt[100]`. That is at most 100 additions per student, so `100 · n = 2·10^7` steps in total. That is already fast enough. But it still adds the same boxes again and again: every 78 adds `cnt[79..100]` once more.

**Step 3: keep the sums.** Let `more[v]` be the number of students with more than `v` marks. Then:

- `more[100] = 0`, because nobody can have more than 100;
- `more[v] = more[v + 1] + cnt[v + 1]`: the students above `v` are the students above `v + 1`, plus those with exactly `v + 1`.

So we fill `more` from the top, `v = 99` down to `0`, with one addition per box. This is a **running total walked from the end**, which we call a **suffix sum**. Then every student's rank is one lookup: `1 + more[marks[k]]`.

```python
cnt = [0] * 102
for v in marks:
    cnt[v] += 1
more = [0] * 102
for v in range(99, -1, -1):
    more[v] = more[v + 1] + cnt[v + 1]
ranks = [1 + more[v] for v in marks]
```

We give both arrays 102 boxes so that `cnt[v + 1]` for `v = 100` would still be inside the array; the loop starts at 99, so it is never even read.

Let's run it by hand on the first example, from index 0.

Counting: `78` → `cnt[78] = 1`; `92` → `cnt[92] = 1`; `78` → `cnt[78] = 2`; `100` → `cnt[100] = 1`; `65` → `cnt[65] = 1`. Every other box is 0.

The suffix sums, from the top:

- `more[100] = 0`.
- `more[99] = more[100] + cnt[100] = 0 + 1 = 1`. It stays 1 down to `more[92]`, because `cnt[93..99]` are 0.
- `more[91] = more[92] + cnt[92] = 1 + 1 = 2`. It stays 2 down to `more[78]`.
- `more[77] = more[78] + cnt[78] = 2 + 2 = 4`. It stays 4 down to `more[65]`.
- `more[64] = more[65] + cnt[65] = 4 + 1 = 5`, and 5 down to `more[0]`.

The ranks, in input order:

- Student 1, mark 78: `1 + more[78] = 1 + 2 = 3`.
- Student 2, mark 92: `1 + more[92] = 1 + 1 = 2`.
- Student 3, mark 78: `1 + 2 = 3`.
- Student 4, mark 100: `1 + more[100] = 1 + 0 = 1`.
- Student 5, mark 65: `1 + more[65] = 1 + 4 = 5`.

We print `3 2 3 1 5`, the expected output. A quick sanity check: `more[0] + cnt[0]` must be `n`, the total number of students. Here `5 + 0 = 5`.

> **Note:** Writing the recurrence `more[v] = more[v + 1] + cnt[v + 1]` in words before coding it, "above `v` means above `v + 1`, plus exactly `v + 1`", is the fastest way to get its indices right. Most suffix-sum bugs are a `v` where a `v + 1` should be.

Let's recap what we found:

1. The rank depends only on the mark, and there are only 101 marks.
2. Count the marks in a count array.
3. A suffix sum turns the counts into "how many are above `v`" for every `v`.
4. Each rank is one lookup, in input order.

Notice that the tie rules needed **no special code**. Both 78s read the same box, `more[78]`, so they share a rank by themselves. And `more[65]` already counts both 78s, so the rank after the tie is skipped by itself too. When the plan follows the statement's definition exactly, the special cases often disappear. When a plan needs many `if`s for ties, check whether it really computes the statement's rule.

Now the wrong turns, because each one is a real mistake.

**Wrong turn 1: "more or equal" instead of "more".** If we count the students with **at least** `v` marks, we count the student herself, and that looks right: with no ties, "at least" gives exactly `1 + more`. That is why this bug passes many tests. But with a tie it breaks: in `78 92 78 100 65` each 78 now counts both 78s, and gets rank 4 instead of 3. **Lesson: when the statement says "strictly", test a tie.**

**Wrong turn 2: dense ranks.** Some contests rank `100 78 78 65` as `1 2 2 3`: one rank per **different** mark. That is a different rule. Our school skips the rank after a tie, and the statement's example shows it. **Lesson: when a statement gives an example of a rule, copy the rule from the example, not from habit.**

**Wrong turn 3: the off-by-one in the suffix sum.** Writing `more[v] = more[v + 1] + cnt[v]` mixes the student's own mark into "more" and, because the loop starts at 99, leaves out the toppers with 100. On the first example `more[78]` becomes `cnt[78] + ... + cnt[99] = 2 + 1 = 3`: it counts both 78s and misses the 100, so both 78s get rank 4. Our hand run catches it at once.

**Wrong turn 4: sorting the marks.** Sorting is a natural first thought for ranks, but it loses the input order, and we would have to remember where each student came from. It also belongs to the next stage. Here the small range makes sorting unnecessary.

## Writing The Solution

This is step three: code. If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `cnt` have a box for every mark from 0 to 100? Yes, 102 boxes.
- Does the suffix loop go from 99 **down** to 0, and use `cnt[v + 1]`, not `cnt[v]`? Yes.
- Is the rank `1 + more[mark]`? Yes.
- Are the ranks printed in **input order**? Yes, we loop over the marks as they came.
- Do the counts fit in an `int`? Yes, at most `2·10^5`.
- Is the output one line, built once? Yes. With `2·10^5` ranks, printing number by number with `endl` in C++ or `System.out.print` in Java would be slow.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

This is step four: check. Let's watch the code on the first sample: first each mark goes into its box, then each student reads the rank off the suffix sums.

[[visual:report-card-ranks-dry-run]]

### What is the time complexity?

Counting is `O(n)`, the suffix sums are `O(101)`, and the ranks are `O(n)`. So the time complexity is `O(n + 101)`, about `4·10^5` steps, compared with `4·10^10` for the nested loop.

### What is the space complexity?

`O(101)` for `cnt` and `more`, and `O(n)` for the marks and the ranks we print.

### Interesting observations

- The **range of the values**, not the number of items, decided the method. With marks up to `10^9`, a box per mark would be impossible, and we would sort instead (next stage).
- `cnt` answers "how many have exactly `v`?" and `more` answers "how many have more than `v`?". A count array plus a running total answers "how many in a range of values?", a pattern we will use often.
- The "better" idea of adding `cnt[v + 1..100]` for every student is also fast here, because 100 is small. The suffix sum is the version that stays fast even when the range grows to `10^6`.
- The rank of the topper is always 1, and the largest rank is `1 + (n - number of students with the lowest mark)`.

> **Note:** Retrieval beats rereading. Before you look at the code tabs, close the page and write the three loops (count, suffix sum, ranks) from memory. If you get stuck, you know exactly which idea to revise.

### Common mistakes

- Counting "more or equal", which only shows on ties.
- Dense ranks (`1 2 2 3`) instead of skipping after a tie (`1 2 2 4`).
- `cnt[v]` where `cnt[v + 1]` belongs in the suffix sum.
- A count array of 100 boxes, so a mark of exactly 100 is out of range.
- Printing the ranks from the topper down instead of in input order.
- The nested loop, which is correct but `n · n`.

### How can we test it ourselves?

The brute force is the statement itself, so it is the perfect checker. Make small random inputs with 1 to 8 students, and use **few different marks** so that ties are everywhere: for example marks only from `{40, 70, 100}`. Compare the outputs. Then add the three special inputs by hand: one student, everybody equal, and only 0 and 100.

### Edge cases our tests check

One student, everybody with the same mark, only 0s and 100s, every mark different, many ties among few values, marks with gaps such as multiples of 10, the topper being the last student, and inputs with `10^5` students.

### Interview follow-ups

- "Use dense ranks instead." Count the **different** marks above: `distinctAbove[v] = distinctAbove[v + 1] + (cnt[v + 1] > 0 ? 1 : 0)`.
- "Print the percentile of each student: the share of students with fewer marks." Use a prefix sum from the bottom in the same way.
- "Marks can have one decimal place, like 78.5." Multiply by 10: the values become 0 to 1000, still a small count array.
- "How many students share each rank?" That is `cnt[v]` for the mark `v` of that rank, already in our array.
- "Marks go up to `10^9`." The count array is too big. Sort a copy of the marks, which comes in the next stage.

**Reflection links a new idea to an old one: the count array from the frequency chapter turns 101 possible marks into 101 boxes, and a running total walked from the top, the same traversal pattern as a prefix sum, gives every rank without sorting anything.**
