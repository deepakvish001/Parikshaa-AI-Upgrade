## Problem

**Which class keeps a member's books and fine consistent with the library rules?**

```text
Input        Output
anu 1 bala   yes anu books=1 fine=0
5            no anu books=1 fine=0
1 1 0        yes anu books=0 fine=10
1 1 0        no anu books=0 fine=10
2 1 5        yes anu books=0 fine=0
1 1 0
3 1 10
```

`anu` borrows one book, is refused a second because the limit is 1, returns five days late and owes `10`. Borrowing is blocked until she pays.

## Understand The Problem

- The second member is made with a name only, so its limit comes from the other constructor.
- A refused request still prints the card, unchanged.

> **Note:** the first three late days cost nothing.

## Coming Up With The Solution

### Example 1: a part payment

A member with limit 2 borrows once and returns 7 days late. Four days are paid, so the fine is `20`. `pay(25)` is more than the fine and is refused. `pay(12)` leaves `8`, and `borrow()` is still refused. `pay(8)` leaves `0`, and borrowing works again.

**Why this example?** it shows that any fine blocks, and that too large a payment changes nothing.

### Brute force

Three arrays in `main`, one for limits, one for books and one for fines, would work for two members. Every rule then sits in the loop, far from the data it protects.

### Optimal

Give the class four private fields. The short constructor hands over to the long one with `this(name, 2)`, so the start state is written once. Each method tests its refusal first and returns `false` before touching anything. `toString` builds the card, so `main` can simply append the object.

## Writing The Solution

Make one `Member`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: forgetting the fine in `borrow`, or charging `5 * late` instead of counting from the fourth day. Both pass a case with no late return and fail soon after.

**Check first, change after, and keep both inside the class.**
