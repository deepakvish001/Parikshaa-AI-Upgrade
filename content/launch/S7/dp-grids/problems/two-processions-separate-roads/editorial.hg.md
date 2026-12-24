## Samasya

**Do alag raaste chuno jo milkar sabse zyada paisa jama karein.**

```text
Input   Output
3 3     32
1 5 5
5 0 5
5 5 1
```

Ek raasta upar aur daayein side leta hai, doosra baayein aur neeche. Sirf dono sire share hote hain, aur 32 jama hota hai.

## Samasya samjho

- Dono raaste upar-baayein se neeche-daayein, sirf right ya down.
- Wo aur kahin nahi mil sakte.
- Negative number fees hai; dono shared sire ek baar ginte hain.

> **Note:** Saath chalkar fees nahi bach sakti, kyunki raaste share nahi ho sakte. Raasta har baar ek right ya down badhta hai, to `t` steps ke baad dono diagonal `row + column = t` par hote hain.

## Hal tak pahuncho

### Example 1: ek ameer raasta jo doosre ko kharab karta hai

Zyadatar bade numbers se ghoomta raasta shehar ko do hisson me kaat sakta hai aur doosre juloos ke liye sirf gareeb chowk bachte hain. Thode kam ameer do raaste milkar zyada de sakte hain.

**Kyun ye example?** Isse dikhta hai ki pehle ek raasta chunna galti hai.

### Brute force

Saare raaste list karke har jodi try karo. 70 by 70 shehar me raaste itne hain ki list bhi nahi ho sakte.

### Optimal

Dono ko saath chalao. `t` steps ke baad state do rows `a` aur `b` hai; column `t` minus row hai. `a < b` rakho, to raaste kabhi nahi chhoote: jo do right/down raaste koi chowk share nahi karte, unka kram same rehta hai. Har state chaar pehli states se aati hai, kyunki har raasta right ya down chala. Dono petiyan jodo. Aakhri se pehle wale diagonal par dono end ke bagal me hote hain, aur end ka paisa ek baar judta hai. Sirf pichhla diagonal store hota hai.

## Code likho

Input padho, `bestDonations` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-processions-separate-roads-run]]

Time complexity O((n + m) · n^2) hai aur extra space O(n^2) hai.

Aam galti: best raasta dhoondhna, use khaali karna, aur doosra dhoondhna.

**Jo do paths nahi milne chahiye, wo diagonal par ek state hain jisme ek hamesha upar rehta hai.**
