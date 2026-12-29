Diary me do baar aane wala sabse lamba pattern dhoondho, jisme doosri copy ka har letter apne jodidaar se kam se kam `g` jagah baad ho.

String `s` me har hafte ka ek letter hai. Pehli copy ke liye hafte `p1 < p2 < ... < pL` aur doosri ke liye `q1 < q2 < ... < qL` chuno.

- Har `t` ke liye hafte `pt` aur `qt` ka letter ek hi hai.
- **Doosri copy ka har hafta apne jodidaar se kam se kam `g` hafte baad** hona chahiye: `qt - pt ≥ g`.
- Ek hafta dono copies me ho sakta hai, alag steps me.

**Sabse badi possible length `L` return karo.** Agar hafton ki koi jodi nahi banti, to jawab `0` hai.

Function `longestRepeat(s, g)` likho (Python aur C me: `longest_repeat`).
