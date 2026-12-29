Wo sabse chhota din number nikaalo jis tak saare `n` features (number `1` se `n`) live ho sakein.

- Feature `i` ko `hours[i]` ghante testing chahiye. Wo **ek hi din** me test aur release hota hai; uske ghante baante nahi ja sakte.
- Din `1, 2, 3, ...` hain. Tester ke ghante har hafte repeat hote hain: din `1` par `cap[0]`, din `2` par `cap[1]`, ..., din `7` par `cap[6]`, phir din `8` par `cap[0]`, aur aise hi.
- Ek din me release hue features ke ghante us din ke ghanton se zyada nahi. Bache ghante waste, aur kisi din kuch release na karna bhi theek hai.
- Pair `a b` ka matlab: `a` ko `b` se **pehle** live hona hai. Ek din ke releases ek ke baad ek hote hain, isliye `a` aur `b` ek din me ho sakte hain.

Kram aur din tum chunte ho. **Wo sabse chhota din lautao.**

Function `releaseDay(n, cap, hours, before)` likho (Python aur C me: `release_day`). `before` pairs ki list hai.
