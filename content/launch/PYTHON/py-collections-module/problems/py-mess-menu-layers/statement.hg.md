Ek mess ki ek **base** price list hai. Khaas din par upar prices ki ek nayi khaali parat rakhi jaati hai; uske upar aur parten rakhi ja sakti hain. Item ka price us **sabse upar** wali parat se liya jaata hai jisme wo ho.

**Class `Menu` likho.** `Menu(base)` ko base prices ki dictionary milti hai aur use wahi dictionary use karni hai.
- `new_day()`: upar ek nayi khaali parat rakho.
- `end_day()`: upar wali parat hatao aur `True` return karo. Sirf base bachi ho to `False` return karo aur kuch mat badlo.
- `put(item, price)`: **top** parat mein price set karo.
- `off(item)`: item ko **sirf top parat** se hatao aur `True` return karo. Top parat mein na ho to `False` return karo.
- `base_price(item, price)`: price base mein set karo, top parat kuch bhi ho.
- `get(item)`: price return karo, ya item kisi parat mein na ho to `None`.
- `count()`: kitne alag items dikh sakte hain, wo return karo.

Input padhne aur tumhari class ko call karne wala code likha hua hai.
