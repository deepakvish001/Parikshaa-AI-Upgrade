## Problem

**Find the largest possible smallest support of a group, and the biggest group that reaches it.**

```text
Input   Output
5 5     10 3
1 2 5
2 3 5
1 3 5
1 4 3
4 5 2
```

In sample 1, students 1, 2, 3 form a triangle of weight 5. The other two hang on light pairs and are removed first.

## Understand The Problem

- Only pairs with both students inside the group count.
- A group need not be connected, so two equal groups together are one bigger group.
- With no pairs every support is 0 and the whole hostel is the answer.

> **Note:** Dropping a student never helps the others, it can only lower their supports. So the question is who must be dropped.

## Coming Up With The Solution

### Example 1: a weak hub and a strong pair

Take pairs 1-2 weight 1, 1-3 weight 1, 1-4 weight 1 and 4-5 weight 6. Students 2 and 3 have 1 page and leave. Student 1 then has 1 and leaves too. Students 4 and 5 keep 6 each, so the answer is 6 2.

**Why this example?** Student 1 has more partners than student 5, yet the pair 4-5 is the strong one.

### Brute force

Try every set of students. Already 40 students give a trillion sets.

### Optimal

Let u be the weakest student of everyone, with support s. Any group containing u has strength at most s, since its supports cannot be larger than in the whole set. So the whole set, with strength s, is the best group containing u. Remove u, update his partners and repeat. The answer is the largest s ever seen. The first set where it appears contains every group of that strength, so it is the largest one.

## Writing The Solution

Read the input, call `bestGroup`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:notes-group-weakest-member-get-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: sorting the students once, or counting partners instead of pages.

**Peel the weakest member, and the best group appears on the way.**
