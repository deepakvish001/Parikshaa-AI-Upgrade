Find the quote with the lowest price **per kilogram**, when packs and prices come in different units.

A chain of medicine shops buys glucose powder. Suppliers quoted `500 g` for `₹62.50`, `1.5Kgs` for `Rs 190` and `250gm` for `3100 paise`, and the buyer picked the wrong one.

**Write `best_quote(quotes)`.** Each quote is a dict with `supplier`, `pack` and `price`. Capital letters do not matter, and spaces may stand between the number and the word or sign.

- **Pack:** a whole number of grams (`g`, `gm`, `gms`, `gram`, `grams`), or a number of kilograms (`kg`, `kgs`) with up to three digits after the dot.
- **Price:** `₹` or `Rs` and then rupees with up to two digits after the dot, or a whole number and then `paise`.

Compare the **exact** costs. If two are equal, take the quote that comes first in the list.

**Return a dict:** `supplier`, the cheapest one, and `paise_per_kg`, its cost per kilogram in paise. Round only this number: to the nearest paisa, half a paisa up.
