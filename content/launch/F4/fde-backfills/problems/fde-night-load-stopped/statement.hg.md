**`fill(first, last, days, board, store)` likho**: purani daily readings chunks mein copy karo, aise ki bijli jaane se ruka run agli raat wahin se aage chale.

Load raat ko substation ke computer par chalta hai, jahan bijli aksar jaati hai. Abhi wo har baar pehle din se shuru hota hai aur ant tak nahi pahunchta.

`first` se `last` tak ke saare din copy karo, dono shaamil, sabse purane pehle, `days` din ke chunks mein (aakhri chhota ho sakta hai). Har chunk ke liye ye teeno ek ek baar call karo, us kram mein jo tumhe sahi lage:

- `board.fetch(a, b)`: din `a` se din `b` tak ki readings ki list, dono shaamil;
- `store.write(readings)`: aisi list nayi table mein daalta hai. Wahi reading dobara likhne se nuksaan nahi;
- `store.save(text)`: ek text rakhta hai, pehle wale ki jagah.

`store.saved()` aakhri rakha hua text lautata hai, ya `None`. Bijli jaane ke baad aur kuch nahi bachta.

Bijli kisi bhi `fetch`, `write` ya `save` par jaa sakti hai. Wo call **kuch nahi** karti, aur program khatam ho jaata hai. Agli raat wahi program phir start hota hai:

- wo aakhri poore hue chunk ke baad se chalta hai aur koi reading nahi khota;
- **`days` badal chuka ho sakta hai**;
- sab copy ho chuka ho to wo kuch fetch nahi karta.

Diya hua `add_days(day, n)` `n` din baad ka din text mein lautata hai. `"2024-03-01"` jaise din `<` se compare ho sakte hain.
