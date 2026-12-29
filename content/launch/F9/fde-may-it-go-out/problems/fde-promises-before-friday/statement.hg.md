Tay karo ki naya version bahar ja sakta hai ya nahi: uski test ki ginti ko gates ki list se milao, aur batao ki kaunse gates fail hue.

Pichhle mahine ek food delivery ne ek version jaane diya jo "theek lag raha tha", aur kharab khaane ki complaints galat queue mein gayi. Is baar operations head Meenal ne apne gates **test se pehle** likh diye.

**`may_it_go(results, gates)` likho.** `results` har kind ko uski test ki ginti se jodta hai. `{"of": 40, "old": 36, "new": 37}` matlab 40 complaints, 36 purane version ne sahi ki aur 37 naye ne. `gates` ek list hai; ek gate aisa dikhta hai:

`{"kind": "unsafe_food", "floor": 95, "drop": 0}`

`floor` aur `drop` poore numbers hain; gate mein kam se kam ek hota hai.

- `floor`: naye version ke **kam se kam** `floor` percent sahi hone chahiye. Round mat karo: 200 mein se 189 matlab 94.5 percent, jo 95 tak nahi pahunchta.
- `drop`: naya version purane se **zyada se zyada** `drop` percentage point neeche ho sakta hai.

`kind` ye bhi ho sakta hai:

- `"all"`: test ki saari complaints ek saath, har ek ek baar gini hui.
- `"each"`: `results` ka har wo kind jiska **naam kisi gate mein nahi**, ek ek karke, alphabetical order mein.

**`{"go": ..., "failed": [...]}` return karo.** `failed` mein `[kind, reason]` gates ke order mein hain; `"each"` ke liye kind ka asli naam likho. Reasons:

1. `"missing"`: kind `results` mein nahi hai ya uski 0 complaints hain. Uske liye aur kuch check mat karo. `"all"` missing tab hai jab test mein ek bhi complaint na ho.
2. Warna `"floor"`, `"drop"`, ya dono, do entries mein, `"floor"` pehle.

`go` tabhi `true` hai jab `failed` khaali ho.
