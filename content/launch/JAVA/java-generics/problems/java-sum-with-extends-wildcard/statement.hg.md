Mess store use hue saamaan ke kai registers rakhta hai. Sab mein ek hi type ke numbers nahi hain. Ek mein `Integer` hai, ek mein `Long`, ek mein dono mile hue, aur ek dozens mein ginta hai, class `Dozen extends Number` se. Negative amount matlab saamaan store ko wapas aaya.

Warden **har entry ko zyada se zyada `cap` maanta hai**: badi entry `cap` hi gini jaati hai.

**Do methods likho:**

- `static long total(List<? extends Number> register, long cap)` limit lagane ke baad saari entries ka sum return karta hai. Khaali register ka answer `0` hai.
- `static int biggest(List<? extends List<? extends Number>> registers, long cap)` sabse bade total wale register ka number (`1` se shuru) return karta hai. Tie ho to sabse chhota number do.

Program `Dozen` class deta hai, jiska `longValue()` dozens ka barah guna hai. Wo har register ke liye `total` call karta hai, aur phir ek baar `biggest`.
