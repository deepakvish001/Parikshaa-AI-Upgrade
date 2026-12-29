`n` bird sightings ki list ko dinon me aise kaato ki total score sabse bada ho.

- Sighting `i` kind `c_i` ka panchhi hai. Kul `m` kinds hain.
- Har din padosi sightings ka ek block hai. Har sighting theek ek din me hai, aur ek din me **zyada se zyada `L`** sightings hoti hain.
- Din ko kind `s` ke `worth_s` points milte hain agar us din me wo kind **theek** `need_s` baar ho: na kam, na zyada. Ek hi kind kai dinon me points de sakti hai.
- Har din ka kharcha `C` points hai.

**Sabse bada total score nikalo (points minus saare dinon ka kharcha). Us score wale saare cuts me se sabse kam dinon ki ginti bhi nikalo.** Score negative ho sakta hai, aur list ko phir bhi poora kaatna hai.

Function `bestDays(n, L, C, need, worth, seen)` likho (Python aur C me: `best_days`) jo score aur dinon ki ginti lautaye.
