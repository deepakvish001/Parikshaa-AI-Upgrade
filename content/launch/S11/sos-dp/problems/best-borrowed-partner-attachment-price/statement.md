There are `n` tractor attachments and `m` hook points, numbered `0` to `m - 1`. Attachment `i` uses hook point `j` when bit `j` of `a[i]` is `1`, is owned by farmer `f[i]`, and has price `v[i]`.

**For every attachment `i`, find the largest price of an attachment that can be borrowed for it, or -1 if there is none.**

The borrowed one must belong to a **different farmer**, and the two must **not use a common hook point**.

Write the function `bestPartner(m, a, f, v)` (in Python and C: `best_partner`) that returns the `n` answers in order.
