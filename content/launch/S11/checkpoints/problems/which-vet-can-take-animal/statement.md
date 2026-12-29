For every animal, say whether some best plan gives it to vet `u_i`, and whether some best plan gives it to vet `v_i`.

- A hospital has `n` vets and `m` animals. Animal `i` can be operated only by vet `u_i` or vet `v_i`.
- Each vet does **at most one** operation, and each animal needs at most one vet.
- A **plan** gives some animals to vets under these rules. It is **best** if no other plan operates more animals.

The two answers may come from different best plans.

Write the function `vetChoices(n, u, v)` (in Python and C: `vet_choices`). **Return one string of two characters per animal: the first is `1` if `u_i` is possible, else `0`; the second says the same for `v_i`.**
