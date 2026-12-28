A garage wants one question that tells which scooters need a new engine: "is the odometer at most `cut` km?" Many odometers are broken, so their reading is missing (`nan`). All scooters with a missing reading must go **together** to one side, and you choose which.

For a pile with a share $p$ of scooters that need an engine, the Gini impurity is $G = 2p(1-p)$. A question sends $n_L$ of the $n$ scooters left and $n_R$ right, missing ones included, and its **fall** is

$$\text{fall} = G - \frac{n_L}{n} G_L - \frac{n_R}{n} G_R$$

**Write `cut_with_gaps(km, engine, least)`.** `km` is a 1-D float array with some `nan`, `engine` a 1-D array of 0 and 1. A scooter goes left when `km <= cut`.

- `cut` is the middle of two neighbouring **different** known readings. Each side needs at least `least` scooters, the missing ones counted on the side they are sent to.
- Return `(cut, side, fall)` with the largest fall; `side` is `"L"` or `"R"`, where the missing go. Falls closer than `1e-9` to the largest count as equal to it: then the smallest `cut` wins, then `"L"`.
- If **no** reading is missing, `side` is still needed for scooters that come later: give the side with more scooters, `"L"` when both have the same number.
- Return `None` when no question is allowed or the largest fall is below `1e-9`.

Do not change the inputs. The program around your function reads the cases and prints the results.
