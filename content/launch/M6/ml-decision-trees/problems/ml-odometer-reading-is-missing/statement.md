Find the best split on odometer readings when many are missing (`nan`). All missing ones must go **together** to one side, and you choose which.

With share $p$ of scooters needing an engine, $G = 2p(1-p)$. A question sends $n_L$ of $n$ scooters left and $n_R$ right, missing ones included, and its **fall** is

$$\text{fall} = G - \frac{n_L}{n} G_L - \frac{n_R}{n} G_R$$

**Write `cut_with_gaps(km, engine, least)`.** `km` is a 1-D float array with some `nan`, `engine` a 1-D array of 0 and 1. A scooter goes left when `km <= cut`.

- `cut` is the middle of two neighbouring **different** known readings. Each side needs at least `least` scooters, the missing counted on their side.
- **Return `(cut, side, fall)`** with the largest fall; `side` is `"L"` or `"R"`, where the missing go. Falls closer than `1e-9` to the largest are equal: then the smallest `cut` wins, then `"L"`.
- If **no** reading is missing, `side` is still needed for later scooters: the side with more scooters, `"L"` when equal.
- Return `None` when no question is allowed or the largest fall is below `1e-9`.

Do not change the inputs.
