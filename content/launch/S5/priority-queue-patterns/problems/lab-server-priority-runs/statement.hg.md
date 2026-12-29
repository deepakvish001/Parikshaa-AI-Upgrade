Jobs 1 se `n` numbered hain. Job `i` time `a[i]` par aata hai, `d[i]` minute leta hai aur uski priority `p[i]` hai (**bada number, zyada urgent**). Server time 0 par free hai aur **ek time par ek job** poora chalata hai.

Free hote hi wo **aa chuke aur abhi na chale** jobs me se best shuru karta hai:

1. **sabse zyada priority**;
2. phir **sabse pehle aaya**;
3. phir **chhota number**.

Server ke free hone ke theek usi pal aaya job chuna ja sakta hai. Koi intezaar me na ho to server **agle job ke aane tak khaali** baithta hai. Job ka **waiting time** shuru minus aana hai.

**Jobs ke chalne ka order aur kul waiting time print karo.** Jobs kisi khaas order me nahi hain.

`runOrder(a, d, p)` function likho (Python aur C me: `run_order`) jo dono de. Kul waiting time `2147483647` paar kar sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`).
