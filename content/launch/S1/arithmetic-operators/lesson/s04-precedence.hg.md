Jab ek line me kai operators hon, computer ek kram follow karta hai, jise **precedence** kehte hain:

1. Pehle brackets `( )`.
2. Phir `*`, `/` aur `%`, baayein se daayein.
3. Phir `+` aur `-`, baayein se daayein.

Isliye `2 + 3 * 4` hai `2 + 12 = 14`, aur `(2 + 3) * 4` hai `5 * 4 = 20`. Ek hi level ke operators baayein se daayein chalte hain: `10 - 4 - 3` hai `(10 - 4) - 3 = 3`, aur `20 / 2 * 5` hai `(20 / 2) * 5 = 50`, `20 / 10 = 2` nahi.

Poore numbers ka ek aam jaal: `price * 30 / 100` aur `price / 100 * 30` maths me same dikhte hain, par code me nahi. Price 50 ke liye: `50 * 30 / 100 = 1500 / 100 = 15`, jabki `50 / 100 * 30 = 0 * 30 = 0`. Poore number ka percentage chahiye to **bhaag se pehle guna karo**.

> **Note:** Kram pakka na ho to brackets laga do. Inki koi keemat nahi aur code padhna aasan ho jaata hai.
