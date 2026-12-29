Text model `p` shuruaati words padhta hai aur `T` aur likhta hai. Keys-values ki memory ke saath aur bina uske multiplications gino.

**`kiosk_bill(L, d, h, g, f, v, size, p, T)` likho.** `L` barabar layers; ek word `d` numbers; `h` heads, jinme se `g` ke apne keys aur values (baaki udhaar lete hain). Head ki width `d / h`, isliye ek word ke keys mein $s = g \cdot d / h$ numbers, values mein bhi $s$. Sirf multiplications gino:

- `tables`: har layer mein har padha word $d \times d$, $d \times s$, $d \times s$, $d \times d$ tables se guzarta hai; table ki cost uske do sizes ka guna.
- `looks`: har layer mein jo padha word $c$ words dekh sakta hai uski cost $2 \cdot d \cdot c$. Word khud ko aur pehle ke saare words dekhta hai.
- `wide`: har layer mein har padha word $d \times f$ aur $f \times d$ tables se.
- `guess`: har **likhe** gaye word par ek baar (har layer mein nahi), saare $v$ words ko score karne ke $d \cdot v$.

**Bina memory**, har naye word se pehle ab tak ka poora text (`p` words aur saare likhe) dobara padha jaata hai. **Memory ke saath**, har padhe word ke keys aur values har layer mein rakhe jaate hain, isliye har word ek baar. Dono mein aakhri likha word kabhi nahi padha jaata.

**Paanch cheezein return karo:** memory ke saath multiplications; bina; aakhir mein memory ke bytes (har rakhe number ke `size` bytes); memory ke saath sabse bade part ka naam; aur bina. Tie: upar list mein pehla.

Jawab exact whole numbers hain, kuch $10^{20}$ se kahin bade. NumPy ke 64-bit integers $9 \cdot 10^{18}$ ke paas khatam ho jaate hain aur chupchaap galat ho jaate hain; Python `int` ki koi limit nahi.
