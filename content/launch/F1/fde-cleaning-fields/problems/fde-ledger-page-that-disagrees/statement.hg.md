Ledger ke panne ke amounts padho, unhe jodo, aur wo rows dhoondo jinka chhapa hua balance galat hai.

Dawa dukaanon ki ek chain har supplier ka ek panna rakhti hai, aur har accountant ne paisa apne tareeke se type kiya. Panne par ek opening balance hai aur rows hain, har row mein `amount` aur uske baad chhapa hua `balance`.

Paisa aise likha hai:

- Aage `₹`, `Rs` ya `Rs.` ho sakta hai, aur number ke baad `/-`: `Rs.1,250/-` yaani 1250 rupees.
- Commas ka koi matlab nahi, kahin bhi hon: `1,25,000.50` aur `125,000.50` ek hi hain.
- Dot ke baad ek ya do digits hote hain: `300.5` yaani 300 rupees 50 paise.
- Amount minus hai jab number ke aage `-` ho, **ya** wo brackets mein ho, **ya** uske baad `Cr` ho. Do ek saath hon to bhi minus ek hi hai: `(450.00) Cr` yaani minus 450. `Dr` ka matlab plus hai.
- Akela `-` zero hai. Bade letters aur spaces se fark nahi padta.

**`check_page(opening, rows)` likho. Ek dict return karo:**

- `moved`: saare amounts ka jod, paise mein.
- `wrong`: galat rows ke numbers, 1 se gine hue. Row sahi hai jab uska balance, upar wali row mein **chhape** balance (row 1 ke liye: opening balance) aur uske apne amount ka jod ho.
