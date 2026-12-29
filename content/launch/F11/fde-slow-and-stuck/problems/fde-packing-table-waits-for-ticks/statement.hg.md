`tick_off` ko theek karo: wo har pack hue lifaafe ke liye parivaar ki list mein mehmaan par tick lagata hai, par use list sirf ek baar padhni hai.

**Customer ne kya dekha.** "100 mehmaan hon to tick turant aata hai. Rathore wali shaadi mein 3,000 mehmaan the, aur ant mein ek tick ke liye aath second rukna pada." Tick khud sahi hain. List ek sheet hai jo parivaar ke apne server par hai.

**`tick_off(sheet, events)` ko** events ko kram se nipatana **chahiye**.

- `sheet.count` mehmaanon ki ginti hai. `sheet.row(i)` unke server se row `i` padhta hai (`0` se shuru): `name` aur `town` wala dict.
- Event `{"in": {"name": ..., "town": ...}}` ek lifaafa hai jo dabbe mein jaata hai. **Upar se pehli us row par tick lagao jis par abhi tick nahi hai aur jiska naam aur sheher wahi hai**. `same(a, b)` aise do dicts ko milata hai, akshar bade hon ya chhote; wo sahi hai. Do mehmaanon ka naam aur sheher ek ho sakta hai: tab do lifaafe aate hain.
- Event `{"out": i}` row `i` ka lifaafa dabbe se wapas nikaalta hai. Us row par tick tha, ab wo phir khuli hai.
- **Limit:** sheet ki har row zyada se zyada **ek** baar padho, kul `count` reads.
- 12,000 mehmaan aur utne hi lifaafe ho sakte hain, isliye apni memory mein dheemi khoj bhi nahi chalegi.

**Ek dict return karo**: `rows`, har `in` event ke liye us row ka number jis par tick laga, ya `None` jab koi khuli row na mile; aur `open`, ant mein bina tick wali saari rows ke number, upar se.

Aas paas ka program sheet banta hai aur reads ginta hai. Zyada hone par wo `stopped` aur wajah print karta hai.
