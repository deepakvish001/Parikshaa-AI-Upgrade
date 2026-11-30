## Problem

**A class register lists students as records: a roll number, a name and marks. For each asked roll number, print the student's name and rank, where the rank is `1` + the number of students with strictly more marks, so equal marks share a rank. If no student has that roll number, print `NOT FOUND`. Write `findRoll` and `rankOf`.**

```text
Input          Output
5              Chetan 3
101 Aman 72    Ekta 1
102 Bina 85    NOT FOUND
103 Chetan 72
104 Disha 60
105 Ekta 85
3
103
105
110
```

Chetan has `72`. Two students, Bina and Ekta, have more (`85`), so his rank is `1 + 2 = 3`. Nobody has more than Ekta, so she is rank `1`. No student has roll number `110`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "What is the rank when two students have equal marks?" is the question that decides this whole problem.

Let's break the statement into its **key parts**:

- We get `n` **students**. Each student is **one record** with three fields: `roll`, `name` and `marks`.
- Then we get `q` **queries**. Each query is just a roll number.
- For each query we must first **find** the student with that roll number. The roll number is a **key** that names one record; it has nothing to do with the rank.
- The **rank** is `1` + the number of students with **strictly more** marks. This is important: equal marks are **not** counted, so tied students share a rank, and the next rank is skipped. Marks `90, 75, 75, 60` give ranks `1, 2, 2, 4`.
- A roll number that is not in the register prints `NOT FOUND`.
- The register is in **no order**: not by marks, not by roll number.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct Student {
    int roll;
    string name;
    int marks;
};

int findRoll(const vector<Student>& cls, int roll) {
    // index of the student with this roll, or -1
}

int rankOf(const vector<Student>& cls, int idx) {
    // 1 + number of students with strictly more marks than cls[idx]
}
```

We don't know the bodies yet. But we know the plan for one query: `findRoll` gives an index (or `-1`), and if it is a real index, `rankOf` turns it into a rank. Both functions only **read** the list, so both take it as `const&` in C++.

Why does `findRoll` return an index and not the student's name? Because the caller needs two things: the name to print, and a way to tell `rankOf` **which** student we mean. One index does both jobs, and `-1` is a value that can never be a real index, so it safely means "not found".

### Questions about the list

- Can the list be empty? **No**. There is at least `1` student.
- How long can it be? **Up to 2000 students.**
- Is it sorted by marks? **No**.
- Is it sorted by roll number? **No**. So we cannot stop early or jump to the middle.
- Can two students have the same roll number? **No**. Roll numbers are all different, so at most one student matches a query.
- Can two students have the same marks? **Yes**, many of them.

### Questions about the fields

- Can marks be `0`? **Yes**. Marks go from `0` to `100`.
- How big can a roll number be? **Up to 10^9**, which still fits in an `int`.
- Can a name have spaces? **No**. It is one word of `1` to `20` letters.

### Questions about the queries

- How many? **Up to 2000.**
- Can a query be a roll number that is not in the list? **Yes**. We print `NOT FOUND`.
- Can the same roll number be asked twice? **Yes**. Each query prints its own line.

> **Note:** The questions are short, but each one matters. If the answer to "are the marks sorted?" were yes, the rank would be a position; because it is no, we must count.

### Questions about the output

- One line per query, in the order of the queries.
- A found student prints `name rank`. The rank is between `1` and `n`.
- Is there always some line to print? **Yes**: a name and a rank, or `NOT FOUND`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one we ask one roll number.

```text
Students: 11 Ravi 50, 12 Sita 60, 13 Tara 70, 14 Uma 90
Ask 11   ->  Ravi 4
```

**Why this example?** It is the simplest case with no ties. Ravi is first in the list but has the lowest marks, and all three better students come **after** him. Any idea that only looks at earlier students fails here.

```text
Students: 21 P 90, 22 Q 75, 23 R 75, 24 S 75, 25 T 60
Ask 24   ->  S 2
Ask 25   ->  T 5
```

**Why this example?** It has a three-way tie. Q, R and S all have `75`, and only P has more, so all three are rank `2`. T has four students above him, so T is rank `5`, and ranks `3` and `4` are skipped.

```text
Students: 1 X 10, 2 Y 20
Ask 3   ->  NOT FOUND
```

**Why this example?** The roll number is missing. It checks that we never print some student when nobody matches.

```text
Students: 101 Aman 72, 102 Bina 85, 103 Chetan 72, 104 Disha 60, 105 Ekta 85
Ask 103, 105, 110   ->  Chetan 3, Ekta 1, NOT FOUND
```

**Why this example?** It has everything at once: a tie in the middle (Aman and Chetan), a tie at the top (Bina and Ekta), a student found near the end, and a missing roll. It is small enough to keep in your head, so we will use it for the hand run.

Some observations:

- To find a student we must, in the worst case, look at **every** record: the list is not sorted by roll number, so the match can be anywhere, or nowhere.
- To find a rank we must also look at **every** record: a better student can be anywhere in the list, before or after.
- The rank depends only on the student's **marks**, not on the name, the roll number or the position in the list.
- Two students with the same marks always get the same rank, because they have exactly the same students above them.

### Brute force

Let's first think the way we would on paper. To rank a class by hand, we write the marks from high to low and read off positions:

```text
85 85 72 72 60
 1  2  3  4  5
```

Then Chetan, with `72`, would be at position `3` or `4`, and Aman at the other. **But that is a wrong answer!** Aman and Chetan have the same marks, so they must have the same rank, `3`. A position in a sorted list gives tied students different numbers.

The fix is to take the **first** position of the mark in the sorted list. Every mark before that first position is strictly bigger, so the first position is exactly `1` + the number of students with more marks.

```python
desc = sorted((s.marks for s in cls), reverse=True)
rank = desc.index(cls[idx].marks) + 1
```

This is correct, and it is how our `brute.py` checks the answers. But it has two costs. It sorts, which is a tool from the next stage. And `desc.index` still walks the sorted list from the front, so each query is still a scan; the sort did not save us that.

**Lesson: before you sort to get a rank, ask what the rank really counts. Here it counts students with more marks, and counting needs no order at all.**

Let's think about how fast this must be. A scan over the list is about `2000` steps. One query needs two scans (find and rank), so about `4000` steps. With `2000` queries that is about `8·10^6` steps, which runs in well under a second even in Python. So at this stage we do not need anything faster than a scan per query. If `n` and `q` were `10^5`, the same plan would be `2·10^10` steps, far too slow, and then sorting once would pay off. That is a lesson for later.

> **Note:** Always multiply before you optimise. `q · n` with both at `2000` is small; the same formula with both at `10^5` is not. The numbers in the constraints tell you how clever you must be.

### Optimal

Let's turn the observation into code. We need two small scans.

**Scan 1: find the student.** Walk the list, and stop at the index whose roll number matches. If the loop ends without a match, the answer is `-1`.

```python
def find_roll(cls, roll):
    at = -1
    for i in range(len(cls)):
        if cls[i].roll == roll:
            at = i
            break
    return at
```

**Scan 2: count who is strictly better.** Take the marks of the found student as `mine`, walk the **whole** list, and count the students with `marks > mine`. The rank is that count plus one.

```python
def rank_of(cls, idx):
    mine = cls[idx].marks
    more = 0
    for j in range(len(cls)):
        if cls[j].marks > mine:
            more += 1
    return more + 1
```

Notice that the student never counts themselves: `mine > mine` is false. Tied students are not counted either, for the same reason. That one strict `>` is the whole tie rule.

Then each query is:

```text
at = findRoll(cls, roll)
if at == -1: print NOT FOUND
else:        print cls[at].name, rankOf(cls, at)
```

Let's run it by hand on the last example, starting from index `0` in each scan.

**Query `103`:**

- `findRoll`: `i = 0`, roll `101`, no. `i = 1`, roll `102`, no. `i = 2`, roll `103`, yes. `at = 2`.
- `rankOf(cls, 2)`: `mine = 72`.
- `j = 0`: Aman `72 > 72`? No. `more = 0`.
- `j = 1`: Bina `85 > 72`? Yes. `more = 1`.
- `j = 2`: Chetan himself, `72 > 72`? No.
- `j = 3`: Disha `60 > 72`? No.
- `j = 4`: Ekta `85 > 72`? Yes. `more = 2`.
- The rank is `2 + 1 = 3`. We print `Chetan 3`.

**Query `105`:**

- `findRoll`: indexes `0` to `3` do not match; `i = 4` has roll `105`. `at = 4`.
- `rankOf(cls, 4)`: `mine = 85`. Nobody has `marks > 85`; Bina's `85 > 85` is false. `more = 0`.
- The rank is `1`. We print `Ekta 1`.

**Query `110`:**

- `findRoll`: no index matches, the loop ends, `at` stays `-1`.
- We print `NOT FOUND` and never call `rankOf`.

The output is `Chetan 3`, `Ekta 1`, `NOT FOUND`, the same as expected.

Let's look at two more wrong turns, because both are very common.

**Wrong turn 1: `>=` instead of `>`.** It feels natural to count "students at least as good as me" and call that the rank. For Chetan that counts Aman, Bina, Chetan himself and Ekta: `4`. For Aman it is also `4`. So the two tied students agree with each other, but both are wrong by one, and in other lists tied students can even get ranks that skip the right one completely: in the three-way tie above, Q, R and S all get `4` instead of `2`. **Lesson: when equal values must share a place, count only the strictly better ones.**

**Wrong turn 2: starting `at` at `0`.** A first try often writes `int at = 0;` and sets it inside the loop. When the roll number is found, nothing seems wrong. But for roll `110` the loop never sets `at`, so `findRoll` returns `0`, and we print Aman's name and rank for a student who does not exist. **Lesson: the "not found" value must be one that no real answer can have. For an index, that is `-1`.**

Let's recap what we found:

1. A query is a **search by key** (the roll number) followed by a **count** (students with more marks).
2. Both are full scans of an unsorted list, `O(n)` each.
3. Strict `>` makes tied students share a rank, and `-1` makes a missing roll safe to detect.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `findRoll` start at `-1`, and return `-1` when nothing matches? Yes.
- Does `findRoll` compare `cls[i].roll`, not `cls[i].marks`? Yes: in one of our tests a roll number equals another student's marks.
- Does `rankOf` walk the **whole** list, from `j = 0` to `n - 1`, and not only the students before `idx`? Yes.
- Is the comparison in `rankOf` strict, `cls[j].marks > mine`? Yes.
- Is the rank `more + 1`, not `more`? Yes: a student with nobody above is rank `1`.
- Do we call `rankOf` only when `at != -1`? Yes, otherwise `cls[-1]` would be wrong in C++ and Java.
- In Java, did we create every object with `new Student(...)`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, query by query: where each roll number is found, which students are counted as better, and each printed line.

[[visual:student-rank-dry-run]]

### What is the time complexity?

For one query, `findRoll` looks at up to `n` students and `rankOf` looks at exactly `n` students, so one query is `O(n)`. With `q` queries the time complexity is `O(q · n)`, at most about `2 × 2000 × 2000 = 8·10^6` simple steps. Reading the input is `O(n + q)`.

### What is the space complexity?

The list of records takes `O(n)`. Each query needs only `O(1)` extra: the index `at`, the value `mine` and the counter `more`. We build the output as we go, which is `O(q)` lines.

### Interesting observations

- The roll number and the marks play different roles. The roll number is a **key**: it only tells us **which** record. The marks are a **value**: they decide the rank.
- The rank of a student depends only on their marks, so two queries for students with equal marks always print the same rank, even if the students are far apart in the list.
- Sorting looked like the natural tool, but it gave the wrong answer on ties until we fixed it. Counting needed no order and no fix.
- If many queries came for a huge list, we would sort once and then answer each query faster. The constraints here are small on purpose, so the plain scan is the right tool now.

### Common mistakes

- Counting with `>=`, so tied students get a bigger rank than they should.
- Starting the found index at `0`, so a missing roll number prints the first student.
- Counting only the students **before** the asked one, as if the register were sorted by marks.
- Forgetting the `+ 1`, so the best student gets rank `0`.
- Comparing the query with the marks instead of the roll number.

### Edge cases our tests check

One student found and one not found, everyone with the same marks (all rank `1`), a three-way tie followed by a skipped rank, better students later in the list, the same roll asked twice, every query missing, roll numbers that look like marks, the last possible rank `2000`, and `2000` students with `2000` queries.

### Interview follow-ups

- "Ranks should not skip: `90, 75, 75, 60` should give `1, 2, 2, 3`." Then count the **different** marks values that are bigger than `mine`, not the students. With marks only `0` to `100`, a small array of `101` booleans does it.
- "There are `10^5` students and `10^5` queries." Sort the marks once, then find the first position with a faster search. You will meet both tools in the next stage.
- "Also print how many students share this rank." Count `marks == mine` in the same scan.

**Reflection links a new idea to an old one: a query is two loops you already know, a linear search that returns `-1` when nothing matches, and a count with a strict `>`; the record just keeps the key, the name and the marks of one student together.**
