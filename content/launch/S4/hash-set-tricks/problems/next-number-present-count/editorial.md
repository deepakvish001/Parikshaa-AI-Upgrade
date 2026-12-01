## Problem

**Given `n` room numbers, one per student, with repeats allowed, count the students `i` for which some student lives in room `a[i] + 1`.**

```
Input:
8
5 2 6 2 9 3 5 12

Output:
4
```

The rooms that are taken are 2, 3, 5, 6, 9 and 12. The 2 students in room 5 both count, because room 6 is taken. The 2 students in room 2 both count, because room 3 is taken. The students in rooms 6, 9, 3 and 12 do not count: rooms 7, 10, 4 and 13 are empty. That is 2 + 2 = 4 students.

## Understand The Problem

Let's not jump to code. This problem is short, and short problems hide their traps in single words. Here the words are "students" and "some".

We go through the students one by one. Student `i` lives in room `a[i]`. We ask 1 question about that student: **is room `a[i] + 1` taken by at least one student?** If yes, we add 1 to the answer. The answer is the number of yes.

What that means in detail:

- **We count students, not rooms.** If 3 students share room 10 and room 11 is taken, all 3 count. Repeats in the list are counted again.
- **The neighbour only has to exist.** If room 11 has 5 students, a student in room 10 still adds exactly 1, not 5.
- **Only `+ 1`, not `- 1`.** A student in room 11 does not count because room 10 is taken. Only the next number matters.
- **A student is not their own neighbour.** Room `a[i] + 1` is a different number from `a[i]`, so a room full of students with the same number adds nothing by itself.

The shape of the program:

```
read the n rooms -> for every student i: is room a[i] + 1 taken? -> print how many said yes
```

> **Note:** In "count the elements such that..." problems, ask early whether equal elements are counted once or every time. The wording decides it, and it changes which loop you write. Here the question is about students, so every copy counts.

### Questions about the input

- How many students? **From 1 to 10^5.**
- Are the rooms sorted? **No.** Any order.
- Can rooms repeat? **Yes.** Many students can share a room.
- How big is a room number? **From 1 to 10^9.** Too big for an array with 1 box per room.
- Does `a[i] + 1` overflow? **No.** It is at most 10^9 + 1, below the `int` limit of about 2.1 · 10^9.

### Questions about the output

- What do we print? **One integer, the number of students who have a neighbour.**
- Can it be 0? **Yes,** when no room has its next room taken, for example when all rooms are even.
- How large can it be? **At most `n - 1`.** The students in the largest room can never count, since nobody lives above them, and there is at least 1 such student.

Short questions, but the third one about inputs and the first about outputs already shape the loop: repeats exist, and each one counts.

A tiny table makes the rule concrete. Take the rooms `4 4 5 7`:

- the 2 students in room 4 ask about room 5: taken, so each adds 1;
- the student in room 5 asks about room 6: empty, adds 0;
- the student in room 7 asks about room 8: empty, adds 0.

The answer is 2, and both 1s come from the same room.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `5 2 6 2 9 3 5 12` → `4`.

**Why this example?** It has 2 rooms with 2 students each, and both pairs count. A program that counts each room once gives 2. Some rooms have no neighbour, and the order is mixed.

**Example 2:** `1 1 1 1` → `0`.

**Why this example?** 4 students in the same room. Nobody is in room 2, so nobody counts. It checks that a room is not treated as its own neighbour, and that 0 is a possible answer.

**Example 3:** `11 10 10 12 10 13 11` → `6`.

**Why this example?** Rooms 10, 11, 12, 13 are all taken. The 3 students in room 10, the 2 in room 11 and the 1 in room 12 count: 6. Only the student in room 13 does not. After sorting, `10 10 10 11 11 12 13`, only 1 copy of 10 sits right next to 11, which traps the "compare with the next sorted entry" idea.

Let's start from index 0 on Example 1, asking about room `a[i] + 1` each time:

- `i = 0`, room 5: is room 6 taken? Yes. Count 1.
- `i = 1`, room 2: is room 3 taken? Yes. Count 2.
- `i = 2`, room 6: is room 7 taken? No.
- `i = 3`, room 2: room 3? Yes. Count 3.
- `i = 4`, room 9: room 10? No.
- `i = 5`, room 3: room 4? No.
- `i = 6`, room 5: room 6? Yes. Count 4.
- `i = 7`, room 12: room 13? No.

The answer is 4.

Observations:

- **Every question is "is this number in the list?"** The list never changes, so we can prepare it once and ask fast.
- **The question for student `i` depends only on `a[i]`.** 2 students in the same room get the same answer. That is why each copy adds the same amount.
- **We need `n` answers,** 1 per student. Each answer must be O(1) or O(log n), not O(n).

### Brute force

The plain way: for every student `i`, scan the whole list for a room equal to `a[i] + 1`, and stop at the first match.

```
count = 0
for i = 0 to n - 1:
    for j = 0 to n - 1:
        if a[j] == a[i] + 1:
            count = count + 1
            break
print count
```

It is clearly correct: the inner loop finds a neighbour if one exists, and adds exactly 1 because of the `break`.

How slow is it? The `break` helps only when a neighbour exists. When it does not, the inner loop runs all `n` steps. If no student has a neighbour, for example when every room is even, the work is `n · n`. For `n = 10^5` that is **10^10 comparisons**. Even fast code needs many seconds. Our tests include exactly that case, a list of 10^5 even rooms, where the answer is 0 and every inner loop runs to the end. When most students do have a neighbour, the `break` makes the brute force much faster, which is why a slow solution can pass small or friendly tests and still fail the hard ones. A test is only a good speed test if it forces the worst case.

### Optimal

The inner loop answers "is `a[i] + 1` in the list?" by scanning. A **hash set** answers the same question in O(1) on average. So:

1. Put every room into a set `have`. Repeats collapse into 1 entry, which is fine: the set is only for asking "is it taken?".
2. Loop over the **list** `a`, not the set, and for each `a[i]` check whether `a[i] + 1` is in `have`.

```
have = set of all a[i]
count = 0
for i = 0 to n - 1:
    if (a[i] + 1) is in have: count = count + 1
print count
```

Let's walk Example 3 with the set `{10, 11, 12, 13}`:

- room 11: is 12 in the set? Yes. Count 1.
- room 10: is 11 in the set? Yes. Count 2.
- room 10: yes. Count 3.
- room 12: is 13 in the set? Yes. Count 4.
- room 10: yes. Count 5.
- room 13: is 14 in the set? No.
- room 11: is 12 in the set? Yes. Count 6.

We print 6, as expected.

There is a second correct way, and it is worth seeing because it repairs the most common mistake instead of avoiding it. Count how many students live in each room with a map, `cnt`. Then loop over the **different** rooms `x`, and when `x + 1` is taken, add `cnt[x]`, the number of students in room `x`. On Example 3 the map is `10 → 3, 11 → 2, 12 → 1, 13 → 1`. Rooms 10, 11 and 12 have a taken next room, so we add 3 + 2 + 1 = 6. Same answer. This version asks 1 question per room instead of 1 per student, which is faster when many students share rooms, but it needs a map instead of a set. Both are O(n) on average; the set version is shorter, so the references use it.

**Why is it correct?** The set holds exactly the rooms that are taken, because every student's room was inserted. So "`a[i] + 1` is in the set" is true exactly when some student lives in room `a[i] + 1`. We ask it once for every student and add 1 for each yes, which is the definition of the answer.

Now the tempting wrong turns. Each of them is a small change that feels harmless.

The first: **loop over the set instead of the list**. In `longest-consecutive-roll-numbers` we looped over the set on purpose, to skip repeats. Here that habit hurts. On Example 1 the set is `{2, 3, 5, 6, 9, 12}`; rooms 2 and 5 have a neighbour, so the loop counts 2. **But this gives the wrong answer!** The answer is 4, because rooms 2 and 5 each hold 2 students. The lesson: the set is the tool for asking; what you loop over is decided by what you count. Here we count students, so we loop over the list.

The second: **sort, then look at the next entry**. After sorting Example 3 we get `10 10 10 11 11 12 13`. Checking `a[i + 1] == a[i] + 1` finds 10→11, 11→12 and 12→13: 3. The first two copies of 10 have another 10 after them, not an 11, so they are missed. Sorting can work, but then the right question is "does `a[i] + 1` appear anywhere later?", which needs a binary search, not a look at the neighbour. That is what our C program does.

The third: **count the neighbours instead of asking whether one exists**. A learner who keeps a count map writes `answer += cnt[a[i] + 1]`. On Example 3 the 3 students in room 10 each see 2 students in room 11 and add 2, so the total is too large. The statement asks "is someone there?", a yes or no, so each student adds at most 1.

> **Note:** A set and a count map look alike but answer different questions. A set answers "is it there?". A map answers "how many are there?". Pick the one whose answer is exactly what the statement asks, and the loop body becomes 1 line.

**C++: `unordered_set<int>`, loop over the list.**

```cpp
unordered_set<int> have;
have.reserve(2 * n);
for (int v : a) have.insert(v);
int count = 0;
for (int i = 0; i < n; i++)
    if (have.count(a[i] + 1)) count++;
cout << count << "\n";
```

`reserve(2 * n)` prepares enough buckets once. `a[i] + 1` is at most 10^9 + 1, so `int` is enough. The count is at most `n - 1`, also an `int`.

**Java: `HashSet<Integer>`, the same loop.**

```java
HashSet<Integer> have = new HashSet<>(2 * n);
for (int v : a) have.add(v);
int count = 0;
for (int i = 0; i < n; i++)
    if (have.contains(a[i] + 1)) count++;
System.out.println(count);
```

We keep the rooms in an `int[] a` as well as in the set, because the loop needs every student, repeats included, and the set has lost the repeats.

## Writing The Solution

The sanity checks:

- Does the loop go over the **list**, so every student counts?
- Is the question `a[i] + 1`, not `a[i] - 1`?
- Does each student add at most 1?
- Is the set built from all rooms before the loop starts asking?
- Is there no overflow in `a[i] + 1`? (Up to 10^9 + 1 fits in an `int`.)

[[code-tabs]]

Python, C++, Java and JavaScript build a hash set, then loop over the list. The C program has no hash set, so it sorts a copy of the rooms and answers each question with a binary search: O(n log n) in total, still fast. The references also count, in `alone`, the students with an empty next room, only so the dry run can show both kinds; `count + alone` is always `n`.

## Testing / Reflection

Let's run the code on Example 1 and watch each student ask 1 question of the set.

[[visual:next-room-dry-run]]

8 students ask, 4 get a yes. The 2 students in room 5 and the 2 in room 2 all count. The other 4 students, in rooms 6, 9, 3 and 12, add 1 each to `alone`, so `count + alone = 8 = n`. That small identity is a handy self-check when you debug: every student must land in exactly 1 of the 2 counters.

**Time complexity:** O(n) on average: `n` inserts to build the set and `n` lookups in the loop. The C version is O(n log n) because of the sort and the binary searches.

**Space complexity:** O(n) for the set.

Interesting observations:

- **The set is the question, the list is the loop.** We build the set from the list, but we still loop over the list.
- **Repeats can mean opposite things.** In `longest-consecutive-roll-numbers` repeats had to be ignored; here each one counts. The statement decides, not the data structure.
- **Yes or no, not how many.** A count map would answer a question nobody asked.
- **Sorting is a fine second road,** as long as the check after sorting is a real search, not a look at the next entry.
- **The answer is always below `n`,** because the students in the highest room never have a neighbour.

How we tested it:

- The brute force checked every small test.
- Lists with rooms shared by many students catch the loop over the set, which counts each room once.
- Lists where a room has several copies next to its `+ 1` room catch the "next sorted entry" check.
- 10^5 even rooms give the answer 0 and make the nested scan do 10^10 comparisons.
- Rooms near 10^9, including 10^9 itself, check the top of the range.
- All students in 1 room, and all rooms different, cover the edges.

Common mistakes:

- Looping over the set and losing the repeats.
- Comparing only with the next element after sorting.
- Adding the number of students next door instead of 1.
- Checking `a[i] - 1` instead of `a[i] + 1`.
- Scanning the whole list for every student.

Related problems in this chapter: `longest-consecutive-roll-numbers` (the same "is `x + 1` there?" check, used to walk along runs), `run-after-one-new-card` (joining runs across a gap of 1 missing number), and `distinct-value-pairs-target` (another count where repeats need care).

Interview follow-ups:

- **What if each student counts once for every neighbour, so a student in room 10 adds the number of students in room 11?** Then use a count map and add `cnt[a[i] + 1]`. The total can reach about `n^2 / 4`, so it needs a 64-bit integer.
- **What if both sides count, `a[i] - 1` or `a[i] + 1`?** Ask both questions of the same set and add 1 if either is yes.
- **What if the rooms change, with students moving in and out, and the count must stay up to date?** Keep a count map of rooms. When the first student moves into room `r`, all students of room `r - 1` gain a neighbour; when the last one leaves, they lose it. Each move is O(1).
- **What if room numbers are at most 10^6?** A boolean array of size 10^6 + 2 replaces the set and is faster.
- **What if the step is `k` instead of 1?** Check `a[i] + k` instead; the rest is the same.
- **What if you must print which students count, in input order?** Keep the same loop and print `i + 1` on every yes. The set does not need to change; only the output does.

**Revision card:** build a hash set of all values; loop over the list (repeats included); add 1 when `a[i] + 1` is in the set; O(n) on average. Loop over the set only when repeats must not count.

**Decide first what you are counting, then let the set answer the yes-or-no question and let the list decide how many times you ask it.**
