List the clients whose orders never got through, with the numbers of those orders.

A stock broker's order gateway had a bad half hour: 900 failed tries. The customer desk has only four people and asks: "**Whom** do we call, and about which orders?"

**Write `whom_to_call(tries)`.** `tries` has one record for each try, in time order:

`{"client": "AM-204", "order": 3, "result": "ok"}`

- `result` is `"ok"`, `"refused"` or `"timeout"`.
- The app repeats an order by itself, so one order can have many records.
- An order **got through** if at least one of its tries is `"ok"`, whatever came before or after.
- Each client numbers its own orders 1, 2, 3, … So order 3 of `AM-204` and order 3 of `BK-17` are different.
- `client` is `null` when the gateway tested itself. Leave these records out.

**Return a list** with `{"client": ..., "orders": [...]}` for each client who has an order that did not get through. `orders` holds the numbers of those orders, each once, smallest first.

Most lost orders come first; on a tie, the smaller client code (plain string order).
