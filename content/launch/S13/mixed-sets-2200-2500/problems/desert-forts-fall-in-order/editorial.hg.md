## Samasya

**Kile lene ka kram aur engine wale kile aise chuno ki sabse kam sipahi jaayen.**

```text
Input     Output
4 1       15
3 2 6 9
1 2 3
```

Engine kila 4 muft me leta hai. Kile 3 aur 1 tab girte hain jab kamzor kila 2 khada hai, aur 8 aur 5 lete hain. Kila 2 aakhir me aata hai aur 2 leta hai, to kul 15.

## Samasya samjho

- Sirf sabse taakatwar khade padosi ka daam lagta hai, jod ka nahi.
- Engine se liya kila muft hai, chaahe taakatwar padosi khade hon.
- Engines bacha dena theek hai.

> **Note:** Raaston me koi loop nahi hai. Isliye har raaste ke liye tum aazaadi se keh sakte ho ki kaun sa kila pehle girega, aur saare kilon ka koi kram usse mel khaata hai.

## Hal tak pahuncho

### Example 1: taakatwar kilon ke beech ek kamzor kila

Kile 1 ki taakat 5 hai, chaar padosiyon ki 6 hai, aur ek ki 100. Agar kila 1 daam 6 de, to chaaron khade reh sakte hain. Sabse bada kila usse pehle girta hai aur uske liye 5 deta hai. Extra nuksaan 6 + 5 = 11 hai. Sabse bade ka daam dena 100 leta.

**Kyun ye example?** Best daam na zero hai, na sabse taakatwar padosi. Wo beech ki value hai.

### Brute force

Liye gaye kilon ke har set ke liye har agla kila try karo. Ye `2^n` sets hain, karib 20 kilon ke baad namumkin.

### Optimal

Har raaste ka faisla alag karo. Har kile ke liye engines ki ginti par do tables rakho: upar wala kila pehle girta hai, ya wo khada hai. Bachchon ko taakat se sort karo. Agar kila `t` deta hai, to `t` tak ke bachche apni do tables me se behtar lete hain, aur zyada taakatwar bachche pehle girte hain. Pehle group ke liye prefix join, doosre ke liye suffix join. Upar wala kila khada ho to daam kam se kam uski taakat hai. Engine ho to daam zero hai aur saare bachche aazaad hain.

## Code likho

Input padho, `leastLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:desert-forts-fall-in-order-run]]

Time complexity O(n log n + n · engines²) hai aur extra space O(n · engines) hai.

Aam galti: upar wale kile ka daam bachche ke daam me jod dena. Dono me se sirf bada wala lagta hai.

**Jab sirf maximum ka daam lagta hai, to padosiyon ko sort karo aur ek prefix ka daam do.**
