## Problem

**How do you write a `Student` that is also a `Person` and builds that part first?**

```text
Input     Output
2         Person meena
meena 6   Student of class 6
ravi 10   Welcome meena
          Person ravi
          Student of class 10
          Welcome ravi
```

For meena the program prints the `Person` line from the base constructor, then the class line from `Student`, then the welcome. Ravi follows in the same way.

## Understand The Problem

- A `Student` object holds a whole `Person` inside it.
- Because the child is public, a `Student` can be passed where a `const Person&` is expected.

> **Note:** the base constructor runs before the body of the derived constructor, always.

## Coming Up With The Solution

### Example 1: one new pupil

Take the pupil kiran of class 8. The line `Student s(name, grade)` calls the `Student` constructor. Before its body runs, `Person(name)` runs: it stores kiran and prints `Person kiran`. Now the body prints `Student of class 8`. Finally `welcome(s)` reads the name through the `Person` part.

**Why this example?** the order of the two log lines is fixed by the language, not by the way you write the class.

### Brute force

You could ignore classes and print the three lines in `main`. But the given `welcome` function takes a `const Person&`, so there must be a type that really is a `Person`, and copying its code by hand is waste.

### Optimal

Write `class Student : public Person`. Its constructor writes `: Person(name)` before the body to hand the name to the base. The body prints only the class line. `Person` has no constructor without arguments, so leaving out that call does not even compile. The name itself stays private inside `Person`, and `name()` reads it.

## Writing The Solution

Make one `Student`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: printing the `Person` line again inside `Student`; the base constructor has printed it already, so it appears twice.

**A child object is built from the parent outwards.**
