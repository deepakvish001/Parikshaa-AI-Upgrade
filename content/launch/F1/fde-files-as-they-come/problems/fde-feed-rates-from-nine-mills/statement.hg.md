Text file ke cells ko alag karne wala character dhoondho, aur uski lines ko cells mein kaato.

Dairy cooperative ko nau feed mills se rate lists milti hain. Har mill ka apna separator hai, aur kaunsa, ye koi nahi batata:

```
Item;Pack;Rate
Calf feed, soft;50 kg;1,250
Cotton cake;40 kg;1,900
```

**`read_rates(text)` likho.**

- Separator inme se ek hai, is kram mein: comma `,`, semicolon `;`, tab `\t`, bar `|`. Wo kabhi cell ke andar nahi hota.
- Khaali lines chhod do, sirf spaces wali bhi.
- Separator tab **fit** hota hai jab wo bachi hui har line ko barabar ginti ke cells mein kaate, 2 ya zyada.
- Ek se zyada fit hon to wo lo jo **sabse zyada cells** de; wo bhi barabar ho to wo jo upar pehle aata hai.
- Har cell ke dono kinaaron ke spaces kaato. Cell khaali ho sakta hai.

**`(separator, rows)` return karo:** wo character, aur lines cells ki lists ki tarah. Koi fit na ho, ya koi line na bache, to `(None, [])` return karo.
