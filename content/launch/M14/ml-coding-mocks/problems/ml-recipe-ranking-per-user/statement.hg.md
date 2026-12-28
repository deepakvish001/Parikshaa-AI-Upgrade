**Interviewer:** "Ek recipe app har row (ek person, ek recipe) ko **score** deta hai: person ke recipe kholne ka kitna chance hai. Baad mein `label` pata chalta hai: khola to 1, nahi to 0. Mujhe jaanna hai ki scores kholi gayi rows ko baaki se kitna achha upar rakhte hain."

Koi bhi kholi gayi row aur koi bhi na kholi gayi row lo. Agar kholi gayi row ka score zyada hai to is jode ki value 1 hai, dono scores barabar hain to 0.5, aur warna 0. Kuch rows ki **order quality** aise saare jodon ki value ka mean hai:

$$A = \frac{\text{sum of the worth of all pairs}}{P \cdot N}$$

jahan $P$ kholi gayi rows ki ginti hai aur $N$ baaki rows ki. Upar likha hai saare jodon ki value ka jod.

"Ab mera follow-up. App kabhi bhi sirf **ek** person ki recipes ko kram mein lagata hai. Isliye har person $u$ ke liye sirf uski rows se $A_u$ bhi nikalo, aur unhe jodo, person ki rows ki ginti $n_u$ ke weight se:"

$$G = \frac{\sum_u n_u A_u}{\sum_u n_u}$$

- Jis person ki saari rows 1 hain ya saari 0, uska koi joda nahi. Use **dono** sums se bahar rakho.
- Agar saari rows milakar ek hi label ho, to pehla jawab `-1` hai.
- Agar kisi person ka joda nahi banta, to doosra jawab `-1` hai.

**`order_quality(score, label, person)` likho.** Teeno `n` lambai ke 1-D arrays hain; `person` mein poore numbers kisi bhi kram mein hain, beech mein gap bhi. Pehle saari rows ka $A$ aur phir $G$ return karo. Inputs ko mat badalna. 50,000 rows aur hazaaron persons ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
