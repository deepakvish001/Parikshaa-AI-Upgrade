## Samasya

**Aise raaste ka har k-th token likho jo ghera dar ghera jaata hai aur har ghere par disha badalta hai.**

```text
Input   Output
3 3 2   2 6 8 4
1 2 3
4 5 6
7 8 9
```

Border clockwise chalta hai: 1, 2, 3, 6, 9, 8, 7, 4. Beech ki kursi 5 doosra ghera hai. k = 2 ke saath 2nd, 4th, 6th aur 8th kursi se 2, 6, 8 aur 4 milte hain.

## Samasya samjho

- Ghera us rectangle ka border hai jo abhi bacha hai.
- Kursiyon ki ginti poore raaste me chalti hai, har ghere me alag nahi.
- Ek row ya ek column wale ghere me disha badalne jaisa kuch nahi.

> **Note:** Raasta har kursi par ek hi baar jaata hai, isliye use waise hi chala kar dekhna kaafi tez hai. Asli kaam kram sahi rakhna hai.

## Hal tak pahuncho

### Example 1: doosra ghera jo ulti taraf ghoomta hai

4 rows aur 4 columns lo jinme 1 se 16 hain, aur k = 4. Border 1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5 hai aur 4, 15, 5 deta hai. Andar ka ghera pehle neeche chalta hai: 6, 10, 11, 7. Uski aakhri kursi number 16 hai, to 7 uthta hai.

**Kyun ye example?** Andar ka ghera disha ka badalna dikhata hai: clockwise chalte to 7 ki jagah 10 uthta.

### Brute force

Ek marker ko kadam kadam badhao, dekhi hui kursiyon ka set rakho aur agli kursi mana ho to mud jao. Ye sahi hai, par har ghere ka set banana zaroorat se zyada kaam hai.

### Optimal

top, bottom, left aur right rakho. Har ghere ke liye upar ki row likho, phir daaya column. Agar ghere me kam se kam 2 rows aur 2 columns hain to neeche ki row ulti aur baaya column upar ki taraf jodo. Even ghere me pehli kursi rakho aur baaki ulti karo, yahi anticlockwise raasta hai. Kursiyan gino aur jab ginti k se poori bate tab token lo.

## Code likho

Input padho, `prizeTokens` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:prize-seats-ring-by-ring-run]]

Time complexity O(rows · cols) hai aur extra space O(rows + cols) hai.

Aam galti: ek row wale ghere ki neeche wali row dobara jodna, ek line wale ghere ko ulta karna, ya har ghere par counter zero karna.

**Parat dar parat chalne ke liye chaar border aur ek counter kaafi hain.**
