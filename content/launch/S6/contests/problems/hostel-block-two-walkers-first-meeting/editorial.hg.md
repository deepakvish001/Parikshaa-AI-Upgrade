## Samasya

**Har raat ke liye, tree paths par chalte do walkers pehli baar jis minute ek jagah hon, uska double nikaalo, warna -1.**

```text
Input         Output
5 3           3
1 2 3 2       6
1 4 0 4 1 0   -1
1 3 2 5 2 2
1 2 0 3 4 0
```

Sample 1 ki pehli raat 3 corridors par aamne-saamne ki walk hai, to wo 1.5 minute baad cross karte hain aur jawab 3 hai.

## Samasya samjho

- Milne ki jagah sirf wo ho sakti hai jo dono paths par ho.
- Do tree paths ka shared hissa ek path, ek landing, ya khali hota hai.
- Meeting corridor ke andar bhi ho sakti hai, isliye minute ka double maanga hai.

> **Note:** Shared hissa pata chalne ke baad tree ki zaroorat nahi rehti. Wo ek seedhi line hai aur do entry minutes.

## Hal tak pahuncho

### Example 1: delay jo bas kaafi chhota hai

Maano shared hissa 3 corridors ka hai, Aman usme minute 4 par aata hai aur Bina doosre sire se minute 6 par. Fark 2 hai, jo 3 se zyada nahi, to wo (4 + 6 + 3) / 2 = 6.5 par milte hain aur jawab 13 hai.

**Kyun ye example?** Fark 4 hota to Aman tab tak us hisse se nikal chuka hota, aur jawab -1 hota.

### Brute force

Dono paths likho aur walkers ko aadhe-aadhe minute par follow karo. Har raat 100000 steps tak lag sakte hain, kul karib ek billion.

### Optimal

Ancestor tables banao. `c` se aane wala path Aman ke path se jis landing par judta hai, wo `a`, `b`, `c` ke teen lowest common ancestors me sabse gehra hai. `d` ke liye bhi yahi karo aur dono landings ko x aur y kaho. Agar x aur y same hain, to wo landing tabhi shared hai jab Bina ke path par ho. Warna shared hissa x se y tak hai. Agar x, y se `a` ke zyada paas hai, to dono ek hi disha me chalte hain aur tabhi milte hain jab x me saath ghusein. Warna wo aamne-saamne hain: entry minutes ka fark length se milao.

## Code likho

Input padho, `meetTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-block-two-walkers-first-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: corridor ke andar wali crossing bhool jaana, ya ye maan lena ki ek hi disha me chalne wale ek doosre ko pakad lenge.

**Sawal ko shared segment tak chhota karo, phir wo school ka arithmetic hai.**
