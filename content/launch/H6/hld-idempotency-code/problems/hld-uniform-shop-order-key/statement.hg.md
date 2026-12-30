**Ek class `Once` likho jo school uniform ki shop ke aage khadi ho aur dobara aayi request ko uska pehla jawab de, bina doosra order banaye.**

Parent ka app har order par ek key lagata hai. Jawab na aaye, to wo wahi order usi key ke saath phir bhejta hai.

Program ek `Once(work, keep)` banata hai aur har request ke liye `handle(now, sender, key, body)` call karta hai. `now` seconds me hai aur kabhi peeche nahi jaata. `body` ek JSON text hai. `handle` ek text lautata hai.

`work(sender, body)` shop se order maangta hai. Wo shop ka jawab lautata hai (`order 5` ya `sold out`), ya `ShopDown` raise karta hai; tab shop ne kuch nahi kiya.

- **Nayi key:** `work` ko ek baar call karo, uska jawab rakho aur lautao. `sold out` bhi jawab hai, aur rakha jaata hai.
- **Rakhi hui key, wahi body:** rakha hua jawab lautao. `work` ko call mat karo.
- **Rakhi hui key, alag body:** `key used` lautao. `work` ko call mat karo; jo rakha hai wo waisa hi rehta hai.
- **`ShopDown`:** `try again` lautao aur kuch mat rakho. Key abhi bhi nayi hai.

Key apne sender ki hoti hai: kisi aur sender ki wahi key ek alag key hai.

Jis request par `work` ne jawab diya, uske samay se `keep` seconds tak wo jawab rakha jaata hai. `keep` ya zyada seconds beet jaayein, to key phir nayi hai. Repeat aane se ye samay badhta nahi.

2 bodies same hain jab unme wahi fields wahi values ke saath hon. Fields ke kram se fark nahi padta.

**Java, C++ aur JavaScript me.**

- Java: constructor `Once(Shop shop, int keep)` hai, aur shop ko `shop.work(sender, body)` se call karte ho.
- `ShopDown` har language me ek exception hai: yahan wo raise nahi, throw hota hai, aur tum use catch karte ho.
- Body padhne ke liye: Java me `Wish.read(body)` aur C++ me `readWish(body)` ek `Wish` dete hain, jisme `item` aur `count` hain; JavaScript me `JSON.parse(body)` hai.
