Cancel hue order ke poore ho chuke steps wapas lo, par jis step par koi aur step tika hai use khada rehne do.

Almari van par chadh chuki hai, aur band store use utaarne se mana kar deta hai. Agent phir bhi van cancel kar deta hai. Ab almari aisi van par khadi hai jise kisi ne book nahi kiya.

**`take_back(desk, done)` likho.** `done` mein poore ho chuke steps usi kram mein hain jisme wo hue, har ek `{"name": ..., "undo": ..., "ref": ..., "on": [...]}`:

- `undo`: wo tool jo ise wapas leta hai, ya `None` agar koi nahi le sakta.
- `on`: un **pehle ke** steps ke naam jin par ye step tika hai. Loading van par tiki hai.

`desk.undo(tool, ref)` inme se ek shabd lautata hai:

- `"ok"`: wapas ho gaya. `"gone"`: koi ise pehle hi wapas le chuka hai, jo utna hi achha hai.
- `"busy"`: kuch nahi hua, baad mein ho sakta hai.
- `"no"`: ye kabhi nahi hoga.

Rounds mein kaam karo. Ek round mein aakhri step se pehle tak chalo, aur jo step ab bhi khada hai uska undo **ek baar** call karo, siwaay inke:

- wo step jis par koi khada step tika hai, chahe wo kisi bhi wajah se khada ho;
- wo step jise chhod diya gaya hai: uska `undo` `None` hai, ya usne `"no"` suna hai, ya usne teen baar `"busy"` suna hai.

Agar round ke baad kisi ab bhi khade step ne `"busy"` suna hai aur use chhoda nahi gaya, to `desk.wait()` ek baar call karo aur agla round shuru karo. Warna ruk jao.

**Teen lists wala dict return karo:**

- `"undone"`: wapas liye gaye naam, usi kram mein jisme ye hua.
- `"stuck"`: har chhode gaye step ke liye `[name, why]`, jahan `why` `"no undo"`, `"no"` ya `"busy"` hai, `done` ke kram mein.
- `"kept"`: baaki steps ke naam jo ab bhi khade hain, `done` ke kram mein.
