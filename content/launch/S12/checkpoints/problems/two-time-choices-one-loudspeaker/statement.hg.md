Gaon me ek hi loudspeaker hai, aur chunaav se pehli shaam `n` candidates use use karna chahte hain. Candidate `i` ko wo `d_i` minute lagataar chahiye, aur usne shuru karne ke do minute diye hain, `p_i` aur `q_i`. Inme se theek ek chunna hai.

Jo candidate minute `s` par shuru karta hai, loudspeaker `[s, s + d_i)` tak uske paas rehta hai. To ek announcement theek us minute shuru ho sakta hai jab doosra khatam hota hai. **Koi do announcements overlap nahi kar sakte.**

**Batao ki aisa plan ban sakta hai ya nahi. Agar ban sakta hai, to har candidate ka start chuno.** Koi bhi sahi plan print karo.

Function `planAnnouncements(p, q, d)` likho (Python aur C me: `plan_announcements`). Ye har candidate ke liye `1` (`p_i` lo) ya `2` (`q_i` lo) wali string lautata hai, ya batata hai ki koi plan nahi.
