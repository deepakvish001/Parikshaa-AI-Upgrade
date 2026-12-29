Shaadi ke card chhaapne wala ek printer lifaafon par mehmaanon ke naam bhi likhta hai. Packing table par ek camera har lifaafa padhta hai, aur hamara program parivaar ki list mein us mehmaan par tick lagata hai. List ek sheet hai jo parivaar ke apne server par hai.

**Customer ne kya dekha.** "100 mehmaan hon to tick turant aata hai. Rathore wali shaadi mein 3,000 mehmaan the, pehle lifaafe theek gaye, aur ant mein ek tick ke liye aath second rukna pada. Chhah log table par khade screen dekh rahe the." Table sambhaalne wali Lakshmi kehti hai ki tick khud sahi hain.

**`tick_off(sheet, events)` ko** events ko kram se nipatana **chahiye**.

- `sheet.count` mehmaanon ki ginti hai. `sheet.row(i)` unke server se row `i` padhta hai (`0` se shuru): `name` aur `town` wala dict.
- Event `{"in": {"name": ..., "town": ...}}` ek lifaafa hai jo dabbe mein jaata hai. Wo **upar se pehli us row ka hai jis par abhi tick nahi hai aur jiska naam aur sheher wahi hai**. `same(a, b)` aise do dicts ko milata hai, akshar bade hon ya chhote; wo sahi hai. Row par tick lagao. Do mehmaanon ka naam aur sheher ek ho sakta hai: tab do lifaafe aate hain.
- Event `{"out": i}` row `i` ka lifaafa dabbe se wapas nikaalta hai, kyunki uski syaahi phail gayi hai. Us row par tick tha, ab wo phir khuli hai.
- Ek dict return karo: `rows`, har `in` event ke liye us row ka number jis par tick laga, ya `None` jab koi khuli row na mile; aur `open`, ant mein bina tick wali saari rows ke number, upar se.
- **Limit:** sheet ki har row zyada se zyada **ek** baar padho, kul `count` reads.

Program chalta hai aur sahi rows par tick lagata hai. **`tick_off` ko theek karo taaki wo limit mein rahe.** Uske aas paas ka program sheet banta hai aur reads ginta hai. Zyada hone par wo `stopped` aur wajah print karta hai.

12,000 mehmaan aur utne hi lifaafe ho sakte hain, isliye apni memory mein dheemi khoj bhi nahi chalegi.
