## Problem

**Run a line in which classmates stand together, students can be served from the front, and anyone can leave.**

```text
Input   Output
7       1
J 1 7   3
J 2 8   4
J 3 7
S
J 4 7
S
S
```

Students 1 and 3 share class 7, so 3 stands behind 1 and ahead of 2. After 1 is served, student 4 of class 7 stands behind 3. Serving twice gives 3 and 4.

## Understand The Problem

- Classmates in the line always form one unbroken block.
- A class with nobody in the line has no block, so its next student goes to the end.
- Only `S` prints something.

> **Note:** The block of a class may stand anywhere in the line, and it keeps its place while students of that class keep joining.

## Coming Up With The Solution

### Example 1: a block that loses its last student

Join students 6 and 7 of class 2, then student 8 of class 3. The line is 6, 7, 8. Student 7 leaves, so the last of class 2 is now 6. A new class 2 student 9 stands behind 6, and the line is 6, 9, 8.

**Why this example?** It tests the one case where the remembered last student must move back.

### Brute force

Keep a list, search it for the class and for the student, and insert or delete. Each operation can read the whole line, which is billions of steps in the worst case.

### Optimal

Keep a doubly linked list with arrays for the student ahead and behind, the class of each student, and the last student of each class. A join inserts after the last of the class, or at the end. A leave unlinks the student. If that student was the last of the class, the student ahead takes over only when of the same class. Serving is leaving from the head.

## Writing The Solution

Make one `TuckLine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:tuck-shop-line-classmates-toge-run]]

The time complexity is O(1) a operation and the extra space is O(students).

Common mistake: clearing the class tail whenever the last one leaves.

**Keep one pointer to the end of each block, and the list does the rest.**
