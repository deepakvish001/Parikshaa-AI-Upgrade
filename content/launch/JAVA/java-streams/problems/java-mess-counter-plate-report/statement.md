Write `static List<String> counterReport(List<Order> orders)`, with `record Order(String counter, List<String> dishes)`. There are `n` orders, and an order may list **no dishes**.

Return one line per counter that has at least one order, counters in alphabetical order:
`counter orders plates menu`

- `orders`: orders at that counter.
- `plates`: dishes served there (repeats count).
- `menu`: the **different** dishes served there, sorted alphabetically, joined by commas; `-` if none.
