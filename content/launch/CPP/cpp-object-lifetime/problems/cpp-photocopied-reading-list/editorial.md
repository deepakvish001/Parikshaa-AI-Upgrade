## Problem

**Which class makes every copy of a reading list announce itself and remember how far it is from the original?**

```text
Input   Output
4       photocopy
2 100   1 2 150
1 50    0 1 100
3       photocopy
4 7     photocopy
        2 2 107
        0 1 100
```

One book of 100 pages is added. Request `1` copies the list, so `photocopy` appears and the copy shows generation 1 with two books. The original still has one book.

## Understand The Problem

- A function that takes the list by value works on its own copy.
- A function that takes a reference or a const reference copies nothing.

> **Note:** when you write a copy constructor, members you do not copy are not copied for you.

## Coming Up With The Solution

### Example 1: a copy of a copy

Take an original with books of 20 and 30 pages. Request `4 5` first copies it: the new list has both books and generation 1, and `photocopy` is printed. That list is passed by value again, so a second copy is made with generation 2. It gets the 5 pages and shows `2 3 55`.

**Why this example?** the generation can only come from the source of each copy, never from a fixed number.

### Brute force

A function could build a new empty list and add the books one at a time. It needs access to the books, and it is never used when C++ copies an object on its own, as in a by-value parameter.

### Optimal

Write the copy constructor. It takes `const ReadingList& other`, initializes `books` from `other.books` and `gen` from `other.gen + 1`, and prints `photocopy`. C++ calls it for every by-value argument. References call nothing.

## Writing The Solution

Make one `ReadingList`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * books) and the extra space is O(books).

Common mistake: writing a copy constructor and forgetting one member, so that the copy starts without the books.

**A copy constructor replaces the whole default copy, so copy every member yourself.**
