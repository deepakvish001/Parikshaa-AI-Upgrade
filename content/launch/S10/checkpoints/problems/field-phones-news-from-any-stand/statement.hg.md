Ek air show me `n` parking stands hain, number `1` se `n`, aur har ek par ek marshal hai. `n - 1` field phone lines stands ke jode jodti hain, aisi ki har do stands ke beech lines ka theek ek raasta hai.

Flying schedule badal gaya hai, aur khabar minute `0` par **ek** marshal ko di jaati hai. Stand `v` ke marshal ko khabar milne ke baad:

1. wo pehle `d_v` minutes use apne chart par likhta hai;
2. phir wo line se jude marshals ko phone karta hai, **ek baar me ek call**, kisi bhi order me. Har call `1` minute ki hai, aur call khatam hone par doosre marshal ko khabar mil jaati hai.

Marshal us aadmi ko wapas phone nahi karta jisne use bataya. Alag marshals ek hi waqt par calls kar sakte hain.

**Har stand `s` ke liye batao: agar khabar `s` se shuru ho, to kam se kam kis minute tak saare marshals ko khabar mil sakti hai.** Jis marshal ko kisi ko phone nahi karna, uska chart likhna kaam poora hone ke liye zaroori nahi.

Function `spreadTimes(d, u, v)` likho (Python aur C me: `spread_times`). Ye `s = 1` se `n` ke liye `n` minutes lautata hai.
