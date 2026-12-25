Chai ke bagaan ke guest house me `k` tarah ki chai milti hai, number `1` se `k` tak, aur wahan `c` kettles hain. Har kettle me ek kind hoti hai, aur saari kettles me alag kinds hoti hain. Guests ek ke baad ek aate hain, aur har guest ek kind maangta hai.

- Agar kisi kettle me ye kind hai, to guest ko turant chai milti hai.
- Agar nahi, to ek kettle khaali ki jaati hai aur usme ye kind banti hai. Ye ek **brew** hai. Nayi kind kettle me rehti hai, aur baaki kettles waise hi rehti hain.

Pehle guest se pehle kettles me kinds `1, 2, ..., c` hain. Kind `1` sabse haal me serve hui thi, phir kind `2`, aur aise hi aage; kind `c` sabse pehle serve hui thi.

Kaveri hamesha ek **habit** follow karti hai: jab brew karna pade, to wo us kettle ko khaali karti hai jiski kind sabse pehle serve hui thi, yaani jise serve hue sabse zyada time ho gaya. **Best plan** unhi kettles se shuru karta hai, par use pehle guest ke aane se pehle guests ki poori list pata hoti hai. Wo har baar khaali karne wali kettle aise chunta hai ki brews ki ginti sabse kam ho.

`n` guests ki `k^n` lists ho sakti hain. **Un lists ko gino jinke liye Kaveri ki habit best plan se theek `d` zyada brews karti hai.** Ginti modulo `998244353` do.

Function `extraBrews(k, c, n, d)` likho (Python aur C me: `extra_brews`) jo ye ginti lautaye.
