## Problem

**Which key class makes a `HashMap` count letters per door when every request brings a new object?**

```text
Input   Output
5       1
1 5 9   2
1 5 9   0
2 9 5   2
3 5 9   0
2 5 9   0
```

The first two requests give 1 and 2 for door (5, 9). Door (9, 5) is another door and prints 0. The postman takes 2, the next question prints 0, and no door is left.

## Understand The Problem

- A door is the pair of numbers in that order.
- `remove` and `getOrDefault` also depend on `equals` and `hashCode`.

> **Note:** two different doors may have the same hash code, and that is allowed.

## Coming Up With The Solution

### Example 1: two doors with one hash code

Take the doors (1, 32) and (2, 1). With `31 * area + house` both give 63. A letter comes for (1, 32), then you ask about (2, 1). The map goes to the box for 63, finds (1, 32) there, calls `equals`, gets false, and answers 0. A letter for (2, 1) then makes a second key in the same box.

**Why this example?** it shows that the hash code only narrows the search and `equals` must compare the real fields.

### Brute force

Store the doors in a list and search it for every request. With 20000 different doors this is about 200 million checks.

### Optimal

Keep both numbers as `final` fields. In `equals`, check the type and compare area with area and house with house. In `hashCode`, mix both, for example `31 * area + house` or `Objects.hash(area, house)`; overflow is harmless here, because Java wraps the value around and equal doors still get equal codes. The fields are `final`, so a key never changes while it sits in the map.

## Writing The Solution

Make one `Address`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: comparing hash codes inside `equals`. It looks short, but two doors with the same code then share one pile of letters.

**Hash codes may match for different keys; `equals` must not.**
