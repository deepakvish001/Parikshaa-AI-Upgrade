## Problem

**Which class keeps the number of beds in use between zero and the size of the ward?**

```text
Input   Output
3 2 4   yes 2
1 1 2   no 2
1 1 2   yes 1
2 1 1   yes 2
1 2 2
```

In sample 1 ward 1 has 3 beds. After 2 patients only 1 bed is empty, so another group of 2 gets `no` and the count stays 2. After one discharge the count is 1.

## Understand The Problem

- A refused request changes nothing, but still prints the count.
- The two wards are two objects, so each needs its own fields. A `static` field would be shared.

> **Note:** a group of zero or less is always refused.

## Coming Up With The Solution

### Example 1: a ward of four beds

A ward has 4 beds. `admit(3)` is allowed, used becomes 3. `admit(2)` needs 2 but only `4 - 3 = 1` is empty, so it returns `false`. `discharge(5)` asks for more than 3, so it is refused too. `discharge(3)` leaves 0.

**Why this example?** it shows that both ends of the rule, zero and full, are guarded.

### Brute force

You could keep plain variables in `main` and write the same checks wherever they change. That works, but every new place is a new chance to forget a check, and nothing stops a line like `used = -5`.

### Optimal

Declare `beds` and `used` as `private`. Code outside the class cannot write to them, so the only ways to change `used` are `admit` and `discharge`. Each one first checks that the request is allowed and only then changes the field. If the rule is true when the object is made, and every method keeps it true, it is always true.

## Writing The Solution

Make one `Ward`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `used + k > beds`. With a huge `k` the sum passes the limit of `int`, becomes negative and the group is let in. `k > beds - used` cannot overflow.

**A private field and a checking method together make a promise that no caller can break.**
