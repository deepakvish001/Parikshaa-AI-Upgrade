## Problem

**How do you keep a coupon book where only buying opens an account?**

```text
Input        Output
5            yes
buy ravi 2   1
use ravi     3
ask ravi     2
buy anu 3    anu 3
ask anu      ravi 1
```

Ravi buys 2 coupons, so his account appears. Using one leaves 1, which `ask` reports. Anu gets her own account with 3. The book is printed in name order.

## Understand The Problem

- `-1` means there is no account; `0` means there is one with no coupon.
- `use` and `ask` must leave the size of the book unchanged for a new name.

> **Note:** an account at zero is still printed at the end.

## Coming Up With The Solution

### Example 1: a stranger at the counter

The book is empty. Someone tries `use neha`: `find` returns `end()`, so the answer is `no` and the book stays empty. Then `buy neha 1` creates her row. `use neha` gives `yes` and the row now holds 0. `ask neha` prints 0, not -1.

**Why this example?** it shows both kinds of nothing: no row, and a row holding zero.

### Brute force

Keep pairs in a `vector` and search it for every line. With 20000 lines and as many names that is hundreds of millions of string comparisons.

### Optimal

A `map<string, int>` keeps names in order and finds one in about 15 steps. In `buy`, `book[name] += k` is exactly right: a missing name is created with 0 and then gets `k`. In `use` and `ask`, call `find`. It returns an iterator to the row, or `end()` when the name is missing, and it never changes the map.

## Writing The Solution

Make one `CouponBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(d).

Common mistake: writing `if (book[name] == 0)` to test for coupons; the test itself creates the row.

**Brackets on a map write as well as read; to only look, use `find`.**
