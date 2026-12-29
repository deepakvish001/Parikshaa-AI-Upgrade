A chain of medicine shops buys glucose powder for all its shops together. The suppliers sent their prices on chat, each in its own units: `500 g` for `₹62.50`, `1.5Kgs` for `Rs 190`, `250gm` for `3100 paise`. The buyer compared them by eye and ordered from the wrong one.

**Write `best_quote(quotes)`.** Each quote is a dict with `supplier`, `pack` and `price`. Return a dict with the `supplier` whose powder costs least **per kilogram**, and `paise_per_kg`, that cost in paise.

- A pack is a number and a unit, with or without spaces between. The unit is `g`, `gm`, `gms`, `gram` or `grams` for grams, and `kg` or `kgs` for kilograms, in capital or small letters. Grams are whole. Kilograms can have up to three digits after the dot.
- A price is `₹` or `Rs` and then rupees, with up to two digits after the dot, or a whole number and then `paise`. Spaces may stand between, and capital letters do not matter.
- Compare the **exact** costs. If two are exactly equal, take the quote that comes first in the list.
- Round only the number you return: to the nearest paisa, and half a paisa goes up.
