**Repair the three partners `CyclePartner`, `VanPartner` and `DronePartner`, and write `Dispatcher`**, which sends every parcel with the cheapest partner.

The interface `Partner` is given. Its promise holds for **every** parcel of `1` to `20000` grams and every way of `1` to `60` km:

- `quote(grams, km)`: the price in whole **rupees**, at least `1`. It never refuses and changes nothing.
- `book(id, grams, km)`: true, and `due()` grows by the quote. When `id` is already booked with this partner it returns false and changes nothing.
- `cancel(id)`: true, and `due()` falls by exactly what that booking added; the id is free again. For an id that is not booked it returns false.
- `due()`: the rupees for all open bookings.

The prices, all without parameters in the constructor:

- Cycle: a trip carries up to `5000` grams, and a heavier parcel goes in several trips. Each trip costs `10 + 2 * km`.
- Van: `60 + km`, plus `4` for each started kilogram (1000 grams). A parcel under `2000` grams is charged like one of `2000`.
- Drone: `2550` **paise** for each started 20 km and `1` paisa for each gram. The sum is rounded up to whole rupees.

`Dispatcher()` has:

- `addPartner(name, partner)`: names are new each time.
- `send(id, grams, km)`: books the partner with the lowest quote, at a tie the one added first, and returns its name. It returns `"-"` and does nothing when there is no partner, or when `id` was sent and not cancelled, no matter with whom.
- `cancel(id)`: cancels with the partner that has the parcel and returns true; false for an id that is not on its way.
- `total()`: the sum of `due()` over all partners.

Your part holds the old partners. Each asks for more than was promised, or gives back less. The program has a partner of its own, `Walker`, and one test that it runs on every partner.

In Python the method is `add_partner`.
