Ek customer apna order cancel karti hai jab almari van par chadh chuki hai. Agent sab kuch wapas leta hai, aakhri step pehle. Store utaarne se mana kar deta hai: wo band hai. Agent error note karta hai, aage badhta hai, aur van cancel kar deta hai. Ab almari ek aisi van par khadi hai jise kisi ne book nahi kiya.

**`take_back(desk, done)` likho.** Ye jo wapas le sakta hai leta hai, aur jise rehna chahiye use khada chhodta hai.

`done` mein poore ho chuke steps usi kram mein hain jisme wo hue. Har ek `{"name": ..., "undo": ..., "ref": ..., "on": [...]}` hai. `undo` wo tool hai jo ise wapas leta hai, ya `None` agar koi nahi le sakta. `on` mein un **pehle ke** steps ke naam hain jin par ye step tika hai: loading van par tiki hai.

`desk.undo(tool, ref)` inme se ek shabd lautata hai:

- `"ok"`: wapas ho gaya. `"gone"`: koi ise pehle hi wapas le chuka hai, jo utna hi achha hai.
- `"busy"`: kuch nahi hua, baad mein ho sakta hai.
- `"no"`: ye kabhi nahi hoga.

Rounds mein kaam karo. Ek round mein aakhri step se pehle tak chalo, aur jo step ab bhi khada hai uska undo **ek baar** call karo, siwaay inke:

- wo step jis par koi khada step tika hai, chahe wo kisi bhi wajah se khada ho: ise abhi mat chhuo;
- wo step jise chhod diya gaya hai: uska `undo` `None` hai, ya usne `"no"` suna hai, ya usne teen baar `"busy"` suna hai.

Agar round ke baad kisi ab bhi khade step ne `"busy"` suna hai aur use chhoda nahi gaya, to `desk.wait()` ek baar call karo aur agla round shuru karo. Warna ruk jao.

Teen lists wala dict return karo:

- `"undone"`: wapas liye gaye naam, usi kram mein jisme ye hua.
- `"stuck"`: har chhode gaye step ke liye `[name, why]`, jahan `why` `"no undo"`, `"no"` ya `"busy"` hai, `done` ke kram mein.
- `"kept"`: baaki steps jo ab bhi khade hain, `done` ke kram mein. Wo kisi stuck step ka intezaar kar rahe hain, aur faisla insaan ko karna hai.
