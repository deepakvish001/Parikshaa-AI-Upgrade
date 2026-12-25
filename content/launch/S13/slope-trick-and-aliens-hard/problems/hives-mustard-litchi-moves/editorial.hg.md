## Samasya

**Har `k` ke liye sabse badi kamaai batao jab hives theek `k` baar jagah badalte hain.**

```text
Input       Output
5           31 36 34 31 28
4 9 7 5 6
2 1 3 7 9
```

Hafte 3 ke baad ek move 36 laata hai. Har agla move kahin ek kharaab hafta leta hai, aur chaar moves par 28 reh jaata hai.

## Samasya samjho

- Pehli jagah khuli hai aur move nahi ginti.
- Theek `k` moves ka matlab hai ki bure moves bhi karne pad sakte hain.
- Jawab `k` me ek seedhi pahaadi nahi hain.

> **Note:** Pehli aur aakhri jagah fix ho to saare possible `k` even hain ya saare odd.

## Hal tak pahuncho

### Example 1: beech me ek achha hafta

Sarson 9, 0, 9 aur litchi 0, 9, 0 laati hai. Bina move ke 18. Ek move me zyada se zyada 18: sarson, litchi, litchi. Do moves me 27. Faayde pehle 0 aur phir 9 hain, yaani badhte hain.

**Kyun ye example?** Yahan har move ki ek fees ek move ka jawab kabhi nahi dhoondh sakti.

### Brute force

Hafton aur moves ki table 60000 hafton me karib 3.6 · 10^9 steps leti hai.

### Optimal

Pehli aur aakhri jagah fix karo. Moves ka har pair doosri jagah par ek aur block jodta hai, aur aise blocks ke faayde sirf ghatte hain. Isliye chaaron lists concave hain. Season ko do hisson me kaato aur dono solve karo. Kaat par jagahen fix hon to moves baantne ka sabse achha tareeka hai dono lists ke faayde bade se chhote merge karna. Kaat par badlaav ek move hai, aur siron ki jagahon ke saath wo ek extra pair poora kar sakta hai: tab list ek se khisakti hai. Har index par badi value lo.

## Code likho

Input padho, `allMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hives-mustard-litchi-moves-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: saare `k` ke liye ek hi fees dhoondhna. Wo har us `k` ko chhod deti hai jo apne padosiyon ke beech ki line ke neeche hai.

**Agar function concave nahi hai, to un chhupi classes ko dhoondho jinme wo hai.**
