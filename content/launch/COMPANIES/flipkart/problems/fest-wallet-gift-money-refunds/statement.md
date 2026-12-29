**Write the class `Wallet`, which carries out the commands below and returns the reply to each one.** The starter's `main` reads the commands, calls your class and prints every reply.

Every user has **cash** (money the user added) and **gift** money (from sponsors). Both start at `0`.

| Command | What it does | Reply on success | Errors |
|---|---|---|---|
| `OPEN u` | creates user `u` | `OK` | `ERR USER_EXISTS` |
| `ADD u a` | adds `a` to the cash of `u` | `OK` | `ERR NO_USER` |
| `GIFT u a` | adds `a` to the gift money of `u` | `OK` | `ERR NO_USER` |
| `PAY p u a` | user `u` pays `a`; the payment gets the number `p` | `OK g c` | `ERR PAYMENT_EXISTS`, `ERR NO_USER`, `ERR LOW_BALANCE` |
| `REFUND p a` | gives back `a` from payment `p` | `OK g c` | `ERR NO_PAYMENT`, `ERR TOO_MUCH` |
| `SEND u v a` | moves `a` of cash from `u` to `v` | `OK` | `ERR NO_USER`, `ERR SAME_USER`, `ERR LOW_BALANCE` |
| `BALANCE u` | shows the money of `u` | `cash gift` | `ERR NO_USER` |

Rules:

- With several errors, reply with the **first** one in the order of the table. A failed command changes nothing.
- `PAY` uses **gift money first**, then cash. It fails with `ERR LOW_BALANCE` if both together are less than `a`. `g` is the part taken from gift money and `c` the part from cash.
- A payment number is taken only by a **successful** `PAY`. After a failed one it may be used again.
- `REFUND` returns **cash first**: up to the cash this payment took and has not yet given back, then gift money. A payment may be refunded several times, but never more than it paid in total: otherwise `ERR TOO_MUCH`. `g` and `c` are the parts returned by this command.
- A refund goes to the user who paid.
- `SEND` can use only cash. `ERR NO_USER` applies if `u` or `v` does not exist.
