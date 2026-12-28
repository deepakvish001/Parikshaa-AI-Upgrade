**Interviewer:** "Ek sheher apni sadkon par camera wala scooter bhejta hai. Ek model gaddhon ke aas paas boxes banata hai, har ek ke saath ek score. Logon ne asli gaddhe mark kiye hain. Mujhe ek number do jo bataye ki model kitna achha hai, aur har step khud likho."

Box `x1, y1, x2, y2` hai, jahan `x1 < x2` aur `y1 < y2`. Do boxes ka **overlap** matlab unka common area divided by dono ka milkar dhaka hua area. Kuch asli gaddhe **hard** mark hain: wo aadhe paani mein hain, aur unke liye hum model ko na inaam dete hain na saza.

**Jaanch.** Saare photos ke guesses ek saath lo, sabse bade score se sabse chhote tak; barabar score wale input ke order mein rehte hain. Har guess ke liye usi photo ke **saare** asli gaddhe dekho, wo bhi jo pehle mil chuke hain. Sabse bade overlap wala chuno; barabar ho to jo input mein pehle aata hai. Phir:

1. Agar photo mein koi asli gaddha nahi, ya sabse bada overlap `line` se kam hai, to guess **galat** hai.
2. Warna, agar chuna gaya gaddha hard hai, to guess **skip** hota hai, chahe ye kitni baar ho.
3. Warna, agar chuna gaya gaddha kisi pehle guess ko mil chuka hai, to guess **galat** hai.
4. Warna wo **sahi** hai, aur gaddha ab mil gaya.

**Number.** Skip hue guesses hata do. Bache hue guesses mein se number $r$ ke baad precision hai

$$p_r = \frac{\text{right guesses among the first } r}{r}$$

yaani pehle $r$ guesses mein se sahi ki ginti, divided by $r$. $R$ un asli gaddhon ki ginti hai jo hard nahi hain. Har sahi guess, jagah $r$ par, wo sabse badi precision laata hai jo jagah $r$ ya uske baad kahin milti hai:

$$\text{score} = \frac{1}{R} \sum_{r \text{ is right}} \max_{q \ge r} p_q$$

Agar $R = 0$ ho, to score `-1` hai.

**`finder_score(real, guess, line)` likho.** `real` ka shape `(m, 6)` hai, columns photo, `x1`, `y1`, `x2`, `y2`, hard (0 ya 1). `guess` ka shape `(g, 6)` hai, columns photo, score, `x1`, `y1`, `x2`, `y2`. Dono mein se kisi mein bhi 0 rows ho sakti hain. Score aur sahi, galat aur skip hue guesses ki ginti return karo. Inputs ko mat badalna.
