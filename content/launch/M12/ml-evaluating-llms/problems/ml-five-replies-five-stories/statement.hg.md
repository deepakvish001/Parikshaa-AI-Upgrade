Ek cab app ka chat helper kabhi kabhi baatein bana deta hai. Team usse har sawaal `r` baar poochhti hai. Agar saare replies ek hi kahani bolen, to shayad use pata hai; agar har reply alag kahani bole, to wo andaaza laga raha hai.

Sawaal `i` ke liye tumhe milta hai:

- `logp[i, a]`: helper ne apne reply `a` ko jo chance diya, uska natural log;
- `entail[i, a, b]`: reply `a` se reply `b` kitna pakka nikalta hai, 0 se 1 (ye `b` se `a` nikalne jaisa nahi hai);
- `right[i]`: 1 agar app jo jawab dikhayega wo sahi hai, warna 0.

**1. Groups.** Replies `a` aur `b` ka **matlab ek** hai jab `entail` **dono** taraf kam se kam `line` ho. Replies ko order `0, 1, ...` mein lo. Reply us sabse pehle group mein jaata hai jiske **pehle** reply ka matlab usse ek ho; aisa koi group na ho to wo naya group shuru karta hai.

**2. Doubt.** Ek sawaal ke `r` replies ke chances ko aise scale karo ki unka sum 1 ho. Group ka weight $m_c$ uske replies ka sum hai. Sawaal ka doubt hai

$$D = -\sum_{c} m_c \log m_c$$

natural log ke saath, aur $0 \log 0 = 0$. Step 3 aur 4 ke liye $D$ ko 8 decimals tak round karo, taaki barabar doubts sach mein barabar hon.

**3. Kya doubt galat jawab dhoond leta hai?** Ek random galat jawab lo aur ek random sahi. `find` wo chance hai ki galat wale ka doubt bada ho; barabar doubts aadha gine jaate hain. Agar koi galat ya koi sahi jawab nahi, to `find` `-1` hai.

**4. Rok lena.** App ek limit chunta hai, jis jawab ka doubt uske barabar ya neeche ho use dikhata hai aur baaki rok leta hai. Dikhaye gaye jawabon mein kam se kam `goal` percent sahi hone chahiye. `shown` jawabon ki sabse badi ginti hai jo wo dikha sakta hai, ya 0 agar koi limit kaam na kare.

**`hold_back(logp, entail, line, right, goal)` likho.** Doubts ka array return karo, bina round kiye, phir `find`, phir `shown`. Inputs ko mat badalna.
