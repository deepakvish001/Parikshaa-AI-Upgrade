A grocery shop writes `n` slips in its credit book. A slip holds a customer's name and an amount: positive when the customer takes goods on credit, negative when money is paid back.

**Write `static List<String> ledger(List<Slip> slips)`**, where `Slip` is `record Slip(String name, int amount)`. A customer's balance is the sum of all their amounts. Return a line `name balance` for every customer whose balance is **not zero**, in alphabetical order of name. After them add one last line `total T`, where `T` is the sum of all balances. A balance can be negative and can be too large for an `int`.
