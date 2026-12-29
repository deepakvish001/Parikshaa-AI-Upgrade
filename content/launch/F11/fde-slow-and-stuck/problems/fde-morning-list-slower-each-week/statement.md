Repair `morning_list`, which shows today's orders with each customer's name and phone number, so that it makes few calls.

**What the customer saw.** "In June the list came at once. Now it has 400 orders and I drink two cups of tea before it is there. The list is right, only slow." Names and numbers live in an older system, the customer desk. One call to it takes a third of a second, no matter how much you ask for.

**`morning_list(orders, desk, most)` should return** one row for each order, in the same order: a dict with `no`, `name` and `phone`.

- An order has `no` and `customer`, the customer's id. A counter sale has `customer` `None`: its `name` is `"counter sale"` and its `phone` is `None`.
- `desk.customers(ids)` is one call. It takes a list of **1 to `most`** ids and returns dicts with `id`, `name` and `phone`, **sorted by `id`**, whatever order you asked in. An id that the desk does not know is not in the answer.
- An order whose customer the desk does not know stays in the list with `name` `"not found"` and `phone` `None`.
- **Limit:** if the orders name `d` different customers, make at most `d / most` calls, rounded up. Without a customer to ask for, make no call.

The program around it plays the desk and counts the calls. When a rule is broken, it prints `stopped` and the reason.
