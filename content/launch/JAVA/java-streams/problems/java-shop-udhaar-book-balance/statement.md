Write `static List<String> ledger(List<Slip> slips)`, with `record Slip(String name, int amount)`. There are `n` credit book slips: positive amounts are goods taken on credit, negative is money paid back.

A customer's balance is the sum of their amounts. Return a line `name balance` for every customer whose balance is **not zero**, in alphabetical order, then one last line `total T`, the sum of all balances.

A balance can be negative and can be too large for an `int`.
