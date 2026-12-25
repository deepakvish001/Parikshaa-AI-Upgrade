## Problem

**Which class gives every student a bag that keeps its own name and count of clothes?**

```text
Input        Output
2 4          5
ravi meena   2
add 1 5      no 5
add 2 2      ravi 5
take 1 7
show 1
```

Ravi's bag holds 5 and Meena's holds 2, because each object has its own `clothes`. The request for 7 from Ravi's bag is larger than 5, so the answer is `no` and the count stays 5.

## Understand The Problem

- `owner` and `clothes` are fields that the program reads directly, so the names must match.
- A refused `takeOut` must not change anything.

> **Note:** two students may have the same name, but their bags are still separate objects.

## Coming Up With The Solution

### Example 1: two bags side by side

Make bags for asha and kabir. Both start with `clothes` equal to 0. `add(3)` on asha's bag makes hers 3 and kabir's stays 0. `add(8)` on kabir's makes his 8. `takeOut(4)` on asha's bag returns `false`, and `takeOut(3)` returns `true` and leaves 0.

**Why this example?** it shows that a method changes only the object before the dot.

### Brute force

Keep one array of names and another of counts and change them by index. It works, but the two arrays can fall out of step, and every place in the program must know how they are laid out.

### Optimal

Declare the two fields in the class. The constructor stores the owner, and `clothes = 0` runs for every new object, so each bag has a separate counter. Inside a method, `this` is the bag the method was called on. `takeOut` checks first and changes after, so a refused request leaves the bag as it was.

## Writing The Solution

Make one `LaundryBag`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: keeping the count in a variable outside the class, which all bags then share.

**Data that belongs to one object goes in a field of that object.**
