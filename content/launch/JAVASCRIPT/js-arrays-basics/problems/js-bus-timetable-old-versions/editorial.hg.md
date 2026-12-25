## Samasya

**Ek stop ka naam badal kar naya timetable kaise banayein, purane versions bachate hue aur na badli cheezein share karte hue?**

```text
Input           Output
2               same 2
7 2 gate lake   7: gate lake
9 1 fort        9: fort
1               7: gate lake
0 1 2 lake      9: fort
```

Pehla sample wahi naam maangta hai jo stop ka pehle se hai, isliye kuch nahi banta aur purana array return hota hai.

## Samasya samjho

- Ek version sirf route objects ke references ka array hai.
- Kisi bhi reference se likha hua har us version mein dikhta hai jo use rakhta hai.
- Program sharing ko `===` se check karta hai.

> **Note:** sirf badle hue raaste ko copy karne ko structural sharing kehte hain.

## Hal tak pahuncho

### Example 1: teen level andar ek change

Routes `A` aur `B` lo, aur `B` ka pehla stop rename karo. `B` ke liye naya `stops` array banao aur usme naam likho. `B` ke liye naya object banao jisme ye array ho. Naya bahari array banao jisme `A` pehle jaisa aur naya `B` ho. Teen cheezein nayi hain, aur `A` apne stops ke saath share hota hai.

**Kyun ye example?** isse theek dikhta hai ki change ko kaunsi copies chahiye.

### Brute force

Routes par loop chalao aur badalne wale route ke alawa har route ka purana object push karo, badalne wale ko naye `stops` array ke saath banao. Result wahi hai, lines zyada hain.

### Optimal

Pehle stop ko `name` se compare karo; barabar ho to `routes` return karo. Warna `stops` array spread karo, naam set karo, bahari array spread karo, aur index `r` par `{ ...routes[r], stops }` rakho. Spread copy shallow hoti hai, aur na badle hisson ke liye humein yahi chahiye. `structuredClone` jaisi deep copy bhi purana version bachati hai, par tab koi route share nahi hota.

## Code likho

Input padho, `changeStop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (m + k)) hai aur extra space O(q * (m + k)) hai.

Aam galti: sirf bahari array copy karke shared route mein likhna.

**Change tak ka raasta copy karo, baaki share karo.**
