**Batao ki kya har candidate ka start time aise chun sakte hain ki koi do announcements overlap na karein. Agar haan, to koi bhi sahi plan print karo.**

- Ek loudspeaker aur `n` candidates hain.
- Candidate `i` ko wo `d_i` minute lagataar chahiye, aur usne shuru karne ke do minute diye hain, `p_i` aur `q_i`. Inme se theek ek chunna hai.
- Jo candidate minute `s` par shuru karta hai, loudspeaker `[s, s + d_i)` tak uske paas rehta hai. To ek announcement theek us minute shuru ho sakta hai jab doosra khatam hota hai.

Function `planAnnouncements(p, q, d)` likho (Python aur C me: `plan_announcements`). Ye har candidate ke liye `1` (`p_i` lo) ya `2` (`q_i` lo) wali string lautata hai, ya batata hai ki koi plan nahi.
