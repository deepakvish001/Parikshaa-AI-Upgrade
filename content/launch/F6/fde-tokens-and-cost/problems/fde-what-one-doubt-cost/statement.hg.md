Model calls ke log aur vendor ki price list se nikaalo ki har bachche ka doubt kitne ka pada.

Ek online tuition company ka homework helper doubt solve hone tak model ko aksar ek se zyada baar call karta hai. Founder poochte hain: "**Ek doubt** hume kitne ka padta hai?"

**`doubt_costs(calls, prices)` likho.** `prices` mein har model ke daam hain, **das lakh (million) tokens** ke liye paise mein: `input`, `output`, aur kuch models ke liye `cached`. Har call ek dict hai jisme `doubt`, `model` aur `usage` hain:

- `usage["input"]`: bheje gaye saare tokens.
- `usage["cached"]`: **inhi mein se** kitne vendor ke cache mein the. Ye gayab ya `None` ho sakta hai, matlab 0.
- `usage["output"]`: jo tokens wapas aaye.
- `usage` khud `None` hota hai jab call beech mein toot gayi: uska kharcha pata nahi, andaza mat lagao.

Cached tokens par `cached` price lagta hai, baaki input tokens par `input` price. Jis model ka `cached` price nahi hai, uske cached tokens par `input` price lagta hai. `cached` price `0` bhi asli price hai: free.

**Log ke har doubt se `{"cost": ..., "unmeasured": ...}` tak ka dict return karo:**

- `cost`: tokens guna price ka jod, **million se divide kiye bina**, ek poora number.
- `unmeasured`: us doubt ki bina usage wali calls ki ginti. Jis doubt mein sirf aisi calls hain wo bhi aayega, cost 0 ke saath.
