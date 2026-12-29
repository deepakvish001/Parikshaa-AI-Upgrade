Agent ke log ko chaar chhoti lists mein baanto jo batayein ki **abhi sach kya hai**.

Meena ne rental ke agent ke log mein "Van booked for Ravi" padha aur use yahi bata diya. Chaalis line neeche agent wo van cancel kar chuka tha.

**`morning_report(log)` likho.** Entries us kram mein hain jisme sab hua. Har ek ka `kind` hai:

- `"look"`: agent ne sirf kuch padha. Report mein iski jagah nahi hai.
- `"do"`: `{"kind": "do", "no": 4, "say": "Van booked for Ravi", "result": ...}`. `no` is step ka number hai, `say` Meena ke liye vaakya hai.
- `"undo"`: `{"kind": "undo", "of": 4, "result": ...}`. Agent ne step `4` ko wapas lene ki koshish ki. Ye ek se zyada baar ho sakta hai.

`result` hai `"ok"`, `"refused"` (kuch nahi badla) ya `"no answer"` (kisi ko nahi pata ki kuch badla ya nahi). Mana hue `do` mein `why` bhi hota hai.

**In chaar lists wala dict return karo.** Har `do` inme se theek ek mein hai, `do` entries ke kram mein:

- `"done"`: kaam hua, aur abhi bhi khada hai. Mana hua undo kuch nahi badalta.
- `"put_back"`: iska ek undo `"ok"` raha.
- `"refused"`: `do` mana hua. `say`, ek space, aur brackets mein wajah likho: `"Lift booked for 5 pm (office closed)"`.
- `"check"`: `do` ko ya iske kisi undo ko `"no answer"` mila, aur koi undo `"ok"` nahi raha.

Mana hue step ka undo kabhi nahi hota, aur `"ok"` rahe undo ke baad usi step ka undo dobara nahi hota.
