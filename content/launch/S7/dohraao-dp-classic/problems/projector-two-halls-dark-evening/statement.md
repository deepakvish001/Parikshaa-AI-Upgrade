A small cinema has two halls but only **one projector**. For `n` evenings the manager knows what each hall would earn with the projector: hall 1 would earn `x[i]` rupees on evening `i`, and hall 2 would earn `y[i]` rupees. Only the hall with the projector earns.

Before evening 1 he places the projector in either hall, for free. On a later evening he may **move** it to the other hall. Moving takes the whole evening, so **nothing is earned that evening**, and from the next evening the projector works in the new hall. He may move it **at most `k` times** in all.

**Find the largest total earning.**

Write the function `mostEarned(k, x, y)` (in Python and C: `most_earned`) that returns this amount.
