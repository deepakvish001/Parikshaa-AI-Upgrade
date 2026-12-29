Main model provider se poochho, aur wo kharaab ho to doosre se, jise messages ka alag format aur chhote texts chahiye.

Lambe weekend se pehle ki raat airline ka main provider band ho gaya, aur bag chats ko reply nahi mili. Pehle trial mein doosre provider ne aadhi chats mana kar di.

**`ask_with_backup(main, second, system, turns, room)` likho.** `system` airline ki instruction hai. `turns` chat hai, sabse purana pehle: dicts jinme `"who"` (`"passenger"` ya `"helper"`) aur `"text"` hain. Aakhri turn hamesha passenger ka hai.

**Pehle** `main.ask(system, turns)` call karo. Provider `{"text": ...}` ya `{"error": kind}` jawab deta hai.

- Text mila: use `"by": "main"` ke saath return karo.
- `"bad_request"` ya `"refused"`: doosre ko call **mat** karo.
- `"busy"`, `"down"`, `"timeout"`, `"key"` ya `"quota"`: doosre ko call karo.

**Phir** `second.ask(messages)` call karo, `{"role": ..., "content": ...}` ki list ke saath:

1. Passenger ka role `"user"` hai, helper ka `"model"`. Ek hi taraf ke lagataar turns ek message bante hain, unke texts ek line break se jude hue.
2. Saare contents aur `system` milakar zyada se zyada `room` words ho sakte hain (`len(text.split())`). Jab tak zyada hain, sabse purana message hatao. Jo `"model"` message sabse aage ho use bhi hatao.
3. Jo pehla message bacha, uske aage `system` aur ek khaali line (`"\n\n"`) lagao, tab bhi jab `system` khaali ho.

Akele `system` aur aakhri message mein hi `room` se zyada words hon to doosre ko call mat karo: wajah `"too_long"` hai.

**`{"text": ..., "by": ..., "why": ..., "alert": ...}` return karo.**

- Doosre se mile text ke saath `"by": "second"` hai. Koi text na mile to `"text"` aur `"by"` `None` hain.
- Text ho to `"why"` `None` hai. Warna wo **aakhri** wajah hai: doosre ka error, `"too_long"`, ya main ka error agar doosre se poochhna hi nahi tha.
- `"alert"` tab `True` hai jab kisi bhi provider ne `"key"` ya `"quota"` kaha ho, chahe text mil gaya ho.
