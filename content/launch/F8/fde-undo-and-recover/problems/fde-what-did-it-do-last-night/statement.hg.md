Rental ka agent shaam ki requests nipataata hai. Subah dispatch desk par Meena uska log kholti hai: JSON ki sainkdon lines. Kal usne padha "Van booked for Ravi" aur Ravi ko yahi bata diya. Chaalis line neeche agent wo van cancel kar chuka tha.

Meena ko chaar chhoti lists chahiye: **abhi sach kya hai**. `morning_report(log)` likho. Entries usi kram mein hain jisme baatein hui. Har ek ka ek `kind` hai:

- `"look"`: agent ne sirf kuch padha. Report mein iski jagah nahi hai.
- `"do"`: `{"kind": "do", "no": 4, "say": "Van booked for Ravi", "result": ...}`. `no` is step ka number hai, `say` Meena ke liye vaakya hai.
- `"undo"`: `{"kind": "undo", "of": 4, "result": ...}`. Agent ne step `4` ko wapas lene ki koshish ki. Ye ek se zyada baar ho sakta hai.

`result` hai `"ok"`, `"refused"` (kuch nahi badla) ya `"no answer"` (kisi ko nahi pata ki kuch badla ya nahi). Mana hue `do` mein `why` bhi hota hai.

In chaar lists wala dict return karo. Har `do` inme se theek ek mein hai, `do` entries ke kram mein:

- `"done"`: kaam hua, aur abhi bhi khada hai. Mana hua undo kuch nahi badalta.
- `"put_back"`: iska ek undo `"ok"` raha.
- `"refused"`: `do` mana hua. `say`, ek space, aur brackets mein wajah likho: `"Lift booked for 5 pm (office closed)"`.
- `"check"`: aakhri baat khuli hai. `do` ko ya iske kisi undo ko `"no answer"` mila, aur koi undo `"ok"` nahi raha.

Mana hue step ka undo kabhi nahi hota, aur `"ok"` rahe undo ke baad usi step ka undo dobara nahi hota.
