## Samasya

**Aisa card dhoondo jise hatane se line dono taraf se same ho jaye, ya batao ki zaroorat nahi ya koi card kaam nahi karta.**

```text
Input          Output
abcdqxyxdcba   5
```

Pehli chaar jodiyan milti hain: a se a, b se b, c se c, d se d. Phir q aur x alag hain. q hatane par beech me xyx bachta hai, jo mirror hai. To jawab card 5 hai.

## Samasya samjho

- `s` cards ki line hai, aur card ke number 1 se shuru hote hain.
- `0` matlab koi card hatana nahi. `-1` matlab ek card hatana kaafi nahi.
- Kai cards sahi ho sakte hain, aur koi bhi maana jaata hai.

> **Note:** Card hatane se baaki cards ka order nahi badalta, isliye bahar ki mili hui jodiyan apni jagah rehti hain.

## Hal tak pahuncho

### Example 1: sirf right side hi chalta hai

`acbcac` lo. Pehla a seedha aakhri c se takrata hai, to in dono me se ek jayega. Left wala a hatao to cbcac bachta hai, jo mirror nahi hai. Aakhri c hatao to acbca bachta hai, jo mirror hai. To jawab card 6 hai.

**Kyun ye example?** Doosra letter c hai, aakhri letter jaisa. Jaldi me andaza lagane wala yahan left card hata dega aur galat ho jayega.

### Brute force

Har card ek-ek karke hatao aur baaki ko ulte se milao. Ye 100000 letters ki 100000 copies hain, karib 10 billion steps, bahut slow.

### Optimal

`i` ko left sire par aur `j` ko right sire par rakho. Jab tak letters milte hain, dono ko andar lao, kyunki mili hui bahari jodi rakhna kabhi nuksaan nahi karta. Dono mil gaye to jawab 0. Pehle mismatch par hatne wala card `i` ya `j` hi hoga. Range `i+1..j` check karo, phir `i..j-1`. Dono mirror na hon to jawab -1.

## Code likho

Input padho, `cardToRemove` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mirror-banner-one-card-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf agla letter dekhkar side chun lena. Dono side sahi lag sakti hain, aur poora check hi fark batata hai.

**Pehle mismatch par dono side try karo, aur har ek sirf ek baar.**
