Meenal Indore ki ek food delivery ki operations head hai. Pichhle mahine ek version "theek lag raha tha" aur Friday ko chala gaya; Saturday ko kharab khaane ki complaints galat queue mein padi thi. Is baar usne **test se pehle** likh diya ki version 2 ko kahan tak pahunchna hai. Test ho chuka hai aur use saaf haan ya na chahiye, wajah ke saath.

**`may_it_go(results, gates)` likho.** `results` ek dict hai, kind se test ki ginti tak: `{"of": 40, "old": 36, "new": 37}`, yaani 40 complaints, 36 purane version ne sahi ki aur 37 naye ne. `gates` Meenal ki list hai, uske order mein. Ek gate aisa dikhta hai:

`{"kind": "unsafe_food", "floor": 95, "drop": 0}`

- `floor` aur `drop` poore numbers hain; gate mein kam se kam ek hota hai.
- `floor`: naye version ke **kam se kam** `floor` percent sahi hone chahiye. Exact, rounded nahi: 200 mein se 189 matlab 94.5 percent, jo 95 tak nahi pahunchta.
- `drop`: naya version purane se **zyada se zyada** `drop` percentage point neeche ho sakta hai.

`kind` mein in do mein se ek naam bhi ho sakta hai:

- `"all"`: test ki saari complaints ek saath, har ek ek baar gini hui.
- `"each"`: `results` ka har wo kind jiska **naam kisi gate mein nahi**, ek ke baad ek, alphabetical order mein.

`{"go": ..., "failed": [...]}` return karo. `failed` mein `[kind, reason]` gates ke order mein hain; `"each"` ke liye wahan kind ka asli naam aata hai. Reason `"missing"` hai jab kind `results` mein nahi hai ya uski 0 complaints hain (tab uske liye aur kuch nahi dekhte), warna `"floor"`, `"drop"`, ya dono, do entries mein, `"floor"` pehle. `"all"` ke liye `"missing"` tab hai jab test mein ek bhi complaint na ho. `go` tabhi `true` hai jab `failed` khaali ho.
