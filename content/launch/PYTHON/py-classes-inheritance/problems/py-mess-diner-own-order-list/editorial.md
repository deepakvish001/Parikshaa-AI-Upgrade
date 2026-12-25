## Problem

**How do you write a record class whose list starts fresh for every object?**

```text
Input      Output
5          Diner(name='anu', plan='veg', orders=[30]) 30
new anu    Diner(name='ravi', plan='veg', orders=[]) 0
new ravi
add 1 30
show 1
show 2
```

`add 1 30` changes only the list of diner 1. Diner 2 was made with its own empty list.

## Understand The Problem

- The field order decides what a value given by position means.
- `==` compares all three fields.
- A list passed in by the program is used as it is.

> **Note:** `replace` makes a new object; the program gives it a copy of the list.

## Coming Up With The Solution

### Example 1: two friends, one hungry

Make `Diner("tia")` and `Diner("tia")`. They are equal, though they are two objects. Add 20 to the first. Its list is `[20]` and the second is still `[]`, so now they are not equal.

**Why this example?** a shared list would have changed both and kept them equal.

### Brute force

Write a normal class with `__init__`, `__repr__` and `__eq__` by hand, using `None` as the default for the list. It works, but every new field has to be added in three places.

### Optimal

Put `@dataclass` on the class and annotate the fields in order. A plain value such as `"veg"` can be a default. A list cannot: a dataclass refuses `orders: list = []`, because one list would serve all objects. `field(default_factory=list)` calls `list` for every new diner. The decorator then writes the constructor, the printed form and equality.

## Writing The Solution

Make one `Diner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L) and the extra space is O(q * L).

Common mistake: leaving out the annotation, as in `orders = []`; that is a class attribute shared by everyone, not a field.

**A mutable default needs a factory.**
