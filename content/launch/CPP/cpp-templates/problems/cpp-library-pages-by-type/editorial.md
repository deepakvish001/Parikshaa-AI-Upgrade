## Problem

**How can one template count pages in any mix of numbers, titles, pointers, shelves and pairs?**

```text
Input        Output
4            num 7
1 7          title 5
2 maths      shelf(ptr(num)) 7
4 3 5 -1 2   ptr(shelf(num)) 0
8 -1
```

The title `maths` counts 5. In the shelf of pointers the missing record adds nothing, so the total is 5 + 2. A null pointer to a whole shelf counts 0 but keeps its full label.

## Understand The Problem

- The label depends only on the type, so it is printed even when there is no data.
- A pointer to zero and a null pointer both give 0, for different reasons.

> **Note:** an empty shelf and a null pointer are different shapes with the same total.

## Coming Up With The Solution

### Example 1: a shelf of pointers to shelves

Take a shelf that holds two pointers, one to the shelf 4, 6 and one null. The vector version asks the pointer version for each element. The first pointer is not null, so it asks the vector version of numbers, which adds 4 and 6. The second pointer gives 0. The total is 10 and the label is `shelf(ptr(shelf(num)))`.

**Why this example?** each layer is handled once, and the inner type decides the rest.

### Brute force

Write a separate function for each shape, with its own loops and null checks. It works for the shapes used today, but every new nesting needs another function and another chance for a mistake.

### Optimal

The general `Pages<T>` handles numbers. A full specialisation handles `std::string`. Partial specialisations handle `U*`, `std::vector<U>` and `std::pair<A, B>`, and each of them calls `Pages` of its inner types. The compiler picks the most special version for every layer, so any depth of nesting is built from these five pieces. All sums are kept in `long long`.

## Writing The Solution

Make one `Pages`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total items) and the extra space is O(depth).

Common mistake: adding in an `int`; five records of a billion pages already overflow it.

**Specialise for the outer shape and let the inner type call its own version.**
