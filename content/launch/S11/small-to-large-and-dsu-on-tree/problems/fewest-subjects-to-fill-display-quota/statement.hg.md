Ek city library system `n` branches ka tree hai. Branch `1` head office hai, aur branch `i > 1` branch `parent[i]` ko report karti hai. Har branch ke paas ek rare kitaab hai, subject `subject[i]` par.

Branch `v` ko kam se kam `quota[v]` rare kitaabon ka display chahiye. Wo sirf **apne area** se udhaar le sakti hai: khud se aur apne neeche ki saari branches se. Display focused rahe, isliye wo kuch subjects chunti hai aur phir apne area me un subjects ki har kitaab le sakti hai.

**Har branch `v` ke liye batao ki kam se kam `quota[v]` kitaabein paane ke liye use kam se kam kitne subjects chunne honge.** Agar uske poore area me `quota[v]` se kam kitaabein hain, to jawab `-1` hai.

Har branch ka jawab alag se nikalta hai: koi kitaab kisi doosre display me khatam nahi hoti.

Function `minSubjects(n, parent, subject, quota)` likho (Python aur C me: `min_subjects`) jo branches `1, 2, ..., n` ke jawab de.
