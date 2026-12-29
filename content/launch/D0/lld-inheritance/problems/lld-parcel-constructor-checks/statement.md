**Write the class `Parcel` and its children `FragileParcel` and `ColdParcel`**, whose constructors refuse wrong values, the parent's check first.

The interface `Desk` is given. Its method `nextNumber()` gives the next free parcel number. The program makes the desk and hands it in.

`Parcel(desk, weight)` does two things in this order:

1. `weight` must be from `1` to `30`, otherwise the parcel is refused with the word `weight`, and no number is taken.
2. It takes one number from the desk and keeps it.

A child first does everything a `Parcel` does, and then its own check:

- `FragileParcel(desk, weight, layers)`: `layers` must be at least `2`, otherwise refused with `layers`.
- `ColdParcel(desk, weight, hours)`: `hours` must be from `1` to `48`, otherwise refused with `hours`.

So a parcel that only the child's check refuses **has used up a number**, and nobody gets that number again. If both values are wrong, the word is `weight`.

To refuse, throw from the constructor with that word as the message: `ValueError` in Python, `IllegalArgumentException` in Java, `invalid_argument` in C++, `Error` in JavaScript.

Each parcel has two methods:

- `number()` returns its number.
- `charge()` returns `40` for each kilogram; a fragile parcel adds `15` for each layer, a cold one `5` for each hour.

The program has its own `GiftParcel`, a child of your `FragileParcel`, with one more check after yours.

In Python the desk's method is `next_number`.
