**`load(store, batch)` likho**: overtime minutes ka ek batch workers ke totals mein jodo, aise ki har line **theek ek baar** gini jaaye, power cut ke baad batch phir se chale tab bhi.

Ek staffing agency inhi totals se paisa deti hai. Ek batch ke beech mein bijli gayi, operator ne use phir se chalaya, jo sahi tha, aur kuch workers ko do baar paisa mil gaya.

Batch aisa hai: `{"batch": "OT-7", "lines": [{"worker": "W1", "minutes": 60}, ...]}`. Uska naam sirf usi ka hai, aur uski lines har baar usi kram mein aati hain. Do lines bilkul ek jaisi ho sakti hain, aur dono ginti hain.

`store` ek chhota database hai jo power cut mein bacha rehta hai:

- `store.read(key)` `key` (ek text) ki value deta hai, ya `None`;
- `store.write(changes)` `key: value` ka dict likhta hai, **poora ya bilkul nahi**, zyada se zyada 20 keys.

Worker ka total `"minutes/" + worker` key mein hai, aur na ho to 0 se shuru hota hai. Baaki saari keys tumhari hain, jo yaad rakhna ho uske liye.

Power cut kisi bhi `write` par function ko rok sakta hai. Wo write nahi hota, aur ek exception `load` ko khatam kar deta hai; use mat pakdo. Baad mein wahi batch phir chalta hai.

**Batch ek baar ant tak chal chuka ho, to uski har line totals mein theek ek baar honi chahiye**, wo jitni baar chala ho aur jahan bhi kata ho, aur uske baad phir chale tab bhi. `load` kuch return nahi karta.
