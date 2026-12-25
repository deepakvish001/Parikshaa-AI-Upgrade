## Problem

**Per city, count the users who viewed, reached cart and reached pay in order and in time, and give pay over view.**

```text
Input          Output
1              kota 2 1 1 0.5000
3 6 10         puri 0 0 0 NaN
ravi kota
sita kota
tara puri
ravi 0 view
ravi 20 view
ravi 25 cart
ravi 30 pay
sita 5 view
sita 5 cart
```

In `kota` two users viewed. Only `ravi` has a proper chain, starting at his second view. `puri` has no viewer, so its rate is NaN.

## Understand The Problem

- Order matters, and equal minutes are not an order.
- The window starts at the view that begins the chain, any view.
- A city without viewers still has a row.

> **Note:** a user is counted once, however many chains they have.

## Coming Up With The Solution

### Example 1: a second chance

Take w = 4 and views at 1 and 10, a cart at 8, another cart at 11 and a pay at 13. From view 1 the next cart is 8, which is 7 later: too late. From view 10 the next cart is 11 and the next pay 13, which is 3 after the view. The user reaches pay.

**Why this example?** looking only at the first view would miss it.

### Brute force

Try every view with every cart and every pay of the user. A user with thousands of events makes that far too slow.

### Optimal

For a fixed view, the earliest later cart leaves the most pays to choose from, and the earliest later pay is the best one. `merge_asof` finds exactly the next row in time per user. Do it from views to carts and from carts to pays, filter by the window, mark users with `isin`, and group the user table by city so that silent users and cities stay.

## Writing The Solution

Read the input, call `city_funnel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e log e + u log u) and the extra space is O(e + u).

Common mistake: checking only that the three steps exist, without their order.

**Chain forward, then count people, not events.**
