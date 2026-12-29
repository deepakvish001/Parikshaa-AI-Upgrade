Lambe weekend se pehle ki raat 9 baje airline ka model provider band ho gaya, aur 600 bag chats ko koi reply nahi mili. Ab airline ek doosre provider ko bhi paise deti hai. Pehle trial mein doosre ne aadhi chats mana kar di: use doosra form chahiye, aur wo chhote texts leta hai.

**`ask_with_backup(main, second, system, turns, room)` likho.** `{"text": ..., "by": ..., "why": ..., "alert": ...}` return karo.

`system` airline ki instruction hai. `turns` chat hai, sabse purana pehle: dicts jinme `"who"` (`"passenger"` ya `"helper"`) aur `"text"` hain. Aakhri turn hamesha passenger ka hai.

**Pehle** `main.ask(system, turns)` call karo. Provider `{"text": ...}` ya `{"error": kind}` jawab deta hai.

- Text mila: use `"by": "main"` ke saath return karo.
- `"bad_request"` (hamari apni galti) ya `"refused"` (model iska jawab nahi dega): doosre ko call **mat** karo. Hum aisa model nahi dhoondhte phirte jo haan bol de.
- `"busy"`, `"down"`, `"timeout"`, `"key"` ya `"quota"`: doosre ko call karo.

**Phir** `second.ask(messages)`. `messages` `{"role": ..., "content": ...}` ki list hai, jo aise banti hai:

1. Role passenger ke liye `"user"` hai aur helper ke liye `"model"`. Ek hi taraf ke do ya zyada turns lagataar hon to ek message bante hain, unke texts ek line break se jude hue.
2. Saare contents aur `system` milakar zyada se zyada `room` words ho sakte hain (`len(text.split())`). Jab tak zyada hain, sabse purana message hatao. List `"user"` message se shuru bhi honi chahiye, isliye jo `"model"` message sabse aage aa jaaye use bhi hatao.
3. System text ke liye alag jagah nahi hai. Jo pehla message bacha, uske content ke aage `system` aur ek khaali line (`"\n\n"`) lagao.

Agar akele `system` aur aakhri message mein hi `room` se zyada words hain, to doosre ko call mat karo: wajah `"too_long"` hai.

Doosre se text mila: use `"by": "second"` ke saath return karo. Jab kisi ne text nahi diya, `"text"` aur `"by"` `None` hain, aur `"why"` **aakhri** wajah hai: doosre ka error, `"too_long"`, ya main ka error agar doosre se poochhna hi nahi tha. Text ho to `"why"` `None` hai.

`"alert"` tab `True` hai jab dono mein se kisi bhi provider ne `"key"` ya `"quota"` kaha ho, chahe text mil gaya ho. Ye do apne aap theek nahi hote: kisi ko kuch karna padega.
