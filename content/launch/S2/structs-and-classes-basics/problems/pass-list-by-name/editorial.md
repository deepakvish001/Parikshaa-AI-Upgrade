## Problem

**A class list holds students as records: a name and marks. Print, in input order, the name of every student with marks at least `p`, then how many there are. If nobody passes, print `NONE` and `0`. Write `passIndexes`, which returns the indexes of the passing students.**

```text
Input          Output
6 40           Aman
Aman 72        Chetan
Bhumi 39       Divya
Chetan 40      Farid
Divya 85       4
Ekta 12
Farid 40
```

Chetan and Farid have exactly `40`, so they pass. Bhumi has `39` and is left out. Four names, then the count `4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Does exactly `p` count?" and "what if nobody passes?" are the two questions that decide this problem.

Let's break the statement into its **key parts**:

- We get `n` **students** and a **pass mark** `p`.
- Each student is **one record** with two fields: `name` and `marks`.
- A student passes when **`marks ≥ p`**. "At least" includes equal. This is important.
- We print **names**, not marks, and in **input order**.
- After the names we print the **count**.
- If the list is **empty**, we print `NONE` and then `0`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct Student {
    string name;
    int marks;
};

vector<int> passIndexes(const vector<Student>& cls, int p) {
    // return the index of every student with marks >= p, in input order
}
```

We don't know the body yet. But we know what goes in (the records and `p`) and what comes out (a list of indexes). From that list, `main` gets the names (`cls[i].name`) and the count (the size of the list).

### Questions about the list

- Can the class be empty? **No**. There is at least `1` student.
- Can nobody pass? **Yes**. Then we print `NONE` and `0`.
- Can everybody pass? **Yes**, for example when `p = 0`.
- Can two students have the same name? **Yes**. Each passing one gets its own line.

### Questions about the numbers

- What are the marks? **From 0 to 100.**
- What is `p`? **From 0 to 100.** With `p = 0` every student passes; with `p = 100` only full marks pass.

> **Note:** Turn the words into a sign before you write the `if`: "at least" is `>=`, "more than" is `>`, "at most" is `<=`. Most wrong answers in filter problems come from this one character.

### Questions about the output

- One name per line, then the count.
- When nobody passes: the word `NONE`, then `0`. The output is never empty.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
p = 35: Komal 35, Laksh 35, Mansi 35   ->  Komal, Laksh, Mansi, 3
```

**Why this example?** Every student has exactly the pass mark. With `>` the list would be empty; with `>=` everyone is on it.

```text
p = 50: Ganesh 49, Heena 0, Irfan 35   ->  NONE, 0
```

**Why this example?** Nobody passes. It checks the empty case, which a normal loop never prints on its own.

```text
p = 40: Aman 72, Bhumi 39, Chetan 40, Divya 85, Ekta 12, Farid 40   ->  Aman, Chetan, Divya, Farid, 4
```

**Why this example?** It has students above, below and exactly at the mark, in a mixed order. We will use it for our hand run.

Some observations:

- We must look at **every** student, because any of them can pass.
- The order of the output is the order of the input, so we walk from index `0` up and never reorder.
- The count is simply how many indexes we kept.

### Brute force

The direct idea keeps two separate lists, one of names and one of marks, and collects the passing names.

```python
passed = [names[k] for k in range(n) if marks[k] >= p]
```

This is correct. But the name and the marks of one student live in two different lists, and it is easy to read `names[k]` with `marks[k + 1]` by mistake. A record keeps them together.

### Optimal

Let's walk the records once and keep the index of every student who passes:

```python
def pass_indexes(cls, p):
    idx = []
    for i in range(len(cls)):
        cur = cls[i].marks
        if cur >= p:
            idx.append(i)
    return idx
```

Let's run it by hand on the third example, starting from index `0`, with `p = 40`:

- `i = 0`: Aman, `72`. Is `72 >= 40`? Yes. `idx = [0]`.
- `i = 1`: Bhumi, `39`. Is `39 >= 40`? No.
- `i = 2`: Chetan, `40`. Is `40 >= 40`? Yes. `idx = [0, 2]`.
- `i = 3`: Divya, `85`. Yes. `idx = [0, 2, 3]`.
- `i = 4`: Ekta, `12`. No.
- `i = 5`: Farid, `40`. Yes. `idx = [0, 2, 3, 5]`.
- `main` prints `cls[0].name`, `cls[2].name`, `cls[3].name`, `cls[5].name`, then `4`.

A wrong turn worth seeing: a first try often writes `if (cls[i].marks > p)`. On this example it drops Chetan and Farid and prints only two names. **Lesson: read the comparison word in the statement and write that exact sign. Then test a value exactly at the boundary.**

> **Note:** In Java, an array has a fixed size, so `passIndexes` first counts the passing students, then makes `new int[count]` and fills it. In C++ `vector<int>` grows with `push_back`, and in Python a list grows with `append`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the test `marks >= p`, not `>`? Yes.
- Does the loop start at `0` and reach `n - 1`? Yes, every student is checked.
- Are the names printed in input order? Yes, the indexes are added in that order.
- Is the empty case handled: `NONE`, then `0`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each student, the comparison with `p`, and the list of indexes growing.

[[visual:pass-list-dry-run]]

### What is the time complexity?

One check per student, so the time complexity is `O(n)`.

### What is the space complexity?

The records take `O(n)`. The list of indexes takes `O(k)`, where `k` is the number of passing students.

### Interesting observations

- Returning indexes keeps the function small. The caller can print names, marks, or both.
- The count needs no extra variable: it is the size of the list.
- The empty case is not a special loop. It is one `if` after the loop.

### Common mistakes

- Using `>` instead of `>=`, so students with exactly `p` are dropped.
- Forgetting `NONE` when the list is empty, and printing only `0`.
- Printing the marks instead of the names, or printing the count first.
- In Java, making the index array of size `n` and printing the unused zeros.

### Edge cases our tests check

`p = 0` (everyone passes), `p = 100` (only full marks), everyone exactly at `p`, nobody passing, the same name several times, `20`-letter names, and `2·10^4` students.

### Interview follow-ups

- "Also print the class average of the passing students." Add up `cls[i].marks` for the kept indexes, and watch for division by zero.
- "Print the pass list sorted by marks." That needs sorting records with a comparator, which comes in a later stage.

**Reflection links a new idea to an old one: a pass list is the filter-and-count loop from arrays, done on records, with one careful sign and one careful empty case.**
