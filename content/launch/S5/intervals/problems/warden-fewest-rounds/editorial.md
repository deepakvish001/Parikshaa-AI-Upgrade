## Problem

**Each student is in the study hall during the closed interval `[l, r]`. A round at minute `x` signs every student with `l ≤ x ≤ r`. Print the fewest rounds that sign every student.**

```text
Input        Output
2            3
5            2
2 6
1 3
8 10
5 9
4 4
3
1 5
2 3
4 6
```

On the first evening rounds at minutes 3, 4 and 9 sign everyone: minute 3 catches `1 3` and `2 6`, minute 4 catches `4 4`, minute 9 catches `5 9` and `8 10`. Two rounds are not enough, because `1 3`, `4 4` and `8 10` have no minute in common, pairwise. On the second evening rounds at 3 and 6 are enough.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In this problem ask: "is a student who arrives exactly at the minute of the round signed?" The statement says yes: both ends are included. That one answer decides a `<` or a `<=` in your code.

Let's break the statement into its **key parts**:

- Each student is a **closed** interval `[l, r]`: minute `l` and minute `r` both count.
- A **round** is one minute `x`. It signs **every** student present at `x`.
- We choose the minutes of the rounds; we want **as few rounds as possible**.
- Every student must be signed **at least once**. Being signed twice is fine.
- We print **one number** per evening: the count, not the minutes.

Before any logic, let's write the shape of the function we will fill in:

```python
def fewest_rounds(students):
    # students: a list of (l, r), in any order; both ends included
    # return: the fewest minutes x such that every student has l <= x <= r for some x
    ...
```

We don't know the inside yet. But we know it takes one evening and returns one count.

### Questions about the input

- Can an evening have no students? **No**, `n ≥ 1`.
- Can `l` equal `r`? **Yes**, a student can stay for one single minute.
- Are the students sorted? **No.**
- Can two students have the same stay? **Yes.**
- How big are the minutes? **From 1 up to `10^9`.**
- How many students? **Up to `3 · 10^4` over all evenings.**

### Questions about the output

- Can the answer be 0? **No**, there is at least one student.
- Can the answer be `n`? **Yes**, when no two stays share a minute.
- Is the answer unique? The **count** is unique; the minutes of the rounds are not, which is why we print only the count.

> **Note:** Watch the word "fewest". A problem that asks for a minimum count over all possible choices sounds like it needs a search over choices. Before writing a search, always ask whether some simple rule makes the best choice at every step. That is the idea of a **greedy** method.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 student:  3 7          ->  1
```

**Why this example?** It is the smallest case. Any minute from 3 to 7 works, so one round is enough.

```text
2 students:  1 3 | 3 5    ->  1
```

**Why this example?** The stays share exactly one minute, minute 3, because both ends are included. One round at 3 signs both. Code that treats the ends as open would answer 2.

```text
3 students:  1 10 | 2 3 | 8 9    ->  2
```

**Why this example?** One long stay covers both short ones, but the short ones have no minute in common. The long stay does not decide anything; the **short** stays do. Any method that lets the long stay choose the minute will go wrong here.

We will use the first sample for the hand run: it has a one-minute stay, stays that overlap in a chain, and three stays that need separate rounds.

Some observations:

- A round can always be moved to the **right**, up to the end of some stay, without losing a student it signs, as long as it does not pass the smallest `r` among the students it signs.
- So we may assume every round happens at some student's `r`.
- The student who **leaves first** is the most urgent one: if nobody goes before their `r`, they are lost.

### Brute force

Let's start from index 0 and think the slow way. By the observation above, there is a best answer where each round is at some `l` or `r` of a student. So there are at most `2n` useful minutes. We can try all sets of 1 minute, then all sets of 2 minutes, and so on, and stop at the first set that signs everybody.

For the first evening the useful minutes are `1, 2, 3, 4, 5, 6, 8, 9, 10`. No single minute signs all 5 students. No pair does either: `1 3` needs a minute from 1 to 3, `4 4` needs minute 4, and `8 10` needs a minute from 8 to 10, and these three ranges do not meet. The set `{3, 4, 9}` works, so the answer is 3.

```python
cand = sorted(set(all l and all r))
for k in 1, 2, 3, ...:
    for each set of k minutes from cand:
        if every student has some minute in the set inside [l, r]:
            return k
```

It is correct, and it is a good checker for tiny tests. But the number of sets of `k` minutes out of `2n` grows explosively. With 30 students and an answer of 10 it would already be about `3 · 10^13` sets. We need something much smarter.

What are the faster boxes we could aim for?

- `O(n log n)`: **sorting**, and then one pass.
- `O(n)`: one pass, but the students come unsorted, so we will probably need the sort.

Let's look for a rule that lets one pass decide every round.

### Optimal

Look at the student who **leaves first**, the one with the smallest `r`. Some round must sign them, so some round happens at a minute `x ≤ r`. Where should the first round be?

Put it **as late as possible**: at minute `r` itself. Any round at an earlier minute `x < r` signs a set of students that are present at `x`; every one of them is still present at `r`, because they all arrived by `x` (so `l ≤ x < r`) and no one leaves before `r` (it is the smallest end). So moving the round to `r` loses nobody and may catch more students who arrive between `x` and `r`. This is the **exchange argument**: any best answer can be changed into one where the first round is at the smallest end, and it is still a best answer.

Now everyone with `l ≤ r` is signed by that round. Forget them, and repeat the same rule with the students who are left. In code this becomes a single pass:

1. Sort the students by `r`.
2. Keep `last`, the minute of the latest round (0 at the start: no round yet).
3. For each student: if `l ≤ last`, they were present at the latest round, so they are signed. Otherwise make a new round at their `r`: `last = r`, and count it.

Why is checking only the **latest** round enough? A student we look at has `r ≥ last`, because we go in order of `r`. If they were present at an earlier round at minute `x < last`, then `l ≤ x < last`, so `l ≤ last` holds too, and since `last ≤ r`, they are present at `last` as well. So "present at some round" is the same as "present at the latest round".

Let's run it by hand from index 0. Sorted by `r`, the first evening is `1 3 | 4 4 | 2 6 | 5 9 | 8 10`:

```text
student   test (l <= last?)   action              last  rounds
1 3       1 <= 0? no          round at 3          3     1
4 4       4 <= 3? no          round at 4          4     2
2 6       2 <= 4? yes         seen at minute 4    4     2
5 9       5 <= 4? no          round at 9          9     3
8 10      8 <= 9? yes         seen at minute 9    9     3
```

Three rounds: at 3, 4 and 9. Notice the third row. The student `2 6` was present at minutes 3 and 4. We only check the latest round, minute 4, and that is enough.

The second evening, sorted by `r`, is `2 3 | 1 5 | 4 6`:

```text
student   test (l <= last?)   action              last  rounds
2 3       2 <= 0? no          round at 3          3     1
1 5       1 <= 3? yes         seen at minute 3    3     1
4 6       4 <= 3? no          round at 6          6     2
```

Two rounds.

```python
def fewest_rounds(students):
    students.sort(key=lambda s: s[1])
    last = 0
    rounds = 0
    for l, r in students:
        if l <= last:
            continue
        last = r
        rounds += 1
    return rounds
```

> **Note:** The test is `l <= last` because the ends are **closed**. A student who arrives at minute 3 is in the hall at minute 3, so the round at minute 3 signs them. If the stays were half-open `[l, r)`, the student would have to arrive strictly before the round, and the round itself would have to be at `r - 1`. Always re-read which ends count before you copy a greedy from another problem.

Now let's look at some wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: sort by `l`, not by `r`.** Sorting by the start is the habit from merging. Try it on the third example, `1 10 | 2 3 | 8 9`. Sorted by `l`, the first student is `1 10`, so the first round goes to minute 10. Then `2 3` has `2 <= 10` and is marked as seen, but at minute 10 that student left long ago. The code answers 1; the truth is 2. **Lesson: the student who leaves first sets the deadline, so sort by the end.**

**Wrong turn 2: `l < last` instead of `l <= last`.** On the example `1 3 | 3 5` it makes a round at 3 for the first student and then thinks `3 < 3` is false, so the second student needs a new round. The answer becomes 2, but one round at minute 3 signs both. **Lesson: with closed ends, "arrives exactly at the round" counts as present.**

**Wrong turn 3: count the groups of overlapping stays.** It feels close: "students who overlap can share a round". But overlap is not a chain property. In the first evening, `1 3`, `2 6`, `5 9` and `8 10` form one chain of overlaps, and `4 4` joins it too, so this method answers 1. No single minute is inside both `1 3` and `8 10`. **Lesson: "each neighbour overlaps the next" is weaker than "all of them share a minute".**

**Wrong turn 4: put the round in the middle of the first stay.** Some learners pick `(l + r) / 2` to be "safe". It is not safe; it is early. Every minute before `r` can only lose students who would arrive later. **Lesson: in greedy-by-end problems, the best moment is the latest moment that still works.**

There is a second, very short way to see that the greedy cannot be beaten. Look at the students who **started** a round: `1 3`, `4 4` and `5 9` in the first evening. Each of them arrived after the round before, so no two of them share a minute: `1 3` ends at 3, `4 4` starts at 4, and `5 9` starts after minute 4. Students who share no minute can never be signed by the same round. So **any** plan needs at least one round per such student, which is 3. The greedy uses exactly 3. A count that is both reachable and a lower bound is the minimum.

This two-sided check, "I found a plan with `k`, and I found `k` students that force `k`", is a good habit for every minimum problem. It turns "I think it is optimal" into "it is optimal".

Let's recap what we found:

1. The student who leaves first must be signed by some round; the best place for it is their `r`.
2. Sort by `r`; keep only the latest round `last`; a student with `l <= last` is already signed.
3. The exchange argument shows this greedy is optimal, and the pass is `O(n)` after an `O(n log n)` sort.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we sort by `r`, the end? **Yes.**
- Is the test `l <= last`, for closed ends? **Yes.**
- Does `last` start below every `l`? **Yes**, at 0, and every `l` is at least 1.
- Do we set `last = r` (the student's end) and count the round? **Yes.**
- Does a tie in `r` need care? **No**: among students with the same `r`, the first makes the round at `r`, and the others have `l ≤ r = last`, so they are signed.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one student in order of `r`: either they were in the hall at the latest round, or a new round happens at their `r`.

[[visual:warden-dry-run]]

### What is the time complexity?

The sort costs `O(n log n)` and the pass is `O(n)`. So the time complexity is `O(n log n)` per evening, `O(N log N)` over the input with `N ≤ 3 · 10^4` students in total.

### What is the space complexity?

Two variables besides the list: `O(1)` extra space (plus what the sort uses inside).

### Interesting observations

- The answer is also the **largest number of stays that are pairwise disjoint**. The greedy finds both at once: each student that starts a round is disjoint from the previous round-starter. So the greedy proves its own answer is the best.
- The same pass, with the same sort by end, answers "how many talks can one person attend without any clash", the classic interval scheduling question. Only the test and the story change.
- Sorting by start is right for merging and wrong here. Which end to sort by depends on **what decides** the next step: in merging the next start decides, here the next end decides.
- The brute force needed the fact that rounds can sit at endpoints. The greedy uses a sharper version: rounds can sit at **right** endpoints.

### Common mistakes

- Sorting by `l`: a long early stay sets the round too late.
- `l < last`: a student who arrives exactly at the minute of the round gets an extra round of their own.
- Counting chains of overlaps instead of rounds.
- Starting `last` at a value that some `l` can equal (like 1): the first student would look signed already.
- Using a round in the middle of a stay instead of at its end.

### Edge cases our tests check

One student; one-minute stays (`l = r`); stays that share exactly one end minute; long stays with short stays inside them (where sorting by start fails); chains of overlaps that need many rounds; stays at the very edges, minute 1 and minute `10^9`; and `3 · 10^4` students in one evening.

> **Note:** Greedy methods feel like guesses until you prove them. The exchange argument is the standard proof: take any best answer, move its first choice to where the greedy would put it, and show nothing breaks. Practise saying it out loud; interviewers often ask "why does this greedy work?".

### Interview follow-ups

- "Print the minutes of the rounds too." Collect each `last = r` in a list as you make the round.
- "The stays are half-open `[l, r)`." The latest minute that still catches a student is `r - 1`, so set `last = r - 1` and keep the test `l <= last`.
- "Each round can sign at most `c` students." Now the greedy is not enough; that is a harder problem.
- "The warden can be at the hall only at minutes from a given list." Then a round at `r` may be impossible; take the latest allowed minute that is at most `r` and at least `l`, found by binary search in the sorted list of allowed minutes. If there is none, that student cannot be signed.
- Related problems in this chapter: `cricket-nets-fewest-cancels` (the same sort by end, but now we keep the most sessions), `mess-stove-total-minutes` (merging, where sorting by start is right) and `badminton-both-free-slots` (two clean lists, common time).

**Reflection links a new idea to an old one: this is the "choose the most urgent first" greedy you met with deadlines; here the deadline is the minute a student leaves, and the exchange argument proves the choice.**
