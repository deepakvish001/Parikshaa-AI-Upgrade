**Write the classes `Basket`, `FreeUnits`, `ItemPercent`, `PairPrice` and `OfferDesk`**, which make the bill of a shop with many running offers.

Two interfaces are given. `BasketView` is what an offer may see of a basket: `count(item)`, `price(item)` and `total()`. `Offer` has `name()` and `saving(basket)`: how many rupees this offer alone would take off that basket.

- `Basket()` is a `BasketView` and starts empty:
  - `put(item, price, count)` adds units. The new price then holds for **all** units of that item in the basket.
  - `take(item, count)` removes units and returns true. With fewer than `count` units there it returns false and changes nothing.
  - `count(item)` and `price(item)` are `0` when no unit is there. `total()` is the price of everything.
- `FreeUnits(name, item, buy, free)`: in every full set of `buy + free` units of the item, `free` units cost nothing.
- `ItemPercent(name, item, percent)`: `percent` % of the price of all units of the item, rounded down.
- `PairPrice(name, first, second, price)`: one unit of each together cost `price`. It makes as many pairs as it can; when a pair is not cheaper this way, the saving is `0`.
- `OfferDesk()`:
  - `addOffer(group, offer)` starts an offer in a group.
  - `endOffer(name)` ends the running offer with that name and returns true; false when there is none.
  - `bill(basket)` returns a list of words, as below.

**Of each group only the offer with the largest saving counts**; of equal ones, the one added first. The groups are gone through in alphabetical order (`-`, then digits, `_`, letters), and their savings add up. Every saving is worked out on the whole basket, but a group cannot take off more than is still left to pay: then its saving is cut to what is left.

The bill is `total:T`, then `name:saving` for each group whose saving is above `0` after the cut, then `pay:P`. It changes no basket, and one desk serves many baskets.

The program has an offer of its own, `BigBasket`.

In Python: `add_offer`, `end_offer`.
