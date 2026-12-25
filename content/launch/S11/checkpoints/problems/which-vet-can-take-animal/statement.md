An animal hospital has `n` vets and `m` animals waiting for an operation today. Animal `i` can be operated only by vet `u_i` or by vet `v_i`. Each vet does **at most one** operation, and each animal needs at most one vet.

A **plan** gives some animals to vets under these rules. A plan is **best** if no other plan operates more animals.

**For every animal, say whether some best plan gives it to vet `u_i`, and whether some best plan gives it to vet `v_i`.** The two answers may come from different best plans.

Write the function `vetChoices(n, u, v)` (in Python and C: `vet_choices`) that returns one string of two characters for each animal: the first is `1` if vet `u_i` is possible and `0` if not, the second says the same for `v_i`.
