Kanpur ke boys' hostel me Ravi ab bhi apne dada ji ka keypad phone use karta hai. Uski screen tooti hai, isliye wo har SMS bina dekhe type karta hai aur aakhir me hi padhta hai. Phone me teen khaas keys hain:

- `_` ek **space** type karta hai. (Hum spaces ko `_` likhte hain.)
- `<` **backspace** hai: ye message ka aakhri character mitata hai, letter ho ya space. Khaali message par kuch nahi hota.
- `^` **aakhri word** mitata hai: pehle message ke aakhir ke saare spaces, phir aakhir ke saare letters, pichhle space tak ya shuruaat tak. Wo pichhla space **rehta** hai. Khaali message par kuch nahi hota.

Baaki har key `a` se `z` tak ka ek chhota letter hai, aur wo message ke aakhir me type hota hai.

Tumhe `t` key strings milti hain, har SMS ki ek. **Har ek ke liye wo message print karo jo Ravi ke paas aakhir me bachta hai, spaces ab bhi `_` likh kar.** Agar kuch nahi bachta, to `EMPTY` print karo.

Example ke liye, `aaj_mess__^canteen_chaloo<` aise chalta hai. `aaj_mess__` ke baad `^` do spaces aur phir `mess` mitata hai, aur `aaj_` bachta hai. Phir `canteen_chaloo` type hota hai, aur `<` aakhri `o` mitata hai. Message `aaj_canteen_chalo` hai.

Ek function `typeMessage(keys)` likho (Python aur C me: `type_message`) jo aakhri message lautaye. Ek `^` bahut kuch mita sakta hai, par poori call `O(len(keys))` time me chalni chahiye: 800000 keys ki string ko `800000²` steps nahi lene chahiye.
