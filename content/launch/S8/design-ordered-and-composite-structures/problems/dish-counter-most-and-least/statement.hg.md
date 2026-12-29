Har dish ke orders ki count rakho aur sabse zyada aur sabse kam wali dish constant time me do.

Har dish ka ek number hai. Sirf wo dishes **board par** hain jinka kam se kam ek open order hai.

- `order(dish)`: dish ka ek order badhta hai. Uski nayi count lautao.
- `cancel(dish)`: dish ka ek order ghatta hai, agar koi hai. Uski nayi count lautao.
- `drop(dish)`: uske saare orders hatao. Lautao ki uske kitne the.
- `hottest()`: sabse zyada orders wali dish.
- `coldest()`: board par sabse kam orders wali dish.

Agar kai dishes ki wahi count ho, to `hottest` aur `coldest` dono wo dish lautate hain jiski count **is value par sabse haal me aayi**. Board khaali ho to dono `0` lautate hain. Jis call se kuch nahi badalta, wo badlav nahi ginti.

**Class `DishBoard` likho**, constructor `DishBoard()` aur ye paanch methods ke saath. Har call **constant time** me ho: dishes ya counts me dhoondhna mana hai. Python me yahi naam hain. C me constructor `board_new` hai aur `drop` ka naam `drop_dish` hai.
