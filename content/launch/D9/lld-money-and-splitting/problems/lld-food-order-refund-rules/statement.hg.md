**`Restaurant`, `DistanceFee`, `StageRefund` aur `FoodApp` likho**: khaane ki app ka core, cart se refund tak. Saara paisa poore rupaye mein hai.

Do interfaces diye hue hain: `DeliveryFee` jisme `fee(food, km)` hai, aur `RefundRule` jisme `refund(stage, food, fee)` hai. `food` dishes ka daam hai.

- `DistanceFee(perKm, freeFrom)`: `km * perKm`, par `food` kam se kam `freeFrom` ho to `0`.
- `StageRefund(percent)`: `placed` stage mein sab kuch, `food + fee`. `cooking` mein `fee` aur `food` ka `percent` %, neeche round karke. `onway` mein `0`.
- `Restaurant(name, km)`:
  - `setDish(dish, price)` dish jodta hai ya uska daam badalta hai.
  - `removeDish(dish)` `false` deta hai agar wo menu par nahi hai.

`FoodApp(fee, rule)`:

- `addRestaurant(restaurant)`, `addRider(name)`: naam pehle se ho to `false`.
- `setFee(fee)`, `setRule(rule)`: ab se place hone wale orders ke liye. **Place ho chuka order apna bill aur apna refund rule rakhta hai.**
- `addToCart(customer, restaurant, dish, quantity)` ko restaurant ka naam milta hai aur wo ek word deta hai: aisa restaurant ya dish na ho to `no_dish`, warna cart mein kisi aur restaurant ki dishes hon to `other_restaurant`, warna `ok`. Wahi dish phir aaye to quantity badhti hai.
- `cartTotal(customer)`: dishes aaj ke daam par; jo menu se hat gayi wo `0` ginti hai.
- `clearCart(customer)` use khaali karta hai.
- `place(customer)`: order ka number `1`, `2`, `3`, … deta hai aur cart khaali karta hai. Cart khaali ho ya uski koi dish menu se hat gayi ho to `0` deta hai aur kuch nahi badalta.
- `cook(id)`: `placed` se `cooking`. `deliver(id)`: `onway` se `delivered`. Kisi aur stage mein: `false`.
- `pickUp(id)`: `cooking` se `onway`, us khaali rider ke saath jo sabse der se ruka hai. Uska naam deta hai, ya `-` agar stage galat ho ya koi khaali na ho. `deliver` ya `cancel` ke baad wo line ke end mein jaata hai.
- `cancel(id)`: `placed`, `cooking` ya `onway` se `cancelled`. Order ke rule ka refund deta hai, par bill se zyada kabhi nahi; cancel na ho sake to `-1`.
- `status(id)`: stage, ya `unknown`. `bill(id)`: `food + fee`, anjaan ho to `0`.
- `earned()`: saare bills minus saare refunds.

Anjaan number ko galat stage ki tarah hi mana kiya jaata hai. Python mein: `set_dish`, `add_to_cart`, `pick_up` waghairah.

Python mein methods ke naam `remove_dish`, `add_restaurant`, `add_rider`, `set_fee`, `set_rule`, `cart_total` aur `clear_cart` hain.
