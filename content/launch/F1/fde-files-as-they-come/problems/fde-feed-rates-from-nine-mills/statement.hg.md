Dairy cooperative nau mills se pashuon ka daana khareedta hai. Har Monday har mill apni rate list text file mein mail karti hai, aur har mill ka program cells ke beech alag character daalta hai. Kaunsa, ye koi nahi likhta. Ek list aisi dikhti hai:

```
Item;Pack;Rate
Calf feed, soft;50 kg;1,250
Cotton cake;40 kg;1,900
```

**`read_rates(text)` likho.** Do cheezein return karo, `(separator, rows)`: wo character jo cells ko alag karta hai, aur us par kaati hui lines.

- Chaar separators ho sakte hain: comma `,`, semicolon `;`, tab `\t` aur bar `|`.
- Khaali lines chhod do, sirf spaces wali bhi.
- Separator tab **fit** hota hai jab wo bachi hui har line ko barabar ginti ke cells mein kaate, aur wo ginti 2 ya zyada ho.
- Ek se zyada fit hon to wo lo jo **sabse zyada cells** de. Wo bhi barabar ho to wo lo jo upar ki list mein pehle aata hai.
- Koi fit na ho, ya koi line na bache, to `(None, [])` return karo. Phir file ko insaan dekhta hai.
- Har cell ke dono kinaaron ke spaces kaato. Cell khaali ho sakta hai. Ye programs quotes nahi likhte, isliye separator kabhi cell ke andar nahi hota.
