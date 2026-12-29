**Write `auditLedger(entries)`.** `entries` is an array of **strings**, each a whole number of paise, positive or negative, with up to 30 digits. Return an array of three strings:

1. the exact total of all entries;
2. the exact largest entry;
3. how many entries are **not** safe, that is, above `9007199254740991` or below `-9007199254740991`.

A normal JavaScript number holds whole numbers exactly only from `-(2^53 - 1)` to `2^53 - 1` (the **safe** ones); `2^53 - 1` is `9007199254740991`.

The program around your function prints the three strings on one line.
