Ek shop mein `k` shelves hain, number 1 se. Har shelf par ek tarah ka item hai, uska price aur stock count.

**Class `Shelf` likho**, in members ke saath:

- `Shelf(price, stock)` shelf banata hai.
- `price` ko attribute ki tarah padha aur likha ja sakta hai. Sirf `1` se `10000` tak ke whole numbers allowed hain.
- `stock` ko attribute ki tarah padha aur likha ja sakta hai. Sirf `0` se `500` allowed hai.
- `value` hai `price * stock`. Ise padh sakte hain par **kabhi likh nahi sakte**.

Galat price ya stock par `ValueError` raise hona chahiye, constructor mein bhi. Mana ki gayi write ke baad purana number waisa hi rehta hai. `value` likhne par `AttributeError` aana chahiye.

Class ke aas paas ka program likha hua hai. Wo `q` commands chalata hai:

- `new i p s`: place `i` par nayi shelf banao. `ok` print hota hai, ya `bad` agar shelf nahi ban saki (tab place `i` par pehle wali cheez rehti hai).
- `price i x` aur `stock i x`: number likho. `ok` ya `bad` print hota hai.
- `sell i x`: `shelf.stock -= x` chalta hai. `ok` ya `bad` print hota hai.
- `value i x`: `shelf.value = x` try hota hai. `read only` print hota hai, ya `changed` agar write maan li gayi.
- `show i`: price, stock aur value print hote hain.

`new` ke alawa koi command bina shelf wali place par ho to `none` print hota hai.
