Ek substation ki purani daily readings naye system mein copy karni hain. Load raat ko substation ke apne computer par chalta hai, aur wahan bijli aksar jaati hai. Agli raat wahi program bas phir se start kar diya jaata hai. Ravi, jo iska dhyaan rakhta hai, kehta hai: "Har baar ye pehle din se shuru karta hai, aur ant tak kabhi pahunchta nahi."

**`fill(first, last, days, board, store)` likho.** Ye `first` se `last` tak ke saare din copy karta hai, dono shaamil, sabse purane pehle, `days` din ke chunks mein (aakhri chunk chhota ho sakta hai). Har chunk ke liye ye teeno ek ek baar call karta hai, us kram mein jo tumhe sahi lage:

- `board.fetch(a, b)`: din `a` se din `b` tak ki readings, dono shaamil, list mein;
- `store.write(readings)`: aisi list nayi table mein daalta hai. Wahi reading dobara likhne se nuksaan nahi;
- `store.save(text)`: tumhare liye ek text rakhta hai, pehle wale ki jagah.

`store.saved()` aakhri rakha hua text lautata hai, bijli jaane ke baad bhi, ya `None` jab kuch nahi rakha. Aur kuch nahi bachta: har raat `fill` naye sire se shuru hota hai.

Bijli kisi bhi `fetch`, `write` ya `save` par jaa sakti hai. Tab wo call **kuch nahi** karti, aur program wahin khatam ho jaata hai. Dobara start hone par program ko aakhri poore hue chunk ke baad se chalna hai, aur koi reading khoni nahi hai. **Ravi do raaton ke beech `days` badal sakta hai.** Jab sab copy ho chuka ho, to agli raat kuch fetch nahi hota.

`add_days(day, n)` diya hua hai: ye `n` din baad ka din text mein lautata hai. `"2024-03-01"` jaise dinon ko `<` se compare kar sakte ho.
