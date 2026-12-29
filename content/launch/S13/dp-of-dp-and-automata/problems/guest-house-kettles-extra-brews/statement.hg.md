**`n` guests ki `k^n` lists me se wo gino jinke liye Kaveri ki habit best plan se theek `d` zyada brews karti hai.** Ginti modulo `998244353` do.

- Chai ke `k` kinds hain, `1` se `k`, aur `c` kettles. Har kettle me ek kind hai, aur sab me alag kinds. Har guest ek kind maangta hai.
- Kind kisi kettle me ho to guest ko turant chai milti hai. Nahi to ek kettle khaali karke usme ye kind banti hai. Ye ek **brew** hai. Baaki kettles waise hi rehti hain.
- Pehle guest se pehle kettles me kinds `1, 2, ..., c` hain. Kind `1` sabse haal me serve hui thi, phir kind `2`, aur aise hi; kind `c` sabse pehle.
- Kaveri ki **habit**: brew karna pade to wo kettle khaali karo jiski kind ko serve hue sabse zyada time ho gaya.
- **Best plan** unhi kettles se shuru karta hai, use poori list pehle se pata hoti hai, aur wo khaali karne wali kettle aise chunta hai ki brews sabse kam hon.

Function `extraBrews(k, c, n, d)` likho (Python aur C me: `extra_brews`) jo ye ginti lautaye.
