A hostel canteen packs parcels. An order has some dishes, and for each dish the counter knows how many plates were asked (`need`) and how many are ready (`have`). A dish is done when `have` is at least `need`.

**Write the function `orderStatus(items)`.** `items` is an array of objects `{ need, have }`. Return the string:

- `"empty"` if the order has no dishes,
- `"full"` if every dish is done,
- `"part"` if at least one dish is done, but not all,
- `"none"` if no dish is done.
