**`go_over(orders, bills)` likho**: pichhli date se lage tariff order ke baad purane bijli bills phir se nikaalo, aur batao ki har ek par kitna baaki hai.

June mein board ne ek order sign kiya jo April se lagta hai, jabki bills ja chuke the. Finance head kehte hain: pehle saabit karo ki tumhara program purane bills sahi nikaalta hai.

Order ek dict hai:

- `signed` aur `from`: din;
- `fixed`: har bill par paise;
- `slabs`: `[upto, price]` ki list. `upto` tak ki units `price` paise ki ek padti hain, uske baad ki units agle slab ki hain, aur aakhri `upto` `None` hai. `[[50, 300], [None, 500]]` ke saath 70 units ka matlab 50 × 300 + 20 × 500.

**Bill par jo order lagta hai**: dekhe ja rahe orders mein se wo jinka `from` meter **read** hone ke din ke baad nahi; unmein se sabse baad ka `from`; `from` ek hi ho to jo sabse baad mein `signed` hua.

Bill mein `id`, `read_on`, `printed_on`, `units` aur `amount` hai, yaani jo chhapa tha. Har bill do baar nikaalo:

1. **Tab**, sirf un orders se jo `printed_on` ko ya usse pehle sign hue. Ye chhape hue `amount` ke barabar nahi, ya koi order nahi lagta, to `due` `"check"` hai.
2. Warna **ab**, saare orders se. `due` hai ye amount minus chhapa hua. 0 se zyada to customer dega, 0 se kam to board.

**Dicts ki list return karo** jinmein `id` aur `due` hon, har bill ke liye ek, kram se.

Din `"2025-04-01"` jaise text hain aur `<` se compare ho sakte hain.
