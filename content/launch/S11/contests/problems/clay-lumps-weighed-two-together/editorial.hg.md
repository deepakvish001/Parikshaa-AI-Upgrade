## Samasya

**Pairs ki readings ek-ek karke aati hain; batao ki do londe ka joint weight tay ho chuka hai ya nahi, aur ho to kitna.**

```text
Input     Output
4 7       5
+ 1 2 5   -1
? 2 1     6
+ 2 3 7   -1
? 1 3
+ 1 3 6
? 1 3
? 4 1
```

Do readings londe 1, 2, 3 ko ek line me jodti hain, to 1 aur 3 ka sirf difference pata hai. Teesri reading 3 lambai ka loop banati hai, aur phir us group ka har weight pata chal jaata hai.

## Samasya samjho

- `+` event do weights ke beech ek equation hai.
- `?` event sum poochta hai, akele weights nahi.
- Sum tay ho sakta hai jab dono weights abhi free hon.

> **Note:** Positive hone ka use nahi hota, isliye sirf equations matter karti hain.

## Hal tak pahuncho

### Example 1: teen readings ki ek line

Readings 1+2 = 10, 2+3 = 9, 3+4 = 8 lo aur londe 1 ko x bolo. Tab londa 2 hai 10 - x, londa 3 hai x - 1, aur londa 4 hai 9 - x. Pair 1 aur 4 ka sum 9 hai, x kuch bhi ho. Pair 1 aur 3 ka sum 2x - 1 hai, to tay nahi.

**Kyun ye example?** Isse dikhta hai ki chain me sign badalte rehte hain, aur sirf ulte sign cancel hote hain.

### Brute force

Saari equations rakho, row-reduce karo, aur dekho ki poocha gaya sum unka mel hai ya nahi. 30000 events ke liye bahut slow.

### Optimal

Har group me har weight sign * x + offset hai, jahan x root ka weight hai. Path compression wala union-find parent tak sign aur offset rakhta hai. Do groups ke beech ki reading ek root ko doosre ka child banati hai. Group ke andar ki reading me ya to sign ulte hote hain, aur kuch naya pata nahi chalta, ya sign same hote hain, aur tab x solve hota hai. Merge par known x naye root par chala jaata hai. Sawaal ka jawab tab milta hai jab pair ek group me ulte sign ke saath ho, ya dono roots known hon.

## Code likho

Input padho, `pairWeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clay-lumps-weighed-two-togethe-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: do alag solve ho chuke groups ke liye -1 bolna.

**Har value ka number nahi, formula rakho: ek unknown guna sign, plus ek constant.**
