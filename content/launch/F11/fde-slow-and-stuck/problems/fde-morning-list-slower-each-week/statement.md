A wedding card printer keeps orders in our system and customers in an older one, the customer desk. Each morning Irfan at the counter opens the list of today's orders, with a name and a phone number beside each.

**What the customer saw.** "In June the list came at once. Now, in the season, it has 400 orders and I drink two cups of tea before it is there. The list is right, only slow." One call to the customer desk takes a third of a second, no matter how much you ask for in it.

**`morning_list(orders, desk, most)` should** return one row for each order, in the same order: a dict with `no`, `name` and `phone`.

- An order has `no` and `customer`, the customer's id. A sale over the counter has `customer` `None`: its `name` is `"counter sale"` and its `phone` is `None`.
- `desk.customers(ids)` is one call. It takes a list of **1 to `most`** ids and returns a list of dicts with `id`, `name` and `phone`, **sorted by `id`**, whatever order you asked in. An id that the desk does not know is simply not in the answer.
- An order whose customer the desk does not know stays in the list: its `name` is `"not found"`, its `phone` is `None`.
- **Limit:** if the orders name `d` different customers, make at most `d / most` calls, rounded up. Without a customer to ask for, make no call.

The program runs, and its rows are right. **Repair `morning_list` so that it keeps the limit.** The program around it plays the desk and counts the calls. When a rule of the desk is broken, it prints `stopped` and the reason instead of the list.
