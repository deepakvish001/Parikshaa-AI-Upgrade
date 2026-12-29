A stock broker's order gateway had a bad half hour after the market opened. The log holds 900 failed tries. The head of the customer desk has four people and four phones, and asks you: "**Whom** do we call, and about which orders?"

The gateway wrote one record for each try, in time order:

`{"client": "AM-204", "order": 3, "result": "ok"}`

- `result` is `"ok"`, `"refused"` or `"timeout"`.
- The broker's app tries the same order again by itself, so one order can have many records.
- An order **got through** if at least one of its tries is `"ok"`. It does not matter what came before or after that try.
- Each client's app numbers its own orders 1, 2, 3, … So order 3 of `AM-204` and order 3 of `BK-17` are two different orders.
- `client` is `null` when the gateway tested itself. Leave these records out.

**Write `whom_to_call(tries)`.** Return a list with one dict for each client who has at least one order that did not get through: `{"client": ..., "orders": [...]}`. `orders` holds the numbers of those orders, each once, smallest first.

The client with the most lost orders comes first. If two clients have equally many, the smaller client code comes first (plain string order).
