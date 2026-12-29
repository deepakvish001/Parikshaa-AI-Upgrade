Ek patient ne ek pathology lab se kaha ki uska data delete kar do. Lab ne use usi din search page se delete kar diya. Agli subah wo wapas thi: har raat copy wale jobs search page ko reports se bharte hain, reports ko booking desk se, aur aage bhi aise hi.

**`forget_tonight(desk, patient)` likho.** Ye har raat ek baar chalta hai, copy wale jobs se pehle, jab tak sab kuch ho na jaaye. `desk` tumhe ye deta hai:

- `desk.today`, `"2026-11-30"` jaisa ek din.
- `desk.stores()`, saare stores ke naam.
- `desk.copies()`, `[source, target]` ke pairs: har raat `source` ke wo records jo abhi bhi patient ko dikhate hain `target` mein copy hote hain. Pairs kabhi gol chakkar mein nahi le jaate.
- `desk.find(store)`, wahan ke wo records jo abhi bhi patient ko dikhate hain. Har ek mein `id`, `people` (usmein jitne log hain sabke cards), aur `keep_until` hai, ek din ya `None`.
- `desk.delete(store, id)` ek record delete karta hai.
- `desk.blank(store, id)` record mein se sirf is patient ko hatata hai aur baaki chhod deta hai.

`find`, `delete` aur `blank` `Busy` raise karte hain jab store jawab nahi deta. Phir wo is raat aur jawab nahi dega.

**Niyam**

1. Kisi store ko chhoona, `find` se bhi, tabhi allowed hai jab **har wo store jo usmein copy hota hai aaj raat clean ho**. Warna uske records wapas aa jaayenge.
2. Jis store ko chhoo sakte ho usmein `find` ek baar call karo aur records usi kram mein lo jis mein mile. `blank` tab lagao jab record mein aur log bhi hon, ya kaanoon use rakhne ko kahe: `today` `keep_until` ke baad ka nahi hai. Baaki sab par `delete`.
3. Store kisi bhi waqt `Busy` raise kare to use aaj raat ke liye chhod do aur doosre stores par jao. Jo ho chuka wo ho chuka.
4. Store **clean** tab hai jab use aaj raat chhua gaya aur usne kabhi `Busy` raise nahi kiya, chahe usmein kuch tha hi nahi. Kal raat clean hona nahi ginta.

Store ke naamon ki teen lists wala dict return karo, kisi bhi kram mein: `clean`; `busy`, jinhone `Busy` raise kiya; aur `waiting`, jinhe aaj raat chhoona mana hai.
