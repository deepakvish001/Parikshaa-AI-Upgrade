Count, city by city, how many users reached each step of a view, cart, pay funnel.

`users` has the columns `user`, `city`; `events` has `user`, `minute`, `step` (`view`, `cart` or `pay`). The events are in no order.

- A user **reached cart** if they have a `view` and a later `cart`, where the cart is at a **strictly later minute** and at most `w` minutes after that view.
- A user **reached pay** if they have a `view`, a `cart` and a `pay` at strictly increasing minutes, with the pay at most `w` minutes after that view.
- Any of the user's views can be the one that starts the chain.

**Write `city_funnel(users, events, w)`.** **Return a DataFrame** with one row per city of `users`, **cities in alphabetical order**, with the columns:

- `city`
- `viewed`: users of the city with at least one `view`
- `carted`: users who reached cart
- `paid`: users who reached pay
- `rate`: `paid / viewed`, missing (NaN) if `viewed` is 0

The program prints `rate` with 4 decimals and `NaN` for a missing value.
