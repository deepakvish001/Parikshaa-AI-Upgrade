Har sawaal `r` baar poochkar aur **same matlab** wale jawabon ko group karke chat helper ka shak naapo (semantic entropy). Har jawab alag kahani kahe to wo shayad andaaza laga raha hai.

Sawaal `i` ke liye milta hai:

- `logp[i, a]`: helper ne apne jawab `a` ko jo chance di uska natural log;
- `entail[i, a, b]`: jawab `a` jawab `b` ko kitne pakke taur par imply karta hai, 0 se 1 (`b` implies `a` ke barabar nahi);
- `right[i]`: app jo answer dikhati wo sahi ho to 1, warna 0.

**1. Groups.** Jawab `a` aur `b` ka matlab same hai jab `entail` **dono** dishaon me kam se kam `line` ho. Jawab `0, 1, ...` order me lo. Jawab us sabse pehle group me jaata hai jiske **pehle** jawab ka matlab same ho; na ho to naya group.

**2. Doubt.** Sawaal ke `r` jawabon ki chances scale karo taaki jod 1 ho. Group ka weight $m_c$ uske jawabon ka sum hai. Sawaal ka doubt hai

$$D = -\sum_{c} m_c \log m_c$$

natural log ke saath, aur $0 \log 0 = 0$. Steps 3 aur 4 ke liye $D$ ko 8 decimals tak round karo, taaki barabar doubts sach me barabar hon.

**3. Kya doubt galat answers pakadta hai?** Ek random galat aur ek random sahi answer lo. `find` wo chance hai ki galat ka doubt bada ho; barabar doubts aadha ginte hain. Koi galat ya koi sahi answer na ho to `find` `-1` hai.

**4. Rokna.** App ek limit chunti hai, usse barabar ya kam doubt wale saare answers dikhati hai aur baaki rokti hai. Dikhaye answers me kam se kam `goal` percent sahi hone chahiye. `shown` wo sabse badi ginti hai jitne wo dikha sake, ya koi limit na chale to 0.

**`hold_back(logp, entail, line, right, goal)` likho.** Doubts ka array (bina round), phir `find`, phir `shown` return karo. Inputs ko mat badalna.
