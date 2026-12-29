Ek patient ka data saare stores se delete karo, aise kram mein ki koi copy wala job use wapas na laaye.

Ek pathology lab ne ek patient ko search page se delete kiya. Agli subah wo wapas thi: har raat jobs reports ko search page mein copy karte hain, booking desk ko reports mein, aur aage bhi aise hi.

**`forget_tonight(desk, patient)` likho.** Ye har raat un jobs se pehle chalta hai, jab tak sab ho na jaaye. `desk` ye deta hai:

- `desk.today`: `"2026-11-30"` jaisa din.
- `desk.stores()`: saare stores ke naam.
- `desk.copies()`: `[source, target]` ke pairs. Har raat `source` ke wo records jo abhi bhi patient ko dikhate hain `target` mein copy hote hain. Pairs kabhi gol chakkar nahi banate.
- `desk.find(store)`: wo records jo abhi bhi patient ko dikhate hain. Har ek mein `id`, `people` (usmein sabke cards), `keep_until` (ek din ya `None`).
- `desk.delete(store, id)`: ek record delete karta hai.
- `desk.blank(store, id)`: record se sirf is patient ko hatata hai.

`find`, `delete` aur `blank` `Busy` raise karte hain jab store jawab nahi deta; phir wo poori raat chup rehta hai.

1. Kisi store ko, `find` se bhi, tabhi chhuo jab **usmein copy hone wala har store aaj raat clean ho**.
2. `find` ek baar call karo aur records usi kram mein lo jis mein mile. `blank` tab lagao jab record mein aur log hon, ya kaanoon use rakhne ko kahe: `today` `keep_until` ke baad ka nahi. Warna `delete`.
3. Store kisi bhi waqt `Busy` raise kare to use aaj raat chhod do aur doosron par jao. Jo ho chuka wo ho chuka.
4. Store **clean** tab hai jab use aaj raat chhua gaya aur usne kabhi `Busy` raise nahi kiya, chahe usmein kuch na ho. Kal raat nahi ginti.

**Store ke naamon ki teen lists wala dict return karo**, kisi bhi kram mein: `clean`; `busy`, jinhone `Busy` raise kiya; `waiting`, jinhe aaj raat chhoona mana hai.
