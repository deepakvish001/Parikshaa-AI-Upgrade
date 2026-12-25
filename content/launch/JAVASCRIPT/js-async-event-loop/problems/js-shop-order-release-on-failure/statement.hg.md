Ek online shop order ke liye saaman alag rakhti hai, phir paise leti hai. Koi bhi step fail ho sakta hai, aur tab kuch bhi alag rakha nahi rehna chahiye.

**`async function placeOrder(items, shop)` likho.** `items` item names ka array hai (naam repeat ho sakta hai). Shop ye deti hai:

- `shop.hold(item)` ek piece alag rakhta hai. Koi na bacha ho to `out of <item>` ke saath reject hota hai.
- `shop.pay(count)` `count` pieces ke paise leta hai. Ye `card declined` ke saath reject ho sakta hai.
- `shop.release(item)` ek rakha hua piece wapas rakhta hai.

Diye order mein pieces ek ek karke hold karo, phir ek baar pay karo. Koi step fail ho to ruk jao, jo pieces hold kiye hain unhe **sabse naya pehle, ek ek karke** release karo, aur `failed: <message>` par resolve karo. Warna `ok` par resolve karo. `placeOrder` kabhi reject nahi hona chahiye, aur saare release poore hone ke baad hi resolve hona chahiye.

Function ke aas paas ka program likha hua hai aur har step khatam hone par use log karta hai.
