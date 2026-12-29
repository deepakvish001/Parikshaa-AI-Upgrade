Ek online tuition company ke paas homework helper hai: bachcha doubt bhejta hai, aur helper language model se baat karta hai, aksar ek se zyada baar, jab tak doubt solve na ho. Founder ka ek hi sawaal hai: "**Ek doubt** hume kitne ka padta hai?" Unka engineer tumhe calls ka log aur vendor ki price list bhejta hai.

**`doubt_costs(calls, prices)` likho.** `prices` mein har model ke daam hain, **das lakh (million) tokens** ke liye paise mein: `input`, `output`, aur kuch models ke liye `cached`.

Har call ek dict hai jisme `doubt`, `model` aur `usage` hain:

- `usage["input"]`: bheje gaye saare tokens. `usage["cached"]`: **inhi mein se** kitne vendor ke cache mein pehle se the; ye gayab ya `None` ho sakta hai, matlab 0. `usage["output"]`: jo tokens wapas aaye.
- Cached tokens par model ka `cached` price lagta hai, aur baaki input tokens par `input` price. Jis model ki list mein `cached` nahi hai, wo discount nahi deta: uske cached tokens par `input` price lagta hai. `cached` price `0` bhi asli price hai: free.
- `usage` `None` hota hai jab call beech mein toot gayi aur kisi ko pata nahi kitna use hua. Uska kharcha pata nahi hai; andaza mat lagao.

Log ke har doubt se `{"cost": ..., "unmeasured": ...}` tak ka dict return karo. `cost` tokens guna price ka jod hai, **million se divide kiye bina**: paise ke millionth hisson ka poora number. `unmeasured` us doubt ki bina usage wali calls ki ginti hai. Jis doubt mein sirf aisi calls hain, wo bhi aayega, cost 0 ke saath.
