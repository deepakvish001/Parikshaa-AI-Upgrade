## Problem

**Which subclass adds meals and a room to a student without repeating what Student already does?**

```text
Input               Output
2 5                 om room 12 | 970
day asha 1000       asha | 1050
hostel om 1000 12   2020
eat 2 3
levy 50
pay 2 200
show 2
show 1
```

Om's fee is the ordinary fee, 1000 plus 50, plus 3 meals at 40. After paying 200 he owes 970. Asha is an ordinary student and owes 1050.

## Understand The Problem

- `levy` can change after a student is made, so the fee must be worked out when it is asked.
- `due` is inherited and calls `this.fee()`, which is the hosteller's `fee` for a hosteller.

> **Note:** the field that stores payments is private to `Student`; you never need it.

## Coming Up With The Solution

### Example 1: one hosteller and a late levy

A hosteller with tuition 200 eats 2 meals: the fee is 280. The school raises the levy by 20: the fee becomes 300 although nothing in the hosteller changed. After a payment of 100, `due()` is 200.

**Why this example?** it shows the parent part is computed fresh each time through `super.fee()`.

### Brute force

Write a second class from scratch with its own name, tuition, payments and a copy of the fee rule. Every change in `Student` must then be copied by hand.

### Optimal

`class Hosteller extends Student` gives the subclass `pay` and `due` at once. The constructor hands name and tuition to `super` and then stores the room. `fee` and `card` are overridden: each asks the parent with `super` and adds its own part. Because `due` calls `this.fee()`, it picks up the new fee by itself.

## Writing The Solution

Make one `Hosteller`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n).

Common mistake: using `this.tuition` in place of `super.fee()`, which drops the levy.

**Ask the parent for its part and add only what is new.**
