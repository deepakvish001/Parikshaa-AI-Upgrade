At the Shivpur post office, Meena packs `n` boxes. Writing `(` means she opens a new box, and `)` means she seals the box opened last that is still open. Every box is opened and sealed, so the whole record is a **balanced** string of `n` pairs.

A box may sit inside another, but the table is small: **at no moment may more than `d` boxes be open.** **Print every possible record, in dictionary order**, where `(` comes before `)`.

Write the function `bracketOrders(n, d)` (in Python and C: `bracket_orders`) that gives all of them.
