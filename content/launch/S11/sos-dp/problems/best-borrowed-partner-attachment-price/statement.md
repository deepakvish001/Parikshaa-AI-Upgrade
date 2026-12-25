Farmers of one village keep a list of `n` tractor attachments. A tractor has `m` hook points, numbered `0` to `m - 1`. Attachment `i` is described by three numbers:

- `a[i]`: bit `j` is `1` when it uses hook point `j`,
- `f[i]`: the farmer who owns it,
- `v[i]`: its price.

The owner of attachment `i` wants to **borrow** one more attachment and mount both at once. The borrowed one must belong to a **different farmer**, and the two must **not use a common hook point**.

**For every attachment `i`, find the largest price of an attachment that can be borrowed for it, or -1 if there is none.**

Write the function `bestPartner(m, a, f, v)` (in Python and C: `best_partner`) that returns the `n` answers in order.
