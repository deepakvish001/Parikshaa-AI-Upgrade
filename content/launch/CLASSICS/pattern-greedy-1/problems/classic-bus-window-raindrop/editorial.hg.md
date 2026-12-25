## Samasya

**Batao ki boond baaki har boond ko nigal sakti hai ya nahi.**

```text
Input        Output
5 5          NO
30 4 8 6 5
```

Boond 5 se shuru karti hai aur 4, 5, 6, 8 lekar 28 par pahunchti hai. 30 wali boond ab bhi bhaari hai, aur kuch bacha nahi, to jawab `NO` hai.

## Samasya samjho

- Nigalne ka order apni marzi ka hai.
- Barabar weight wali boond nigli ja sakti hai.
- Weight sirf badhta hai, ghatta kabhi nahi.

> **Note:** Weight ghatta nahi, isliye jo boond abhi nigli ja sakti hai, wo baad me bhi nigli ja sakti hai.

## Hal tak pahuncho

### Example 1: jahan order se fark padta hai

4 se shuru karo, boondein `12 3 5` hain. Diye hue order me 12 pehle hi bhaari hai. Halki pehle lo: 3 se 7, 5 se 12, aur ab 12 allowed hai, to 24. Jawab haan hai.

**Kyun ye example?** Wahi boondein ek order me fail hoti hain aur doosre me pass, isliye order chunna padta hai.

### Brute force

Boondon ka har order try karo aur fail hue sets yaad rakho. 100000 boondon par orders try karna namumkin hai.

### Optimal

Kisi bhi allowed boond ko nigalna sirf madad karta hai, isliye sabse halki pehle lo. Weights sort karo aur chalte jao. Agar abhi ka weight agli boond se kam hai, to bachi har boond utni ya usse bhaari hai, to koi order aage nahi badh sakta. Warna use jod do. Weight karib 10^11 tak ja sakta hai, to 64 bits chahiye.

## Code likho

Input padho, `canSwallowAll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-bus-window-raindrop-run]]

Time complexity O(n log n) hai aur extra space O(1) besides the sorting hai.

Aam galti: weight ko 32-bit integer me rakhna. Wo negative ban jaata hai, aur jawab `NO` ho jaata hai.

**Jab lene se kabhi nuksaan nahi, to sabse sasta pehle lo.**
