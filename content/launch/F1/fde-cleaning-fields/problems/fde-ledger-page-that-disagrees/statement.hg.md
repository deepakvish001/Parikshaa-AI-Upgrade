Dawa dukaanon ki ek chain har supplier ke liye ledger ka ek panna rakhti hai. Panne kai accountants ne type kiye, aur har ek ne paisa apne tareeke se likha. Naye system mein daalne se pehle tumhe har amount padhna hai aur wo rows dhoondni hain jahan panne ka apna jod hi galat hai.

Panne par ek opening balance hai aur rows hain, har row mein `amount` aur uske baad chhapa hua `balance`. Paisa aise likha hai:

- Aage `₹`, `Rs` ya `Rs.` ho sakta hai, aur number ke baad `/-` ho sakta hai: `Rs.1,250/-` yaani 1250 rupees.
- Commas ka koi matlab nahi, kahin bhi hon: `1,25,000.50` aur `125,000.50` ek hi hain.
- Dot ke baad ek ya do digits hote hain: `300.5` yaani 300 rupees 50 paise.
- Amount minus hai agar number ke aage `-` hai, **ya** wo brackets mein hai, **ya** uske baad `Cr` hai. Kuch accountants inme se do ek saath lagate hain: `(450.00) Cr` ek hi baar minus 450 hai, do baar nahi. `Dr` ka matlab plus hai.
- Akela `-` zero hai. Bade letters aur spaces se fark nahi padta.

**`check_page(opening, rows)` likho.** Ek dict return karo: `moved`, yaani saare amounts ka jod paise mein, aur `wrong`, yaani galat rows ke numbers. Rows 1 se gini jaati hain. Row galat hai jab uska chhapa hua balance, upar wali row mein **chhape** balance (row 1 ke liye: opening balance) aur uske apne amount ka jod na ho.
