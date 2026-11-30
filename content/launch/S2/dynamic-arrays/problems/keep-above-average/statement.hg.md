Ramesh Varanasi ke ghaton ke paas chai ka stall chalata hai. Har shaam wo din ka nateeja likhta hai: **munafa** ek positive number hai aur **nuksaan** ek negative number (baarish wale din use paisa ganvana pad sakta hai).

`n` din baad wo apne achhe din dekhna chahta hai: wo din jinka nateeja saare `n` dino ke average se **strictly upar** hai.

**Print karo ki kitne din average se upar hain, aur phir unke nateeje dino ke kram me.**

Function `aboveAverage(v)` likho. Ise nateejon ki list `v` milti hai, aur ye ek **nayi** list lautata hai jisme wo values hon jo average se strictly upar hain, usi kram me. Baaki program tumhari list ka size aur list print karta hai.

Average `total / n` hai, aur ye poora number na bhi ho. Theek-theek tulna karo: value `x` average se upar hai jab **`x · n > total`**, 64-bit integers (`long long` / `long`) me nikala hua. Average ke **barabar** value nahi ginti. Agar koi value average se upar na ho (jaise jab saari values barabar hon), to `0` print karo aur phir ek khaali line.
