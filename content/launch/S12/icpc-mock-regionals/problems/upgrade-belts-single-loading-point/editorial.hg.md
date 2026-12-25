## Samasya

**Wo sabse chhota power batao jisme koi station sab tak pahunche, aur aise stations gino.**

```text
Input   Output
4 3     4 1
1 2 5
3 2 4
3 4 7
```

Power 4 sirf belt 3→2 ko two-way banata hai, aur tab station 1 sab tak pahunchta hai.

## Samasya samjho

- Controller chhoti rating wali saari belts ek saath two-way karta hai.
- Bada power kabhi koi raasta nahi hatata.
- Ginti sabse chhote chalne wale power par li jaati hai.

> **Note:** Power sirf raaste jodta hai, to "koi station chalta hai" ek hi baar no se yes hota hai.

## Hal tak pahuncho

### Example 1: candidate dhoondhna

Belts 2→1 aur 2→3. 1 se search sirf 1 paata hai. Station 2 naya hai, uska search 3 paata hai. Aakhri root 2 hai. Wo 1, 2, 3 tak pahunchta hai, aur 2 tak sirf 2 pahunchta hai.

**Kyun ye example?** Yahan pehla root achha station nahi hai, to aakhri wala hi matter karta hai.

### Brute force

Har power try karo aur har station se search karo: bahut slow.

### Optimal

0 aur ratings par binary search. Ek power ke liye har bache unvisited station se search shuru karo. Maan lo achha station hai. Jo search use pehli baar visit karta hai wo baaki sab bhi visit karta hai, to wahi aakhri search hai. Uska root achhe station tak pahunchta hai, to root bhi achha hai. Ek aur search se aakhri root check karo. Chale to achhe stations theek wahi hain jo root tak pahunchte hain, jo ulti belts par ek search se milte hain. Sabse badi rating bhi fail ho to -1.

## Code likho

Input padho, `cheapestPower` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:upgrade-belts-single-loading-p-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: sirf station 1 se test karna, ya pehla root lena.

**Directed graph me "sab tak pahunchne wala" vertex sirf aakhri search root ho sakta hai.**
