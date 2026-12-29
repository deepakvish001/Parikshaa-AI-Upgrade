Ek dukaan me `1` se `m` numbered `m` machines hain. Job `j` minute `s[j]` par aata hai aur ek machine par `d[j]` minute leta hai. Input me jobs minute ke order me **nahi** hain.

- Jobs **aane ke minute** ke order me liye jaate hain; same minute: **chhota job number** pehle.
- Aane ke minute par machines free hon to job **sabse chhote number wali free machine** leta hai.
- Sab busy hon to wo **sabse pehle** free hone wali machine (same minute: chhota number) ka **intezaar** karta hai aur tab shuru hota hai.

Minute `x` par free hui machine minute `x` par naya job le sakti hai, aur shuru hua job poora chalta hai.

**Har din ke liye saare jobs ka kul waiting time (start − arrival), aakhri job ke khatam hone ka minute, aur sabse zyada jobs print karne wali machine print karo** (barabari me chhota number).

`t` din hain. Ek din ke liye `runShop(m, s, d)` function likho (Python aur C me: `run_shop`). `10^5` jobs aur `10^5` machines par har job ke liye har machine dekhna bahut slow hai. Kul waiting time `2147483647` paar kar sakta hai: 64-bit integers use karo.
