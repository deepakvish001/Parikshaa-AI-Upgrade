## Problem

**Keep the line of bags through all events and print it at the end.**

```text
Input   Output
5 5     3
1 7 3   9 1
1 9 2   7 7
1 7 4   4 6
2 9 1
1 4 6
```

Student 7 goes to 7 clothes, which is over the limit of 5, so bag 7 moves behind bag 9. Later bag 9 loses 1 cloth but stays in front. Bag 4 is new and joins last.

## Understand The Problem

- A bag is named by its student, and there is at most one for each student.
- Only a give can move a bag. A return changes the count and may remove the bag.
- The answer is the order of the bags, not only their counts.

> **Note:** A bag that was removed has no old place any more. When the student gives clothes again, a new bag starts at the back.

## Coming Up With The Solution

### Example 1: full bag, empty bag

Let the limit be 3. Give student 2 two clothes, then student 5 one cloth: the line is 2, 5. Give student 2 two more: it has 4, over the limit, so the line is 5, 2. Return one cloth of student 5: the bag is empty and leaves. The line is only 2 with 4 clothes.

**Why this example?** It shows both changes of order in one short run.

### Brute force

Keep a plain list and search it for every event. With 42000 bags and another 60000 events this is around two and a half billion steps.

### Optimal

A hash map takes a student straight to the bag. The bags also form a linked order, so a bag can be cut out and attached at the back without shifting the others. In Java a `LinkedHashMap` does this with remove and put. In Python a `dict` keeps insertion order, so delete the key and insert it again to move it. Each event costs constant time.

## Writing The Solution

Read the input, call `laundryLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-laundry-bag-line-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping an empty bag in the map with count 0. When that student comes back, the bag appears at its old place.

**A map for finding and a linked order for moving work together.**
