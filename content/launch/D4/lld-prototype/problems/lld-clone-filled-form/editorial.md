## Problem

**Make a new form from a filled one without the slow step of the constructor.**

```text
Input         Output
6             asha 0 jnv main-road
fill jnv      ravi 0 jnv main-road
name 1 asha
text 1
clone 1
name 2 ravi
text 2
```

Form 2 starts with everything that form 1 has. Then only the name is set, so the school and the address are the same.

## Understand The Problem

- Two ways lead to a form: the constructor, which asks the office, and `clone()`, which does not.
- A clone is a new object. The same values in it are a beginning, not a link.
- The address belongs to the form once it is filled, so a move of the school does not reach it.

> **Note:** This is the prototype pattern: a ready object makes the next one.

## Coming Up With The Solution

### Example 1: a class teacher with three children

The teacher fills one form for the school `model` and sets grade 4. Two clones get the names `meena` and `kabir`. The office was called 1 time. If `kabir` is changed to grade 5, the other two forms still say 4.

**Why this example?** It shows the two things to check: the number of calls, and that forms do not touch each other.

### Brute force

Keep the office in the form and call the constructor in `clone()`. The text often looks right, but each clone is as slow as a new form, and after a move the clone has another address than its form.

### Optimal

Let `clone()` stand inside `Form`. Only this class sees all of its private fields, so the caller need not know them, and a field added later is copied in one place. Java uses a private constructor that takes a form, C++ its copy constructor, Python `copy.copy`, and JavaScript a new object with the same prototype. All four fields are plain values, so copying them is enough.

```text
  Form ------------------------------> «interface»
  name, grade, school, address          Office
  setName, setGrade, text              addressOf(school)
  clone() --.                             ^
    ^       |  a new Form,                |
    '-------'  the office is not asked   CityOffice (the program's)
```

## Writing The Solution

Make one `Form`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1), no office call for a clone and the extra space is O(1) for a form.

Common mistake: Returning the form itself. It looks like a clone until the first change, and then two children have the same name.

**When building is slow and copying is cheap, let the object copy itself.**
