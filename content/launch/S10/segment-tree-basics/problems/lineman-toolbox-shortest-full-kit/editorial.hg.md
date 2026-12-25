## Samasya

**Har badlav ke baad, ek range ke andar poles ka sabse chhota lagataar hissa batao jiske boxes me milkar saare parts hon.**

```text
Input     Output
4 4 2     2
1 0 2 1   3
2 1 4     2
2 1 3
1 2 2
2 1 4
```

Boxes 1, 0, 2, 1 hain. Poles 3 aur 4 dono parts dete hain, to pehla jawab 2. Poles 1 se 3 me teeno poles chahiye. Phir pole 2 ki value 2 ho jaati hai, aur poles 1 aur 2 milkar kaafi hain.

## Samasya samjho

- `kit[i]` parts ka set hai jo bits me likha hai.
- Stretch poora `l` aur `r` ke beech hona chahiye.
- Jawab poles ki ginti hai, ya -1.

> **Note:** Khaali box wale poles bhi length me gine jaate hain, kyunki stretch lagataar hona chahiye.

## Hal tak pahuncho

### Example 1: chaar poles ke do half

3 tarah ke parts aur halves 1 4 aur 2 1 lo. Left half ke right kinare se ek pole set {2} deta hai, do poles {0, 2} dete hain. Right half ke left kinare se ek pole {1} deta hai. To cross karne wale stretch ko left ke do poles aur right ka ek pole chahiye: 3 poles.

**Kyun ye example?** Best stretch dono halves ka hissa leta hai, isliye koi ek child use akela nahi jaanta.

### Brute force

Har start se right chalo jab tak set poora na ho. 20000 poles par ek sawaal karib 4 · 10^8 steps le sakta hai, aur sawaal 20000 hain.

### Optimal

Block ke kinare se chalo: parts ka set sirf badhta hai, isliye wo zyada se zyada `b` baar badalta hai. Node dono kinaron ke ye badlav aur apni best length rakhta hai. Do nodes jodne ke liye left wale ka har end lo. End jitna lamba hota hai, use poora karne wala right ka sabse chhota start kabhi lamba nahi hota, isliye ek pointer sirf peeche jaata hai. Parent ki list paas wale child ki list hai, uske baad door wale child se aaye naye parts. Sawaal apne covering nodes ko left se right jodta hai.

## Code likho

Input padho, `shortestKits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lineman-toolbox-shortest-full-run]]

Time complexity O((n + q · log n) · b) hai aur extra space O(n · b) hai.

Aam galti: left child ka sirf sabse lamba end lena. Kam parts wala chhota end kisi bahut chhote start se mil sakta hai.

**Chalte hue OR ke bas thode se steps hote hain, isliye node sab yaad rakh sakta hai.**
