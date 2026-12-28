**Interviewer:** "Aaj training nahi, sirf hisaab. Railway platform par ek kiosk kahani likhta hai, ek baar mein ek word. Use shuru mein `p` words milte hain aur wo `T` words aur likhta hai. Batao iska kharch kitna hai, ek baar memory ke saath aur ek baar bina memory."

Model mein `L` ek jaisi layers hain. Ek word `d` numbers ki row hai. `h` heads hain; unmein se `g` ke paas apni keys aur values hain, aur baaki heads inhi se udhaar lete hain. Ek head `d / h` chauda hai, isliye ek word ki keys mein $s = g \cdot d / h$ numbers hain, aur uski values mein bhi $s$. Hum sirf multiplications ginte hain, chaar hisson mein:

- `tables`: har layer mein, har padha gaya word $d \times d$, $d \times s$, $d \times s$ aur $d \times d$ size ki tables se guzarta hai. Ek table ka kharch uske dono sizes ka guna hai.
- `looks`: har layer mein, jo padha gaya word $c$ words dekh sakta hai uska kharch $2 \cdot d \cdot c$ hai. Ek word khud ko aur apne se pehle ke saare words dekhta hai.
- `wide`: har layer mein, har padha gaya word $d \times f$ aur $f \times d$ size ki tables se guzarta hai.
- `guess`: har **likhe gaye** word ke liye ek baar, har layer mein nahi, $d \cdot v$, taaki word list ke saare $v$ words ko score mile.

**Bina memory**, har naye word se pehle kiosk ab tak ka poora text dobara padhta hai: shuru ke `p` words aur tab tak likhe saare words. **Memory ke saath**, wo har layer mein har padhe gaye word ki keys aur values rakh leta hai, isliye har word sirf ek baar padha jaata hai. Dono tareekon mein aakhri likha hua word kabhi nahi padha jaata.

**`kiosk_bill(L, d, h, g, f, v, size, p, T)` likho.** Paanch cheezein return karo: memory ke saath saari multiplications, bina memory saari multiplications, ant mein memory ke bytes (har rakha hua number `size` bytes leta hai), memory ke saath sabse bade hisse ka naam, aur bina memory sabse bade hisse ka naam. Agar hisse barabar hon, to upar ki list mein jo pehle aata hai wo lo.

"Jawab exact poore numbers hone chahiye, aur kuch $10^{20}$ se bahut upar hain. NumPy ka 64-bit poora number $9 \cdot 10^{18}$ ke paas khatam ho jaata hai aur phir bina chetavni ke galat ho jaata hai. Seedhe Python `int` ki aisi koi seema nahi."
