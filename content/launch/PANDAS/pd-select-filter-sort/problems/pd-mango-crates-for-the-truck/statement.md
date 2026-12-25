A farm keeps a table `crates` with the columns `cid` (crate number), `fruit`, `field` and `kg`.

A crate goes on the truck when all of these hold:
- its `fruit` is one of the list `wanted`,
- its `field` is **not** one of the list `sprayed` (those fields were sprayed this week),
- its `kg` is at least `low` and **less than** `high`.

**Write the function `crates_to_load(crates, wanted, sprayed, low, high)`.** Return the rows of the crates that go on the truck, in the order of the table.

The program reads many test cases, calls your function once for each and prints the number of crates, their total weight and their numbers.
