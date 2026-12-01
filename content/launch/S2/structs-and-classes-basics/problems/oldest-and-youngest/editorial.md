## Problem

**A guest list holds people as records: a name and an age. Print the name of the oldest person, then the name of the youngest, taking the first person on any tie. One function, `oldestAndYoungest`, must find both indexes in one pass.**

```text
Input          Output
5              Dadaji
Dadaji 78      Chotu
Riya 9
Papa 45
Chotu 4
Dadiji 78
```

Dadaji and Dadiji are both `78`, and Dadaji came first. Chotu, at `4`, is the youngest.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key questions are about ties and about how one function can give back two answers.

Let's break the statement into its **key parts**:

- We get `n` **people**, in the order they arrived.
- Each person is **one record** with two fields: `name` and `age`.
- We need **two answers**: the oldest and the youngest. Both are **names**.
- On a tie, each answer is the **first** person with that age.
- **One function** gives back **both indexes**. This is the new part.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct Person {
    string name;
    int age;
};

void oldestAndYoungest(const vector<Person>& people, int& old, int& young) {
    // set old to the index of the oldest, young to the index of the youngest
}
```

We don't know the body yet. But we know how two answers come out. A C++ function can return only one value, so we pass two `int&` parameters, as in the scope chapter: whatever the function writes into `old` and `young` lands in the caller's variables. In Java the function returns a small array `new int[]{old, young}`, and in Python it returns the pair `old, young`.

### Questions about the list

- Can it be empty? **No**. There is at least `1` person.
- Can there be only one person? **Yes**. Then that person is both the oldest and the youngest.
- Can ages repeat? **Yes**, at the top, at the bottom, or everywhere.

### Questions about the ages

- What range? **From 1 to 120.**
- Can the oldest and the youngest be the same person? **Yes**, when everyone has the same age.

> **Note:** Two answers often means two traps. Check the tie rule for **each** answer on its own: here both keep the first person.

### Questions about the output

- Two lines: the oldest name, then the youngest name.
- The same name can appear on both lines.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Pihu 3, Raghav 17, Sunita 42, Tara 90   ->  Tara, Pihu
```

**Why this example?** The ages grow, so the youngest is first and the oldest is last. `old` must move at every step, while `young` never moves.

```text
Zara 30, Amit 5, Bela 70, Chirag 5   ->  Bela, Amit
```

**Why this example?** Two people tie for the youngest. With strict `<`, Amit (who came first) must stay.

```text
Dadaji 78, Riya 9, Papa 45, Chotu 4, Dadiji 78   ->  Dadaji, Chotu
```

**Why this example?** A tie for the oldest at the two ends, and a youngest that changes twice. We will use it for our hand run.

Some observations:

- Both answers need **every** person, so one loop over everyone is the least we can do.
- The two answers do not depend on each other. One loop can update both.
- Starting both at index `0` is safe: before we look at anyone else, the first person is both the oldest and the youngest we have seen.

### Brute force

The direct idea finds the biggest age and the smallest age, then searches for the first person with each.

```python
top = max(ages)
low = min(ages)
old = ages.index(top)
young = ages.index(low)
```

This is correct. But it walks the list four times, and it needs a separate list of ages.

### Optimal

Let's do it in one loop with **two running bests**:

```python
def oldest_and_youngest(people):
    old = 0
    young = 0
    for i in range(1, len(people)):
        age = people[i].age
        if age > people[old].age:
            old = i
        if age < people[young].age:
            young = i
    return old, young
```

Let's run it by hand on the third example, starting from index `0`:

- `old = 0`, `young = 0`: Dadaji, `78`.
- `i = 1`: Riya, `9`. Is `9 > 78`? No. Is `9 < 78`? Yes. `young = 1`.
- `i = 2`: Papa, `45`. Is `45 > 78`? No. Is `45 < 9`? No.
- `i = 3`: Chotu, `4`. Is `4 > 78`? No. Is `4 < 9`? Yes. `young = 3`.
- `i = 4`: Dadiji, `78`. Is `78 > 78`? No: the tie keeps Dadaji. Is `78 < 4`? No.
- The function gives back `old = 0` and `young = 3`, so we print `Dadaji` and `Chotu`.

A wrong turn worth seeing: a first try often copies the oldest code to make the youngest code, and forgets to change everything. One slip is `>=` and `<=`, which ends on Dadiji instead of Dadaji. Another is returning `{young, young}`, which prints the youngest twice. **Lesson: when you copy a block of code, read every name and every sign in the copy.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do both indexes start at `0`, and does `i` start at `1`? Yes.
- Are the signs strict, `>` for the oldest and `<` for the youngest? Yes.
- Are the two checks two separate `if`s? Yes. Each answer gets its own question for every person.
- In C++, are `old` and `young` passed as `int&`? Yes, so the caller sees them.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each person, and where `old` and `young` point.

[[visual:oldest-youngest-dry-run]]

### What is the time complexity?

One loop, two comparisons per person, so the time complexity is `O(n)`.

### What is the space complexity?

The list takes `O(n)`. The search needs `O(1)` extra: `old`, `young` and `i`.

### Interesting observations

- Two running bests fit in one loop. Each `if` takes care of its own answer.
- A function can give back two values: through `&` parameters in C++, a small array in Java, a pair in Python.
- When everyone has the same age, `old` and `young` both stay at `0`, which is exactly what the tie rule wants.

### Common mistakes

- Using `>=` or `<=`, so a tie ends on the last person.
- Returning the same index twice after a copy-paste.
- In C++, writing `int old, int young` without `&`: the function changes its own copies, and the caller still has garbage.
- Starting `young` at age `0` instead of index `0`: no age is below `0`, so the youngest is never found.

### Edge cases our tests check

One person, everyone with the same age, ages growing, ages falling, ties for the youngest, ties for the oldest at the end, ages `1` and `120`, `20`-letter names, and `2·10^4` people.

### Interview follow-ups

- "Also print the age gap between them." It is `people[old].age - people[young].age`, never negative.
- "Find the second oldest too." Keep a third index, and think about ties once more.

**Reflection links a new idea to an old one: the min-and-max pair from the scope chapter now runs over records, and the `&` parameters that swapped numbers now carry back two indexes.**
