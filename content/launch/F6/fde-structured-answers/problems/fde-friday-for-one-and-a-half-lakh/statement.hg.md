Customer ke date aur budget wale words ko values mein badlo. Jo pakka nahi padha ja sakta wo `None` hai.

Travel desk ne "3 March" aur "1.5 lakh" ka hisaab model par chhoda, aur ek trip pichhle March ki book ho gayi. Ab model words sirf **copy** karta hai, aur tumhara code unhe padhta hai.

**`read_words(when, budget, sent_on)` likho.** `when` aur `budget` customer ke words hain, ya `None`. `sent_on` message ka din hai, jaise `"2026-12-29"`.

**`{"date": ..., "paise": ...}` return karo**: date `YYYY-MM-DD` mein aur budget poore paise mein, aur jiske words neeche ke kisi form mein nahi hain wo `None`. Chhote aur bade akshar ek jaise hain, aur words ke aas paas ke spaces nahi gine jaate.

**Dates.** Comma ko space maano, aur saath lage spaces ko ek.

- `today`, `tomorrow`.
- Akela weekday, poora naam ya pehle teen akshar: `sent_on` ke **baad** ka pehla aisa din, wahi din kabhi nahi.
- Din aur mahina, kisi bhi kram mein: `3 March`, `Mar 3rd`. Mahina poora naam ya pehle teen akshar hai. Din mein ek ya do digits hain; seedhe uske peeche `st`, `nd`, `rd` ya `th` ho sakta hai.
- `/` ya `-` ke saath numbers, **din** hamesha pehle: `3/4` 3 April hai.
- Pichhle dono forms ke ant mein chaar digits ka saal ho sakta hai: `3 March 2027`, `3/4/2027`. Saal na ho to `sent_on` ko **ya uske baad** ki pehli aisi date lo.
- `2027-03-04`: saal, mahina, din.

Jo date hoti hi nahi, jaise 31 June, uska jawab `None` hai.

**Paisa.** Ye hisse isi kram mein, beech mein spaces hon ya na hon:

1. shayad `₹`, `Rs`, `Rs.` ya `INR`;
2. ek number: digits, shayad unke beech ek-ek comma, jiska koi matlab nahi (`1,20,000` yaani `120,000`), aur shayad point ke saath ek ya do digits;
3. shayad `k`, `thousand` (dono 1,000), `lakh`, `lac` (dono 100,000) ya `crore` (10,000,000);
4. shayad `/-`.

1 rupee mein 100 paise hain.

Ye in forms mein nahi hain: `next friday`, `12/01/27`, `40-50k`, `around 2 lakh`.
