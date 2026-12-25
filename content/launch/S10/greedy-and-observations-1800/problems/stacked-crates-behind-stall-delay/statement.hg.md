Ek sabzi dukaan ke peeche `n` crates rakhe hain. Kuch crates stack me hain: crate `p[i]` crate `i` ke **upar** rakha hai, isliye crate `i` tabhi khul sakta hai jab crate `p[i]` khol kar sort ho chuka ho. `p[i] = 0` ka matlab uske upar kuch nahi. Kai crates ke upar ek hi crate ho sakta hai: wo ek chauda crate hai jo un sabko dhakta hai.

Meena ek time par ek crate sort karti hai, bina break, minute `0` se. Crate `i` me `t[i]` minute lagte hain. Uska buyer minute `d[i]` par aata hai. Crate ka **delay** wo minute hain jitne wo `d[i]` ke baad poora hua, ya `0` agar time par ho gaya.

**Order wo chunti hai. Sabse bade delay ki sabse chhoti possible value batao.**

Function `worstDelay(p, t, d)` likho (Python aur C me: `worst_delay`).
