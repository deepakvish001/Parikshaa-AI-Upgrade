Ek school mein ek note se aur notes nikal sakte hain. Har note ek object `{ kind, text, next }` hai, jahan `next` notes ka array hai.

**Function `deliver(note, log)` likho.** Ye ek note ki delivery ka intezaam karta hai:

- `kind` `"now"` hai: note turant, isi call ke andar deliver hota hai.
- `kind` `"soon"` hai: note ek microtask mein deliver hota hai (`queueMicrotask` ya ek `.then`).
- `kind` `"later"` hai: note 0 ms ke timer se deliver hota hai.

Note **deliver** karne ka matlab: `log(note.text)` likho, phir `note.next` ke har note ke liye order mein `deliver` call karo. Yaani note aage tabhi badhta hai jab uska parent deliver ho.

Iske aas paas ka program likha hua hai. Kisi bhi note se pehle wo ek monitor chalu karta hai jo `tick 1` se `tick a` tak likhta hai, har ek ke liye ek microtask, aur ek clock jo `minute 1` se `minute b` tak likhti hai, har ek ke liye ek timer. Phir wo har bina parent wale note ke liye order mein `deliver` call karta hai aur `script over` likhta hai.
