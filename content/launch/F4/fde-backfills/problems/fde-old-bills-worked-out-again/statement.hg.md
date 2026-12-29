Bijli board ka tariff order batata hai ki naye prices kis din se lagte hain. June mein ek order sign hua jo April se lagta hai, isliye April aur May mein gaye bills phir se nikaalne hain. Finance head ko bharosa nahi: "Pehle saabit karo ki tumhara program hamare purane bills sahi nikaalta hai. Phir batao kaun kitna dega."

Order ek dict hai jismein `signed` aur `from` (din), `fixed` (har bill par paise) aur `slabs` hain, `[upto, price]` ki list: `upto` tak ki units `price` paise ki ek padti hain, uske baad ki units agle slab ki hain, aur aakhri `upto` `None` hai. `[[50, 300], [None, 500]]` ke saath 70 units ka matlab 50 × 300 + 20 × 500.

**Bill par kaunsa order lagta hai?** Jin orders ko dekh rahe hain unmein se wo jinka `from` meter **read** hone ke din ke baad nahi hai; unmein se wo jiska `from` sabse baad ka hai; kai orders ka `from` ek hi ho to wo jo sabse baad mein `signed` hua.

**`go_over(orders, bills)` likho.** Bill mein `id`, `read_on`, `printed_on`, `units` aur `amount` hai, yaani jo chhapa tha. Har bill ke liye, kram se, `id` aur `due` wala dict return karo:

- Pehle use waise nikaalo jaisa wo **tab** tha: sirf wo orders dekho jo `printed_on` ko ya usse pehle sign hue. Agar ye chhape hue `amount` ke barabar nahi, ya koi order nahi lagta, to `due` `"check"` hai: is par kisi se paise nahi maange jaayenge.
- Warna use waise nikaalo jaisa wo **ab** hai, saare orders dekh kar. `due` hai ye amount minus chhapa hua: 0 se zyada to customer dega, 0 se kam to board.

Din `"2025-04-01"` jaise text hain aur `<` se compare ho sakte hain.
