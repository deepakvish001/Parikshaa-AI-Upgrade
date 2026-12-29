Agent ka aakhri message uske tool results se banao: sach mein kya book hua hai.

Ek trip planner agent ke steps "Now I will book the jeep to Chandratal." likhne ke baad khatam ho gaye. Parivaar ne ise booking samjha, aur koi jeep nahi aayi.

**`last_word(parts, trace)` likho.** `parts` trip ke hisse hain, kram se. `trace` mein kram se wo hai jo hua:

- `{"from": "model", "text": ...}`: model ne kya likha. Isse kuch saabit nahi hota.
- `{"from": "tool", "part": name, "did": "search", "hold", "book" or "cancel", "ok": True or False, ...}`: tool ka result. Achhe `hold` mein `ref` aur `until` hain, achhe `book` mein `ref`, aur fail hue result mein `error`.

Kram se padho aur har part ki state rakho:

- Achha `hold`, `book` ya `cancel` use held, booked ya cancelled kar deta hai.
- Fail hua `hold` ya `book` use failed karta hai, par **sirf tab jab part us waqt held ya booked na ho**. Fail hua `cancel` kuch nahi badalta.
- Koi bhi `search` sirf bina state wale part ko looked at banata hai.

**Lines ki list return karo.** Pehli line `I could not finish this plan. 1 of 3 parts are booked.` hai, tumhare numbers ke saath. Phir har part ki ek line, kram se:

- `Jeep: booked, reference J-12.`
- `Jeep: held until 18:00, not booked, reference J-12.`
- `Jeep: cancelled.`
- `Jeep: not booked, the last try failed: sold out.` (aakhri `error`)
- `Jeep: only looked at, not booked.`
- `Jeep: not started.`
