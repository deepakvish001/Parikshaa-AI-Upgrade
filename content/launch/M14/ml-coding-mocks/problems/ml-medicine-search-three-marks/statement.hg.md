**Interviewer:** "Dawai ki dukaan mein ek search box hai. Har search ke liye hum jaante hain ki `m` dawaiyon mein se har ek kitne kaam ki hoti, grade mein: 0 matlab bekaar, bada grade behtar. Search `s` dawaiyon ki list dikhata hai, sabse achha andaza pehle. Mujhe iske teen marks do."

Dawai **kaam ki** hai jab uska grade 0 se upar ho. Ek search ke liye:

- **recall**: dikhayi gayi pehli `k` mein kitni kaam ki dawaiyan hain, bhaag saari `m` mein kul kitni kaam ki hain.
- **first hit**: 1 bhaag dikhayi gayi list mein pehli kaam ki dawai ki jagah. Jagah 1 se gini jaati hai, aur **poori** list dekhi jaati hai, sirf pehli `k` nahi. Agar koi kaam ki dawai nahi dikhi, to ye 0 hai.
- **order mark**: jagah $r$ wali dawai ka grade $g_r$ ho, to

$$D = \sum_{r=1}^{k} \frac{2^{g_r} - 1}{\log_2(r + 1)}$$

aur order mark $D / D_{best}$ hai. Yahan $D_{best}$ yahi sum hai sabse achhi mumkin list ke liye: **saari** `m` dawaiyon ke grades sabse bade se sabse chhote tak, pehli `k` jagah.

Agar list mein `k` se kam dawaiyan hain, to jitni hain sab lo. `k`, `s` se bada ho sakta hai aur `m` se bhi.

Jis search ke liye `m` mein se koi bhi dawai kaam ki nahi, wo **chhod di jaati hai**. Har mark un searches ka mean hai jo chhodi nahi gayin.

**`search_marks(grades, shown, k)` likho.** `grades` shape `(q, m)` ka poore numbers ka array hai, har search ki ek row. `shown` ki shape `(q, s)` hai: dawaiyon ke number, ginti 0 se, ek row mein sab alag. Mean recall, mean first hit, mean order mark aur kitni searches gini gayin, ye return karo. Agar har search chhod di gayi, to `-1.0, -1.0, -1.0, 0` return karo. Inputs ko mat badalna.
