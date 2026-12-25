## Samasya

**Crossings ke un pairs ko gino jinke band hone par crossing 1 se crossing n tak har route kat jaata hai.**

```text
Input   Output
8 9     7
1 2
2 3
3 4
4 8
1 5
5 6
6 7
7 8
2 6
```

Koi crossing akeli kaafi nahi. Pair ko 2, 3, 4 me se ek aur 5, 6, 7 me se ek crossing chahiye. 5 ke saath 3 ya 4 band ho to 2 se 6 wali road city ko bacha leti hai, to 9 - 2 = 7 pairs kaam karte hain.

## Samasya samjho

- Depot aur airport kabhi pair ka hissa nahi hote.
- Agar ek crossing akeli kaafi hai, to uske saath har pair gina jaata hai.
- Jo crossing kisi route par nahi hai, wo bhi aise pair ka hissa ho sakti hai.

> **Note:** 1 se n tak seedhi road ho to city ko kuch nahi kaat sakta.

## Hal tak pahuncho

### Example 1: do akeli crossings ke beech ek double hissa

Roads 1-2, 2-3, 2-4, 3-5, 4-5, 5-6 lo. Crossings 2 aur 5 akeli kaafi hain. Wo 2 · 2 + 1 = 5 pairs deti hain. Pair 3, 4 unke beech ka hissa kaat deta hai, to jawab 6 hai.

**Kyun ye example?** Doosri tarah ke pairs tab bhi hote hain jab kuch crossings akeli kaafi hon.

### Brute force

Saare pairs band karo. Ye 450 million searches hain.

### Optimal

Ek route bhejo aur us par chalo: jis crossing ke around kuch nahi jaata wo akeli kaafi hai. Uske pairs gino aur use atoot bana do. Phir do routes P aur Q bhejo. Teesra bhi aa jaye to ruko. P ki har place ke liye ek badhti search Q ki wo aakhri place dhoondhti hai jahan buses ab bhi pahunchti hain, to Q ko wahin ya baad me kaatna hoga. Q se bhi yahi karo. Limits sirf badhti hain, to two pointers saare pairs gin lete hain.

## Code likho

Input padho, `closingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-closed-crossings-cut-the-c-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf P se Q wali limit lena.

**Do-vertex cuts do routes ki places ke pairs hain jinki limits badhti hain.**
