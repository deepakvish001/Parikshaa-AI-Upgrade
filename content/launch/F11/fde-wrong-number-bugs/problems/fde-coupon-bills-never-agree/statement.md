A bakery chain sells bread, buns and cakes, and the tax rate depends on the item. Sometimes a customer has a coupon. Sometimes a customer pays a part with a gift card.

**What the customer saw.** "On days without coupons our till and our accountant agree to the paisa. As soon as a coupon is used, the till asks for a few rupees more than the accountant's sheet. Regular customers have begun to check their slips."

**`till_slip(lines, coupon, card)` should** follow the accountant's rules, in whole paise.

1. The goods of a line cost `qty * price`. `price` is without tax.
2. A coupon lowers the price of the goods. `coupon_off` says by how much in all, and `spread` divides this sum among the lines in proportion to their goods. **Both are right.**
3. Tax is due on what the goods cost the customer after the coupon. For each `rate` on the bill, add up what is left of its lines and take `rate` percent of that sum, to the nearest paisa, a half goes up.
4. The customer owes the goods, less the coupon, plus the tax.
5. A gift card is money, not a lower price. It holds `card` paise and pays as much of what is owed as it can. It does not change the tax.

Return a dict with `lines`, a list of `[item, goods, share]` with the share of the coupon; `tax`, a dict from each rate on the bill, as text, to its tax; `card`, what the gift card paid; and `to_pay`, what is left for the customer.

The program runs. **Find what is wrong and repair `till_slip`.**
