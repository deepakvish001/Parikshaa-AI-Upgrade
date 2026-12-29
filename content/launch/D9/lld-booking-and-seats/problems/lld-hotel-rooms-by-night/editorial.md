## Problem

**Sell rooms by the night, let bookings move, and keep the prices that were agreed.**

```text
Input                Output
9                    yes
type double 1 1000   1
book double 3 5      0
book double 4 6      2
book double 5 6      yes
season 10 12 50      1500 1500
change 2 10 12       0
prices 2             1000 1000
free double 3 6
prices 1
```

Nights 3 and 4 belong to booking 1, so a stay over night 4 is refused. Booking 2 leaves night 5 for nights 10 and 11, and both are new, so the season's price counts.

## Understand The Problem

- The day of leaving is not a night, so two guests can share that day.
- The room type knows how many rooms are taken; the booking knows its nights and what they cost.
- A tariff is only asked when a night comes into a booking.

> **Note:** Rooms of one type are alike, so a count for each night is enough.

## Coming Up With The Solution

### Example 1: the last single room

One room at 100, booked for nights 5 to 7. The guest wants nights 6 to 8. Nights 6 and 7 are hers already, night 8 is free: it fits. Night 5 is given back, night 8 gets today's price, and nights 6 and 7 stay at 100.

**Why this example?** The hotel looks full on nights 6 and 7, but only because of this booking.

### Brute force

Keep a list of bookings and count for each night how many cover it. That is right, but every question walks over all bookings, and the price rule has no home.

### Optimal

Three small classes. `RoomType` counts by night, `Booking` holds a map from night to agreed price, `Hotel` finds the objects and hands over the present tariff. `Booking` has two methods: does it fit, and move. A new booking moves from no nights, a cancelled one moves to no nights, so the counting stands in one place and cannot differ between three commands. A new tariff is a new class, and `Hotel` stays as it is.

```text
   Hotel ----------------> «interface» Tariff
   addType, setTariff           nightPrice(base, day)
   free, book, change             ^          ^
   cancel, prices                 |          |
     |          |               Plain      Season (the program's)
     | 0..*     | 0..*
     v          v
  RoomType <-- Booking
  rooms, base   nights: day -> agreed price
  taken by day  fits(days), moveTo(days, tariff)
```

## Writing The Solution

Make one `Hotel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a command, with n nights and the extra space is O(b · n).

Common mistake: Writing change as cancel and then book. When the new dates are full, the guest has lost the old ones, and the agreed prices are gone even when it works.

**Check the whole move first, then make it in one step.**
