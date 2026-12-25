## Samasya

**Batao ki kahin ek letter ki tiles band ring banati hain ya nahi.**

```text
Input   Output
3 3     YES
xxy
xxz
zyy
```

Upar left square ki chaar `x` tiles ek doosre ko gol me chhooti hain, to jawab YES hai.

## Samasya samjho

- Sirf side share karne wali tiles judi maani jaati hain; kone nahi.
- Ring ek hi letter use karti hai aur koi tile dobara nahi aati.
- Ek tile par jaakar seedha wapas aana ring nahi, kyunki usme sirf 2 tiles hain.

> **Note:** Grid me side se judi tiles ka koi bhi loop apne aap kam se kam 4 tiles ka hota hai, to bas ye pata karna hai ki loop hai ya nahi.

## Hal tak pahuncho

### Example 1: ek lamba raasta jo band nahi hai

Rows `qqq`, `qrr`, `qqq` lo. `q` tiles upar se, left side se neeche, aur neeche wali row par chalti hain. Upar aur neeche ki row ke right sire saath nahi lagte, kyunki beech me `r` tile hai. To raasta khula hai aur jawab NO hai.

**Kyun ye example?** Saat equal tiles bahut hain, phir bhi kuch band nahi karti. Sirf group ka size kuch saabit nahi karta.

### Brute force

Har wo tile hatao jiske apne letter ke 2 se kam padosi bache hain, round dar round. Ring wali tile ke paas hamesha 2 rehte hain. Lambe ghumavdaar raaste par ek round bahut kam tiles hataata hai, to 250000 tiles par billions of checks lag sakte hain.

### Optimal

Har tile ko node aur saath lagti equal tiles ke har jode ko edge samjho. Bina loop ke juda group ek tree hota hai. Union find se edges ek ek karke jodo, sirf right aur neeche dekho taaki har edge ek hi baar aaye. Agar koi edge do aisi tiles jodta hai jo pehle se ek group me hain, to unke beech pehle se doosra raasta tha, aur ye edge ring band karta hai. Agar aisa koi edge nahi, to ring nahi.

## Code likho

Input padho, `hasRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-ring-of-same-letter-ti-run]]

Time complexity O(h · w · α(h · w)) hai aur extra space O(h · w) hai.

Aam galti: depth first search me jis tile se abhi aaye use bhi visited padosi ginna. Tab har do equal tiles ring jaisi dikhti hain.

**Ek group ke andar ka edge hi undirected graph me cycle banata hai.**
