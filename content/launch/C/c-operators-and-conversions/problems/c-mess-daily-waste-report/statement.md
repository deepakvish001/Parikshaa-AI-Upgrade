A hostel mess writes three numbers every day: plates `made`, plates `wasted` and the `price` of one plate in paise.

**Write three functions.**
- `lost_money(wasted, price)` returns `wasted * price` as a `long long`.
- `waste_percent(wasted, made)` returns `100 * wasted / made` as a `double`, with its fraction.
- `waste_grade(percent)` returns a letter: drop the fraction of `percent`, divide by `10` as integers, and count that many letters after `'A'`. So `0` to `9.99` is `A`, and `100` is `K`.

The program around them prints the report.
