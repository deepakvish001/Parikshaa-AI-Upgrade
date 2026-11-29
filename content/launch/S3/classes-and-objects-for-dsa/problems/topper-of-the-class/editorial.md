## Problem

**The class register at a school in Lucknow lists every student with their marks, in the order they sat the test. Print the name of the topper: the student with the most marks. If several students share the top mark, the one listed first is the topper.**

```
Input:
5
ravi 72
asha 91
meera 64
kabir 91
neha 88

Output:
asha
```

The top mark is 91. Both asha and kabir have it, and asha comes first, so asha is the topper.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** In an interview, always ask "what happens on a tie?" A problem that picks one winner almost always has a tie rule, and that rule is where most bugs live.

Break the statement into parts:

- **Each line is one student:** a name and a mark. These 2 values belong together, so they are a good fit for a small type.
- **Most marks wins.** We need the largest mark.
- **On a tie, the earlier line wins.** So a later student must have *strictly* more marks to take over.

The shape of the solution:

```
students in order -> name of the first student with the top mark
```

### Questions about the input

- How many students? **1 to 10^5.** So there is always at least 1.
- What does a name look like? **1 to 10 lowercase letters.** Two students may even share a name.
- What marks are possible? **0 to 100.** So 0 is a real mark, and everyone may have 0.

### Questions about the output

- What do we print? **One name**, on one line.
- Is there always an answer? **Yes**, because n ≥ 1.

## Coming Up With The Solution

Let's try some registers by hand.

**Example 1:** ravi 72, asha 91, meera 64, kabir 91, neha 88 → asha.

**Why this example?** It has a tie at the top, and the tied students are not next to each other. A program that lets kabir replace asha prints the wrong name.

**Example 2:** tara 55, bilal 100, isha 100, om 100 → bilal.

**Why this example?** Three students share the highest possible mark. The topper is the first of them, not the last and not the alphabetically smallest (that would be isha).

**Example 3:** zara 0, anu 0, veer 0 → zara.

**Why this example?** Everyone has 0. It catches a program that starts with a made-up topper who has 0 marks and an empty name: nobody beats that made-up topper, so it prints nothing.

**Example 4:** a single student, sonu 0 → sonu.

**Why this example?** The smallest input. The first student is also the last one, so the loop over the rest never runs.

Observations:

- We only need to remember one student at a time: the best one so far.
- A new student replaces the best one only if their mark is **greater**, never if it is equal.
- The best one so far should start as the **first real student**, not as an invented one.

### Brute force

For each student, check every other student. Student i is the topper if nobody has more marks and nobody before i has the same marks. The first student that passes the check is the answer.

```
for i from 0 to n - 1:
    ok = true
    for j from 0 to n - 1:
        if marks[j] > marks[i]: ok = false
        if marks[j] == marks[i] and j < i: ok = false
    if ok: print name[i] and stop
```

This is clearly correct, but it can take n · n steps. For n = 10^5 that is 10^10 steps, far too slow for 1 second.

### Optimal

Walk the register once and keep the best student so far.

We give each line its own type, `Student`, with 2 fields (`name`, `marks`) and one method, `beats(other)`, which is true when this student has strictly more marks. The loop becomes: read a `Student s`; if `s.beats(best)`, then `best = s`. The tie rule lives in exactly one place, inside `beats`.

```
best = first student
for each next student s:
    if s.beats(best):      // s.marks > best.marks
        best = s
print best.name
```

Each student is looked at once, so this is O(n).

Now the tempting wrong turn. It looks harmless to write `>=` in the comparison, as in "at least as good". **But this gives the wrong answer!** With `>=`, kabir (91) replaces asha (91), and the program prints kabir. On a tie, `>=` keeps the **last** student, and the problem wants the **first**.

> **Note:** "Strictly more" is `>`. "At least" is `>=`. When the rule says "the first one wins a tie", the comparison that replaces the best must be strict.

There is a second trap in the start value. Some people write `best = Student("", 0)` and loop over all n students. If at least one student has more than 0 marks, this works. But when everyone has 0, nobody is strictly better than the made-up student, and the program prints an empty line. Starting with the first real student removes the problem.

**What does `best = s` really do?** Here C++ and Java differ, and this chapter is about exactly that.

- In C++, `Student` is a value type. `best = s;` copies the whole struct: the string and the int. After that, `best` and `s` are 2 separate students. Changing `s` later does not touch `best`.
- In Java, `best = s;` copies only the **reference**. Both names now point at the same object. Our reference creates a new `record Student` for every line, and a record can never change, so sharing it is safe.

> **Note:** A classic Java bug: create one mutable `Student cur` before the loop, fill its fields for every line, and write `best = cur`. Now `best` and `cur` are the same object, so every new line also overwrites "the best". The program ends up printing the last student. Make a new object per line, or copy the fields.

## Writing The Solution

Sanity checks first:

- Does `best` start as the first real student?
- Is the comparison strict (`>`)?
- In Java, is a new `Student` created for every line?
- Is the input read fast? There can be 10^5 lines. C++ turns off sync; Java uses `StreamTokenizer`, which gives a word in `sval` and a number in `nval`.

[[code-tabs]]

C++ uses a `struct` with a `const` method. Java uses a `record`, which writes the constructor and the getter `name()` for us. Python uses a small class with `__init__`. C uses a plain `struct`; in C, `best = s` copies the name array as well.

## Testing / Reflection

Let's run the code on 5 students: ravi 70, asha 85, kiran 85, mohan 40, zoya 90. Watch kiran fail to replace asha, and zoya succeed.

[[visual:topper-dry-run]]

**Time complexity:** O(n): each student is read and compared once. The brute force was O(n²).

**Space complexity:** O(1) besides reading: we keep only the best student so far.

Interesting observations:

- **The tie rule decided the comparison sign.** One character, `>` against `>=`, decides first-wins or last-wins.
- **Start from real data.** An invented start value is only safe when you are sure every real value beats it.
- **Copying means different things.** A C++ struct copy is a new value. A Java assignment shares one object.

Common mistakes:

- Using `>=`, which keeps the last tied student.
- Starting from `("", 0)`, which fails when everyone has 0.
- Reusing one mutable object in Java and storing a reference to it.

Related problems in this chapter: `rectangle-area-perimeter` (a type whose methods do the maths) and `clock-time-sort` (a type that knows how to compare itself to another).

Interview follow-ups:

- **What if the last student should win a tie?** Change `>` to `>=`. Now it is the right choice.
- **What if you must print the top 3?** Sort the students by marks, larger first, with a **stable** sort so the earlier student stays first on a tie. That is O(n log n).

**Revision card:** keep `best` as the first real student; replace only when `s.marks > best.marks`; a C++ copy is a value, a Java assignment is a shared reference.

**One strict comparison and one honest start value are the whole problem.**
