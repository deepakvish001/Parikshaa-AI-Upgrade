Ek app startup ke paas `n` naye features hain, number `1` se `n`. Feature `i` live hone se pehle tester us par `hours[i]` ghante lagata hai. Feature **ek hi din** me test aur release hota hai; uske ghante baante nahi ja sakte.

Din `1, 2, 3, ...` se numbered hain. Tester ke ghante har hafte repeat hote hain: din `1` par `cap[0]` ghante, din `2` par `cap[1]`, ..., din `7` par `cap[6]`, phir din `8` par wapas `cap[0]`, aur aise hi aage. Ek din me release hue saare features ke ghante us din ke ghanton se zyada nahi ho sakte. Bache ghante waste ho jaate hain, aur kisi din kuch release na karna bhi theek hai.

Kuch features doosron par depend karte hain. Pair `a b` ka matlab: `a` ko `b` se **pehle** live hona hai. Ek din ke releases ek ke baad ek hote hain, isliye `a` aur `b` ek hi din me ho sakte hain.

Kram aur din tum chunte ho. **Wo sabse chhota din number batao jis tak saare features live ho sakte hain.**

Function `releaseDay(n, cap, hours, before)` likho (Python aur C me: `release_day`) jo ye din lautaye. `before` pairs ki list hai.
