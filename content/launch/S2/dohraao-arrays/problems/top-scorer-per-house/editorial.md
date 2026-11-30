## Problem

**We get `n` students, each a record "name house points", and `h` houses. For every house from 1 to `h` we must print the name and the points of its top scorer, the first one in the register on a tie, or `NONE` if the house has nobody.**

```text
Input              Output
7 4                Isha 60
Kabir 2 45         Dev 72
Isha 1 60          NONE
Dev 2 72           Tara 60
Tara 4 60
Neel 1 60
Ritu 2 72
Om 4 15
```

House 1 has Isha and Neel with 60 each, and Isha comes first. House 2 has Dev and Ritu tied at 72, and Dev comes first. House 3 has nobody, so it prints `NONE`. House 4 has Tara 60 and Om 15.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is the last problem of the revision set, and it needs **two** tools at once. That is what makes it an L1 problem. When a statement has several small rules, write each rule down before you choose a tool; every rule you skip comes back as a wrong answer.

Let's break the statement into its **key parts**:

- We get `n` **students**. Each one has **three fields**: a name (text), a house (a small number) and points (a number). These belong together, so each student is **one record**.
- There are `h` **houses**, numbered **1 to `h`**. The output has **exactly `h` lines**, one per house, in house order. This is important: the number of lines does not depend on how many students there are.
- For each house we want the student with the **most points**. We print the **name and the points**, not the index and not the house.
- On a **tie** inside a house, the student who comes **first in the register** wins.
- A house can be **empty**. Then its line is `NONE`.
- A student with **0 points** is still a real student. If they are alone in their house, they are its top scorer.

The starter gives only the skeleton, so let's write the shape of the whole program first:

```cpp
struct Student {
    string name;
    int house;
    int points;
};

vector<int> topPerHouse(const vector<Student>& cls, int h) {
    // for each house k, the index of its top student, or -1 if it has none
}

int main() {
    // read n and h, read n records into cls
    // best = topPerHouse(cls, h)
    // for k = 1 .. h: print the record at best[k], or NONE
    return 0;
}
```

We don't know the inside of `topPerHouse` yet. But we already know two things. It returns **indexes**, not names, because an index points to the whole record and lets us print any field we want later. And it needs a way to say "this house has nobody", which an index from `0` to `n - 1` cannot say. So we will use `-1`.

### Questions about the students

- Can the list be empty? **No**. `n` is at least 1.
- How many students? **Up to 2·10^5.**
- Can two students have the same name? **Yes**. So we can never find a student by name; we must keep their **index**.
- Are the students sorted by house or by points? **No**. Any order. This is a revision set before sorting, and we will not need it.

### Questions about the houses

- How many houses? **Up to 1000.** A small number.
- Can a house be empty? **Yes**. Even all houses but one can be empty.
- Is every house number from 1 to `h`? **Yes**. So it can be used directly as a box number.

### Questions about the points

- Range? **0 to 10^4.** An `int` is enough; we only compare, we never add.
- Can points be 0? **Yes**. This kills one tempting idea: "start the best points at 0 and use `>`". A house where everyone has 0 would never get a top scorer.

> **Note:** "Can a value be zero?" and "Can a group be empty?" are two of the most useful questions in all of programming. Here the two answers together decide the start value of our boxes: `0` is a real score, so "nobody yet" must be something no student can have, like `-1` for an index.

### Questions about the output

- Exactly `h` lines? **Yes**, one per house, from house 1 to house `h`.
- What is on a line? **Name, a space, points**, or the word `NONE`.
- Is there always some line that is not `NONE`? **Yes**, because `n ≥ 1`, but we do not need that fact.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7 4
Kabir 2 45
Isha 1 60
Dev 2 72
Tara 4 60
Neel 1 60
Ritu 2 72
Om 4 15            ->  Isha 60 / Dev 72 / NONE / Tara 60
```

**Why this example?** It has a tie in house 1 (60 and 60), a tie for the top in house 2 after a weaker first student (45, then 72 and 72), an empty house in the middle (3), and a house where the first student is already the top (4). The students of different houses are mixed together, as in a real register.

```text
3 3
Asha 3 0
Bina 3 0
Chirag 1 5         ->  Chirag 5 / NONE / Asha 0
```

**Why this example?** House 3 has only 0 points, and its top is Asha. Code that starts its best points at 0 and asks "more than 0?" never picks anyone in house 3.

```text
4 2
Top 1 100
Low 2 1
Mid 1 50
Mid 2 50           ->  Top 100 / Mid 50
```

**Why this example?** The best student of the whole school is in house 1. House 2 must not "borrow" him: its own top is the second `Mid`, with 50. This also shows why names cannot be used to find a student: there are two `Mid`s, in different houses.

```text
1 5
Solo 3 7           ->  NONE / NONE / Solo 7 / NONE / NONE
```

**Why this example?** Most houses are empty. The output still has five lines, and four of them are `NONE`.

We will use the first example for our hand run. Seven students and four houses give every rule at least once, and it still fits in our head.

Some observations:

- The answer for one house depends only on the students of **that** house. The houses do not talk to each other.
- Inside one house, this is the **max with its index** pattern from the traversal chapter, with a strict `>` so that the first stays on a tie.
- House numbers are small, from 1 to `h`. A small number that names a group points to a **box per group**, just like a count array has a box per value.
- We need at least `O(n)` time, because the last student in the register could be the top of their house.

### Brute force

The most direct idea: handle one house at a time. For house `k`, walk the whole register and find the highest points among the students of house `k`. Then walk it again and stop at the **first** student of house `k` who has those points. If house `k` never appeared, print `NONE`.

```python
for k in range(1, h + 1):
    top = -1
    for name, house, pts in students:
        if house == k and pts > top:
            top = pts
    if top == -1:
        print("NONE")
        continue
    for name, house, pts in students:
        if house == k and pts == top:
            print(name, pts)
            break
```

Let's check it on house 2 of the first example, starting from index 0. First walk: Kabir 45 is in house 2, so `top = 45`. Isha is not. Dev 72 is in house 2 and `72 > 45`, so `top = 72`. Tara is not. Neel is not. Ritu 72 is in house 2, but `72 > 72` is false. Om is not. So `top = 72`. Second walk: Kabir has 45, not 72. Isha is not in house 2. Dev has 72: print `Dev 72` and stop. Correct, and the tie went to Dev.

Notice that `top` starts at `-1`, not `0`. That is why Asha with 0 points still counts in the second example. The "nobody" value has to be below every real score.

This is correct. But count the work: two walks over all `n` students for **each** of the `h` houses. That is `2 · n · h` steps, and at the limits `2 · 2·10^5 · 1000 = 4·10^8`. Python cannot do that in 3 seconds. Worse, almost every step is wasted: in each walk, most students belong to some other house and are only looked at to be skipped.

What makes it slow? The house loop is **outside** the student loop, so every student is read `2h` times. Let's turn it around: read each student **once**, and let the student update **their own house**.

### Optimal

We keep one box per house: `best[k]` is the **index** of the top student of house `k` seen so far, or `-1` while house `k` has nobody. The array has `h + 1` boxes so that house `k` can use box `k` directly; box 0 is never used.

Then one walk over the students. For student `i` in house `k`:

1. If `best[k] == -1`, this is the first student of house `k`: `best[k] = i`.
2. Otherwise, if `points[i] > points[best[k]]`, student `i` beats the top so far: `best[k] = i`.
3. Otherwise nothing changes. In particular, on a **tie** the earlier student stays.

After the walk, one line per house: if `best[k] == -1` print `NONE`, else print the name and the points of the record at index `best[k]`.

The records make this clean. `best[k]` is just an index, and `cls[best[k]]` gives us the whole student: name, house and points together. We never keep three separate "best name", "best points" and "best house" arrays that could get out of step.

```python
def top_per_house(cls, h):
    best = [-1] * (h + 1)
    for i in range(len(cls)):
        house = cls[i].house
        pts = cls[i].points
        if best[house] == -1 or pts > cls[best[house]].points:
            best[house] = i
    return best
```

The order inside the `if` matters. `best[house] == -1` is checked **first**, and `or` stops as soon as it is true, so we never read `cls[-1]`. In Python `cls[-1]` would quietly give the last student; in C++ it is reading outside the vector. Both are bugs, and the order of the two tests avoids them.

Let's run it by hand on the first example, starting from index 0. At the start `best = [-1, -1, -1, -1, -1]` for boxes 0 to 4.

- `i = 0`, Kabir, house 2, 45: `best[2] == -1`, so `best[2] = 0`.
- `i = 1`, Isha, house 1, 60: `best[1] == -1`, so `best[1] = 1`.
- `i = 2`, Dev, house 2, 72: `best[2] = 0`, and `72 > 45` (Kabir), so `best[2] = 2`.
- `i = 3`, Tara, house 4, 60: `best[4] == -1`, so `best[4] = 3`.
- `i = 4`, Neel, house 1, 60: `best[1] = 1`, and `60 > 60` (Isha) is false. No change.
- `i = 5`, Ritu, house 2, 72: `best[2] = 2`, and `72 > 72` (Dev) is false. No change.
- `i = 6`, Om, house 4, 15: `best[4] = 3`, and `15 > 60` (Tara) is false. No change.

Now `best = [-1, 1, 2, -1, 3]`. House 1: index 1, Isha 60. House 2: index 2, Dev 72. House 3: `-1`, `NONE`. House 4: index 3, Tara 60. That is the expected output.

Let's also check the other examples quickly. Second example: Asha (index 0) fills `best[3]` because the box was `-1`; Bina's `0 > 0` is false; Chirag fills `best[1]`. Box 2 stays `-1`. Output `Chirag 5`, `NONE`, `Asha 0`. Third example: Top fills `best[1]`, Low fills `best[2]`, the first `Mid` loses to Top in house 1, and the second `Mid` beats Low in house 2 (`50 > 1`). Output `Top 100`, `Mid 50`. The two houses never touched each other's boxes.

> **Note:** Running your plan on every example, not just the one you picked, takes a minute and catches most bugs before they exist. It also helps memory: explaining a solution to yourself twice, on different inputs, is one of the surest ways to remember it for the next test.

#### Three wrong turns

Each of these is a real habit, so let's see exactly what it breaks.

- **`>=` instead of `>`.** With `>=`, Neel's `60 >= 60` takes house 1 from Isha, and Ritu's `72 >= 72` takes house 2 from Dev. The output becomes `Neel 60`, `Ritu 72`, `NONE`, `Tara 60`. **Lesson: strict `>` keeps the first; `>=` keeps the last.**
- **Forgetting `NONE`.** A common version keeps two arrays, best name starting at `""` and best points starting at `-1`, and prints both for every house. The code looks tidy, and every full house is right. But house 3 prints its starting values: an empty name, a space and `-1`. **Lesson: a group that can be empty needs its own branch in the output, and the start value is a marker, not an answer.**
- **One best for all houses.** Another version loops over the houses outside and the students inside (like the brute force), but declares `best` **once**, before the house loop. House 1 ends with Isha. House 2 starts from Isha's 60, finds Dev's 72, and is right by luck. House 3 has no students, but `best` is still Dev, so it prints `Dev 72` instead of `NONE`. House 4: Tara's 60 does not beat Dev's 72, so it prints `Dev 72` again, a student from another house. **Lesson: one answer per group means one box per group. Anything that belongs to one group must start fresh for that group.**

#### Why an index and not a copy?

We could keep a copy of the best record in each box instead of an index. That works too, but the index is smaller and has a built-in "nobody" value, `-1`. In Java, an array of `Student` would start full of `null` for the same job, and reading `.points` from `null` is a crash. An `int` array with `-1` makes the empty case visible in one comparison.

#### Recap

1. Each student is a record: `struct Student` in C++, a `static class` with a constructor in Java.
2. One box per house, `best[1..h]`, all `-1` at the start.
3. One walk: `best[k] == -1 || points[i] > points[best[k]]` → `best[k] = i`. Check `-1` first.
4. One line per house: `NONE` for `-1`, else the record's name and points.

As pseudocode:

```text
best[0..h] = -1
for i = 0 .. n-1:
    k = cls[i].house
    if best[k] == -1 or cls[i].points > cls[best[k]].points:
        best[k] = i
for k = 1 .. h:
    print NONE if best[k] == -1 else cls[best[k]].name, cls[best[k]].points
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is each student read into **one record**, with the name as text? Yes.
- Does `best` have `h + 1` boxes, so box `h` exists? Yes.
- Does every box start at `-1`, not `0`? Yes. Index 0 is a real student.
- Is `best[k] == -1` tested **before** `cls[best[k]]` is read? Yes, it comes first in the `||`.
- Is the comparison a strict `>`? Yes.
- Are there exactly `h` output lines, `NONE` for empty houses? Yes.
- Is the output built once and printed at the end, so `2·10^5` records stay fast? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each student is checked against the box of their own house, and then each house prints its line.

[[visual:house-top-dry-run]]

### What is the time complexity?

The walk does `O(1)` work per student, and the output does `O(1)` work per house, so the time complexity is `O(n + h)`. Reading the input is also `O(n)`. The brute force was `O(n · h)`.

### What is the space complexity?

`O(n)` for the records and `O(h)` for the boxes. We need the records because a house's top can be anyone, and we print their name at the end.

### Interesting observations

- The brute force had the group loop outside and read every student `2h` times. Turning the loops around (each student visits their own group) gave one walk. This "swap the loops" trick turns many slow group problems into fast ones.
- The box per house is the count array idea in a new job: instead of counting, each box keeps **who is best**.
- `-1` is a **sentinel**: a value no real answer can have. Using it for "nobody yet" puts the empty-group case and the first-student case into one test.
- Storing an index instead of a name keeps the whole record reachable, and stays correct when names repeat.

### Common mistakes

- `>=` instead of `>`, which keeps the last on a tie.
- Printing an empty house as its start values instead of `NONE`.
- One `best` for all houses.
- Starting the best points at 0, so a house where everyone has 0 points looks empty.
- Reading `cls[best[k]]` before checking `best[k] == -1`.

### Edge cases our tests check

One student, the first house empty, a four-way tie, everyone at 0 points, each student beating the one before, empty houses between full ones, the school's best in another house, repeated names, the longest name of 10 letters and the largest points `10000`, one house only, and lists of `45000` students over `1000` houses with many ties and many empty houses.

### Interview follow-ups

- "Also print how many students each house has." Add a count array `cnt[k]++` in the same walk.
- "Print the top two of each house." Keep two indexes per house, the runner-up pattern from traversal, with the same tie rule.
- "House numbers go up to `10^9`." A box per house no longer fits; that needs a map, which comes in a later stage.

### Related problems

`class-topper-record` keeps the best index of a list of records; `tallest-in-each-column` finds the best per column; `warehouse-restock` keeps one box per id and resets it.

**Reflection links a new idea to an old one: the top scorer per house is the max-with-index pattern, run once per group, with one box per group like a count array.**
