Jaipur ka ek tour operator apni website par free trip plan deta hai. Maalik har plan ke liye chaalis rupaye deta hai, aur visitor zyada se zyada do minute rukta hai. Agent tab rukta tha jab paise khatam ho jaate. Tab plan likhne ke liye kuch bachta nahi tha, aur visitor ko khaali page dikhta tha.

**`run_steps(steps, desk, budget, deadline, closing)` likho.** `steps` agent ke ideas hain, kaam ke hisaab se kram mein, har ek `{"name": ..., "most_paise": ..., "most_seconds": ...}`: isme itna kharcha aur itna time lag sakta hai, par aksar kam lagta hai.

- `desk.do(step)` step karta hai aur `{"paise": n}` lautata hai, yaani kitna kata. Jab bill nahi aaya to `{"paise": None}` hota hai; tab step ka `most_paise` gino.
- `desk.now()` visitor ke button dabaane se ab tak ke seconds hain. Step karne mein time lagta hai.
- `desk.close()` visitor ke liye plan likhta hai. Isme zyada se zyada `closing["most_paise"]` aur `closing["most_seconds"]` lagte hain.

Step tabhi karo jab **uske sabse zyada lagne par bhi uske baad closing aa jaaye**, paise mein (kul milakar zyada se zyada `budget` paise) aur time mein (`deadline` par ya usse pehle khatam). Theek barabar aana chalega. Step na aaye to use chhod do aur agla dekho: chhota step shayad ab bhi aa jaaye.

Ant mein `desk.close()` ek baar call karo, hamesha, tab bhi jab uske liye time ya paise pehle hi kam hon. `{"spent": paise for the steps, without the closing, "left_out": [...]}` return karo. `left_out` mein har chhode hue step ki ek entry hai, kram se: `{"name": ..., "for": [...]}`, jisme `"money"`, `"time"` ya isi kram mein dono hain.
