Backspace aur delete-word wali keys type karne ke baad bacha message nikaalo.

- `_` **space** type karta hai (spaces `_` likhe jaate hain).
- `<` **backspace** hai: aakhri character mitata hai. Khaali message par kuch nahi.
- `^` **aakhri word** mitata hai: pehle end ke saare spaces, phir end ke saare letters, pichle space ya shuru tak. Wo pichla space **rehta hai**. Khaali message par kuch nahi.
- Baaki har key `a` se `z` ka letter hai, jo end me judta hai.

`t` key strings hain. **Har ek ka aakhri message print karo, ya kuch na bache to `EMPTY`.**

Jaise `aaj_mess__^canteen_chaloo<` me `aaj_mess__` ke baad `^` do spaces aur `mess` mitata hai, `aaj_` bachta hai. Phir `canteen_chaloo` type hota hai aur `<` aakhri `o` mitata hai: `aaj_canteen_chalo`.

`typeMessage(keys)` likho (Python aur C me: `type_message`). Ye `O(len(keys))` time me chale: 800000 keys par `800000²` steps nahi.
