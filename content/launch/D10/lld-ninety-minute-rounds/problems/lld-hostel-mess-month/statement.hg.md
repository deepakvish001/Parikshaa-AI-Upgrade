**`Mess` class likho**, jo ek mahine tak hostel ka mess chalati hai: menu, vote, chhutti aur bill. Madad ke liye apni classes khud bana sakte ho.

`Plan` interface diya hua hai: `cost(price)` batata hai ki us daam ki dish par student kitna deta hai. Program ke paas apne plans hain.

`Mess(days, least)` mein din `1` se `days` tak hain. Shuru mein aaj din `1` hai.

- `addDish(dish, price)`: dish pehle se ho to false.
- `setPrice(dish, price)`: har us din ka daam jo abhi khatm nahi hua. Dish pata na ho to false.
- `join(student, plan)`: aaj se khaata aur paise deta hai. Naam pehle se ho to false.
- `setMenu(day, dish)`: ek din ki dish rakhta ya badalta hai. Dish pata na ho ya din aaj se `days` ke beech na ho to false.
- `vote(student, day, dish)`: har student ka har din ek vote; naya vote purane ki jagah leta hai. Koi naam pata na ho ya din aaj se `days` ke beech na ho to false.
- `closeVote(day)`: sabse zyada vote wali dish menu banti hai aur return hoti hai; barabari par jo dish pehle judi. **Us din chhutti par rahne walon ke vote nahi gine jaate.** Koi vote na gina jaaye ya din aaj se `days` ke beech na ho to `-` return karta hai aur menu waisa hi rehta hai. Iske baad us din ke vote mit jaate hain.
- `applyLeave(student, from, to)`: jo pehle fit ho wahi return karta hai: student pata nahi to `unknown`, aaj ≤ `from` ≤ `to` ≤ `days` na ho to `days`, `least` din se kam ho to `short`, uski kisi aur chhutti se koi din mile to `clash`, warna `ok`. Chhutti ke din free hain.
- `comeBack(student)`: jis chhutti mein aaj aata hai wo kal hi khatm maani jaati hai. **Agar uske `least` se kam din bache, to wo cancel hoti hai aur uske beete din bill mein judte hain.** Student pata na ho ya aaj chhutti par na ho to false.
- `endDay()`: aaj kitne students ne khaya ye return karta hai, phir agla din shuru hota hai. Bina menu ka din `0` deta hai aur uska koi paisa nahi. Din `days` khatm hone ke baad `-1` return karta hai.
- `sheet(student)`: `day:dish:rupees` ki nayi list, har us khatm din ke liye jiska wo paisa deta hai, chahe `0` rupaye, din ke kram mein; student pata na ho to khaali. Program print karke is list ko khaali kar deta hai.
- `bill(student)`: usi sheet ka jod, student pata na ho to `-1`.

Khatm hua din apni dish aur daam wahi rakhta hai. Python ke naam: `add_dish`, `set_price`, `set_menu`, `close_vote`, `apply_leave`, `come_back`, `end_day`.
