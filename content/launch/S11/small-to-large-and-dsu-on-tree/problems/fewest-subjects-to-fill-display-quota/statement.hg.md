Branches `n` nodes ka tree banati hain: branch `1` root hai, aur branch `i > 1` branch `parent[i]` ko report karti hai. Har branch ke paas subject `subject[i]` par ek rare kitaab hai. **Har branch `v` ke liye batao ki kam se kam `quota[v]` kitaabein paane ke liye use kam se kam kitne subjects chunne honge.** Kitaabein kaafi na hon to jawab `-1` hai.

- Branch `v` sirf **apne area** se udhaar le sakti hai: khud se aur apne neeche ki saari branches se.
- Kuch subjects chunne ke baad wo apne area me un subjects ki har kitaab le sakti hai.
- Har branch ka jawab alag se nikalta hai: koi kitaab khatam nahi hoti.

Function `minSubjects(n, parent, subject, quota)` likho (Python aur C me: `min_subjects`) jo branches `1, 2, ..., n` ke jawab de.
