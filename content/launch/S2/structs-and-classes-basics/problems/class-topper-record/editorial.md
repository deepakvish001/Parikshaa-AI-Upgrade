## Problem

**A class register lists students as records: a name and marks. Print the name and the marks of the topper. If the top marks are shared, print the student who comes first. Write `topperIndex`, which returns the topper's index.**

```text
Input          Output
5              Meher 88
Ishaan 67
Meher 88
Tanvi 54
Rohan 88
Zoya 71
```

The highest marks are `88`. Meher and Rohan both have `88`, and Meher comes first in the register, so Meher is the topper.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The answers decide the data type, the loop and the tie rule.

Let's break the statement into its **key parts**:

- We get `n` **students**, one per line, in register order.
- Each student is **one record** with two fields: `name` and `marks`.
- We print **two things about one student**: the name and the marks of the topper. They must come from the **same** record. This is important.
- On a tie we print the **first** student among those with the top marks.
- The function returns an **index**, not the marks and not the name.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct Student {
    string name;
    int marks;
};

int topperIndex(const vector<Student>& cls) {
    // return the index of the student with the highest marks
}
```

We don't know the body yet. But we know what goes in (a list of records), what comes out (one index), and why an index is the right answer: with the index `b`, `main` can print `cls[b].name` and `cls[b].marks`, and both fields surely belong to the same student.

### Questions about the list

- Can the list be empty? **No**. There is at least `1` student.
- How long can it be? **Up to 2·10^4 students.**
- Is it sorted by marks? **No**. The topper can be anywhere.
- Can two students have the same marks? **Yes**, and many can share the top.

### Questions about the fields

- Can marks be `0`? **Yes**. Marks go from `0` to `100`.
- Can a name have spaces? **No**. It is one word of `1` to `20` letters, so `cin >> name` reads it whole.
- Can two students have the same name? **Yes**, it does not matter: we print whatever name the topper has.

> **Note:** "Which one on a tie?" is the question that decides the comparison sign. Ask it every time a problem says "the best".

### Questions about the output

- One line: the name, one space, the marks.
- There is always an answer, because there is always at least one student.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Priya 90, Sonu 60, Tara 30   ->  Priya 90
```

**Why this example?** The topper is the first student. A loop that starts at index `0` must not lose her.

```text
Gopal 10, Hema 20, Indu 30   ->  Indu 30
```

**Why this example?** The topper is the last student. The loop must reach index `n - 1`.

```text
Ishaan 67, Meher 88, Tanvi 54, Rohan 88, Zoya 71   ->  Meher 88
```

**Why this example?** It has a tie for the top, and the tied students are not at the ends. It checks the tie rule and that we print the name of the right student, not of the last one read.

We will use the last example for our hand run: five students, one tie, and the answer in the middle.

Some observations:

- We must look at **every** student. The topper can be anywhere.
- We need the name **and** the marks of one student. Keeping one index gives us both.
- With a tie, the first student must stay. So a later student may replace the best only if it is **strictly** better.

### Brute force

The most direct idea uses two passes. First find the highest marks. Then walk the register again and stop at the first student who has them.

```python
def topper_index(cls):
    top = max(s.marks for s in cls)
    for i in range(len(cls)):
        if cls[i].marks == top:
            return i
```

This is correct. But it reads the list twice, and it needs the early `return` to get the first student on a tie.

### Optimal

Let's do it in one pass. Keep `best`, the **index of the best student so far**. Start with `best = 0`: before we look at anyone else, the first student is the best we have seen. Then for each next student, ask one question: is `cls[i].marks > cls[best].marks`?

```python
def topper_index(cls):
    best = 0
    for i in range(1, len(cls)):
        cur = cls[i].marks
        best_marks = cls[best].marks
        if cur > best_marks:
            best = i
    return best
```

Let's run it by hand on the third example, starting from index `0`:

- `best = 0`: Ishaan, `67`.
- `i = 1`: Meher has `88`. Is `88 > 67`? Yes. `best = 1`.
- `i = 2`: Tanvi has `54`. Is `54 > 88`? No. `best` stays `1`.
- `i = 3`: Rohan has `88`. Is `88 > 88`? No. `best` stays `1`. This is the tie, and strict `>` keeps Meher.
- `i = 4`: Zoya has `71`. Is `71 > 88`? No.
- The function returns `1`, and `main` prints `cls[1].name` and `cls[1].marks`: `Meher 88`.

> **Note:** We start `best` at a real student, index `0`, not at "marks 0". Here marks are never negative, but starting from a real record is the habit that never breaks.

A wrong turn worth seeing: a first try often keeps only the best **marks**, like `best_marks = max(best_marks, s.marks)`, and then prints `s.name`. After the loop, `s` is the **last** student, so the output is `Zoya 88`: the right marks with the wrong name. **Lesson: when you need several fields of the winner, keep the winner's index (or the whole record), not one field.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `best` start at `0` and does `i` start at `1`? Yes, so the first student is counted.
- Does the loop reach the last index `n - 1`? Yes: `i < n`.
- Is the comparison strict `>`? Yes, so the first student stays on a tie.
- In Java, did we create every object with `new Student(...)`? Yes: an empty `Student[]` holds only `null`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each student, what `best` is, and what is printed.

[[visual:class-topper-dry-run]]

### What is the time complexity?

We look at each student once, and each step is one comparison, so the time complexity is `O(n)`. Reading the input is also `O(n)`.

### What is the space complexity?

The list of records takes `O(n)`. The search itself needs only `O(1)` extra: two integers, `best` and `i`.

### Interesting observations

- A record keeps the name and the marks **together**. With two separate arrays you could pick `names[i]` and `marks[j]` by mistake; with `cls[best]` you cannot.
- The tie rule lives in one character: `>` keeps the first, `>=` keeps the last.
- Returning an index is more useful than returning the marks: the caller can read any field it wants.

### Common mistakes

- Using `>=`, so the last of the tied students wins.
- Keeping only the best marks and printing the name from the last student.
- Starting the loop at `i = 1` but `best` at some other value, or forgetting `best` must be an index.
- In Java, forgetting `cls[i] = new Student(...)`, which gives a `NullPointerException`.

### Edge cases our tests check

One student with `0` marks, everyone with the same marks, the topper first, the topper last, three students tied in the middle, `20`-letter names, and `2·10^4` students.

### Interview follow-ups

- "Print the last topper on a tie instead." Change `>` to `>=`, and say why.
- "Print the two best students." Keep two indexes, and think about ties again.

**Reflection links a new idea to an old one: finding the topper record is the same running-best loop as finding the biggest number, but we keep an index, so every field of the winner comes along.**
