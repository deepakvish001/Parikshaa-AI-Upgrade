## Samasya

**Kam se kam ek cup se ban sakne wali alag matraein gino.**

```text
Input     Output
4         9
2 3 5 2
```

Cups me 2, 3, 5 aur 2 ml aata hai. Ban sakne wali matraein 2, 3, 4, 5, 7, 8, 9, 10 aur 12 hain, yaani 9 matraein.

## Samasya samjho

- Har cup zyada se zyada ek baar lagta hai, par do cups ka size same ho sakta hai.
- Do alag choices se bani ek hi matra ek baar ginte hain.
- Kam se kam ek cup lagta hai, isliye 0 ml nahi ginte.

> **Note:** Har cup zyada se zyada 100 ml ka hai aur cups zyada se zyada 100 hain, isliye koi matra 10^4 se badi nahi hoti.

## Hal tak pahuncho

### Example 1: teen cups, jinme do barabar

Cups 4, 4 aur 7 lo. Shuru me sirf 0 hai. Pehle 4 ke baad 0 aur 4. Doosre 4 ke baad 0, 4 aur 8. 7 ke baad 7, 11 aur 15 bhi mil jate hain. 0 se upar matraein 4, 7, 8, 11 aur 15 hain, to jawab 5 hai.

**Kyun ye example?** Do barabar cups se 4 do tareekon se banta hai, phir bhi use ek hi baar ginna hai.

### Brute force

Cups ki har choice banao aur har total set me daalo. 100 cups par 2^100 choices hoti hain.

### Optimal

Choices bahut zyada hain par totals zyada se zyada 10^4. Isliye har total ke liye ek true/false box rakho. Shuru me sirf 0 true hai. `x` ml ke cup ke liye har true total `s` se `s + x` bhi true ho jata hai. `s` ko ab tak ke sabse bade total se 0 tak neeche chalao, taaki is cup se bana total isi cup se dobara aage na badhe. Aakhir me 0 ko chhod kar true boxes gino.

## Code likho

Input padho, `countAmounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kitchen-cups-different-milk-am-run]]

Time complexity O(n · S), S is the sum of all cups hai aur extra space O(S) hai.

Aam galti: 0 wala box bhi gin lena, ya upar ki taraf chal kar ek cup kai baar laga dena.

**Jab jod chhote hon, to choices nahi, jod store karo.**
