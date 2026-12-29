`n` kaamon ka aisa order banao, pehle-baad ke niyam maante hue, ki sabse bada delay sabse kam ho.

Har kaam ek crate khol kar sort karna hai. Crate `p[i]` crate `i` ke **upar** rakha hai, isliye crate `i` tabhi khul sakta hai jab crate `p[i]` sort ho chuka ho. `p[i] = 0` ka matlab uske upar kuch nahi. Kai crates ke upar ek hi crate ho sakta hai.

Ek time par ek crate sort hota hai, bina break, minute `0` se. Crate `i` me `t[i]` minute lagte hain aur uska time minute `d[i]` hai. Uska **delay** wo minute hain jitne wo `d[i]` ke baad poora hua, ya `0` agar time par ho gaya.

**Order tum chunte ho. Sabse bade delay ki sabse chhoti possible value lautao.**

Function `worstDelay(p, t, d)` likho (Python aur C me: `worst_delay`).
