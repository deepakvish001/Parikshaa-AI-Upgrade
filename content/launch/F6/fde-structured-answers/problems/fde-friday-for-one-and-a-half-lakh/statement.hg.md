Travel desk ne model se kaha ki "3 March" aur "1.5 lakh" ko date aur number bana do. Zyada tar sahi hua, aur ek trip pichhle March ki book ho gayi. Ab model customer ke words sirf **copy** karta hai, aur values code nikalta hai. Jo code pakka nahi padh sakta wo poocha jaata hai, andaaza nahi lagaya jaata.

**`read_words(when, budget, sent_on)` likho.** `when` aur `budget` customer ke words hain, ya `None`. `sent_on` message ka din hai, jaise `"2026-12-29"`. `{"date": ..., "paise": ...}` return karo: date `YYYY-MM-DD` mein aur budget poore paise mein, aur jiske words neeche ke kisi form mein nahi hain wo `None`. Chhote aur bade akshar ek jaise hain, aur words ke aas paas ke spaces nahi gine jaate.

**Dates.** Comma ko space maano, aur saath lage spaces ko ek.

- `today`, `tomorrow`.
- Weekday ka poora naam ya pehle teen akshar, akela: `sent_on` ke **baad** ka pehla aisa din, yaani wahi din kabhi nahi.
- Din aur mahina, kisi bhi kram mein: `3 March`, `Mar 3rd`. Mahina poora naam ya pehle teen akshar hai. Din mein ek ya do digits hain, aur seedhe uske peeche `st`, `nd`, `rd` ya `th` ho sakta hai.
- `/` ya `-` ke saath numbers: `3/4` 3 April hai. **Din** hamesha pehle aata hai, jaise yahan log likhte hain.
- In dono forms ke ant mein chaar digits ka saal ho sakta hai: `3 March 2027`, `3/4/2027`. Saal na ho to `sent_on` ko **ya uske baad** ki pehli aisi date lo.
- `2027-03-04`: saal, mahina, din.

Jo date hoti hi nahi, jaise 31 June, uska jawab `None` hai.

**Paisa.** Is kram mein: shayad `₹`, `Rs`, `Rs.` ya `INR`; ek number; shayad `k`, `thousand` (dono 1,000), `lakh`, `lac` (dono 100,000) ya `crore` (10,000,000); shayad `/-`. Inke beech spaces ho sakte hain. Number mein digits hain, shayad unke beech commas, jinka koi matlab nahi (`1,20,000` yaani `120,000`), aur shayad point ke saath ek ya do digits. 1 rupee mein 100 paise hain.

Baaki kuch bhi in forms mein nahi hai: `next friday`, `12/01/27`, `40-50k`, `around 2 lakh`.
