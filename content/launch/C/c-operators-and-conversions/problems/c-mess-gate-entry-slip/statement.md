**Write four functions** for a mess gate. Meals are `enum Meal { TEA, BREAKFAST, LUNCH, DINNER }`, with constant prices `0`, `30`, `65` and `55` rupees. A student has `coupons` and `wallet` money. Results are `enum Way { BLOCKED, FREE, BY_COUPON, BY_WALLET }`.

Three given checks **each print a letter when called**: `ask_card()` prints `C`, `ask_coupon()` prints `U`, `ask_wallet(price)` prints `W`.

- `price_of(meal)` returns the price.
- `gate(price)`: without a card the result is `BLOCKED`. With a card a free meal is `FREE`. Otherwise a coupon gives `BY_COUPON`, else enough money gives `BY_WALLET`, else `BLOCKED`. **Call a check only when its answer is still needed.**
- `meals_left(money, price)` returns how many such meals the money still buys, or `-1` for a free meal.
- `slip(way)` does what this old line does, with the two global counters, and returns `code`: `code = (visits++, blocked += way == BLOCKED ? 1 : 0, visits * 10000 + blocked);`

The program takes away the coupon or money after each visit.
