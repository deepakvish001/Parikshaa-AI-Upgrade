## Samasya

**Har kilometre grant x ke liye flyovers ke us set ka best total batao jo saare rules maanta hai.**

```text
Input         Output
4 2 6         0 0 1 4 14 21
4 -9 -10 -6
1 2 3 1
1 2
3 4
0 1 2 3 5 6
```

Grant 1 tak kuch mat banao, grants 2 aur 3 par flyovers 1 aur 2, aur 5 aur 6 par chaaron.

## Samasya samjho

- Ek set ka total `P + L · x` hai: uske gains aur uske kilometre.
- Rule `u v` kehta hai ki `u` ke saath `v` bhi aata hai.
- Khaali set allowed hai, to koi jawab negative nahi hota.

> **Note:** Crossing poora number hona zaroori nahi, par saari grants poore number hain.

## Hal tak pahuncho

### Example 1: lines 0, -5 + 3x aur -21 + 7x

Ends ki lines 0 aur -21 + 7x, 3 par milti hain. 3 par cut -5 + 3 · 3 = 4 > 0 deta hai, ek nayi line. Left pair 5/3 par milta hai, to grants 1 aur 2 check hoti hain. Right pair 4 par milta hai. Kuch naya nahi milta.

**Kyun ye example?** Isse check ke dono result dikhte hain: nayi line, ya saboot ki pair kaafi hai.

### Brute force

Har grant par ek minimum cut matlab 50000 flows, bahut slow.

### Optimal

Ek x ke liye minimum cut best allowed set deta hai. Saare sets ka best total kai lines me sabse upar wali hai. x badhe to har flyover ki value badhti hai, isliye best set sirf badhta hai. Wo zyada se zyada n baar badh sakta hai, to n + 1 tak pieces hain. Dono ends ki best lines lo. Unke crossing se theek pehle aur theek baad ki poori grants par cut chalao. Upar ki line mile to range do hisson me banto; warna wahi do lines kaafi hain. Phir har grant ka piece binary search se dhoondho.

## Code likho

Input padho, `bestTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flyover-plans-for-every-grant-run]]

Time complexity O(n) flows and O(q log q) hai aur extra space O(n + m + q) hai.

Aam galti: ek ek flyover jodna. Do flyovers kisi shared flyover ka kharch kabhi sirf milkar nikaal paate hain.

**Agar har set ek line hai aur best sets ek ke andar ek hain, to thode se cuts har parameter ka jawab dete hain.**
