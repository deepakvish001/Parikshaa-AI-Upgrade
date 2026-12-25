Ek polling booth me ek voting machine aur do line hain: ek senior voters ke liye aur ek baaki sab ke liye. `n` voters aate hain. Voter `i` minute `a[i]` par aata hai, `s[i]` wali line (`1` senior, `0` baaki) ke peeche lagta hai, aur `w[i]` minute tak intezaar karne ko tayyar hai.

Ek vote me `d` minute lagte hain. Machine minute `0` par free hai. Jab bhi wo free hoti hai, minute `T` par:

1. `a[i] ≤ T` wale sab line me hain. Ek hi minute par aane wale input ke order me khade hote hain.
2. `a[i] + w[i] < T` wala voter ghar ja chuka hai aur kisi line me nahi.
3. Dono line khaali hon to machine agle aane wale ka intezaar karti hai.
4. Warna aage wala senior vote karta hai. Lekin agar pichhle `k` ya usse zyada votes sab seniors ke the aur baaki walon ki line khaali nahi, to us line ka aage wala vote karta hai. Sirf ek line me log hon to usi ka aage wala vote karta hai.
5. Voter `T + d` par vote khatam karta hai. Phir machine free hai, bas har `m`-ve vote ke baad pehle `r` minute uski jaanch hoti hai.

**Har voter ke liye batao ki uska vote kis minute par khatam hota hai.**

Function `boothTimes(d, k, m, r, a, s, w)` likho (Python aur C me: `booth_times`) jo ye minute input ke order me lautaye, aur ghar jaane walon ke liye `-1`.
