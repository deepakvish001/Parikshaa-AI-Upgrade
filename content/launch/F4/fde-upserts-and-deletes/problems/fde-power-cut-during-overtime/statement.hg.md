Ek staffing agency ki sites overtime batches mein bhejti hain. Hamara loader har line ko worker ke minutes ke total mein **jodta** hai, aur payday par wahi total milta hai. Saturday ko ek batch ke beech mein bijli chali gayi. Operator ne sahi kaam kiya aur use phir se chalaya, aur 31 workers ko kuch ghanton ka paisa do baar mil gaya.

Batch aisa hai: `{"batch": "OT-7", "lines": [{"worker": "W1", "minutes": 60}, ...]}`. Uska naam kisi aur batch ko kabhi nahi milta, aur wo jab bhi aaye uski lines wahi, usi kram mein hoti hain. Ek batch ki do lines bilkul ek jaisi ho sakti hain aur dono ginti hain: worker shift se pehle ek ghanta aur baad mein ek ghanta kar sakta hai.

**`load(store, batch)` likho.** `store` ek chhota database hai jo power cut mein bacha rehta hai:

- `store.read(key)` `key` (ek text) ki value deta hai, aur wahan kuch na ho to `None`;
- `store.write(changes)` `key: value` ka dict likhta hai, **poora ya bilkul nahi**. Ek write mein zyada se zyada 20 keys.

Worker ka total `"minutes/" + worker` key mein hai; jiska abhi total nahi, wo 0 se shuru karta hai. Baaki saari keys tumhari hain, jo yaad rakhna ho uske liye. Power cut tumhare function ko kisi bhi `write` par rok sakta hai: wo write nahi hota, aur `load` wahin khatam (ek exception usmein se guzarta hai; use mat pakdo). Baad mein operator wahi batch phir chalata hai.

Batch chahe jitni baar chale aur jahan bhi kata ho, jab wo ek baar ant tak chal chuka ho to **uski har line totals mein theek ek baar honi chahiye**. Uske baad phir chalaya jaaye tab bhi.
