For each ward, list the `k` patients with the highest temperature.

**Write the function `hottest(readings, k)`.** `readings` can be read **only once**, and gives tuples `(ward, patient, temp)` in the order they were noted; `temp` is in tenths of a degree.

**Return a list** of `(ward, names)` pairs, one for each ward, in the order in which the wards first appear. `names` holds at most `k` patient names, hottest first; among equal temperatures, **the one noted earlier comes first**.
