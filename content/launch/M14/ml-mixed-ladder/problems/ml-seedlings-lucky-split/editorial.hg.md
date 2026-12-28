## Samasya

**Unhi paudhon ko do kyariyon mein baantne ke saare tareekon mein se wo gino jinka gap asli gap jitna bada hai.**

```text
Input   Output
2       1 0.100000
2 3     6 1.000000
7 8
3 4 5
2 2
1 4
4 1
```

Gap 3.5 hai aur baaki 9 jodiyon mein se koi wahan nahi pahunchti, isliye hissa 10 mein 1 hai.

## Samasya samjho

- Kyariyon ke size wahi rehte hain; sirf paudhe jagah badalte hain.
- Dono dishayein ginti hain, aur asli batwara bhi.
- Barabar unchai ke paudhe alag alag gine jaate hain.

> **Note:** Chhota hissa kehta hai ki kismat aisa kam karti hai. Ye is baat ka chance nahi hai ki khaad bekaar hai.

## Hal tak pahuncho

### Example 1: 1 aur 3 paudhon ki kyariyan

Kyari 1 mein 6 hai, kyari 2 mein 1, 2, 3. Kul 12 hai, isliye kyari 1 ka sum s ho to gap ka 3 guna 4s aur 12 ki doori hai. Asli 12 hai. 1, 2 aur 3 se 8, 4 aur 0 aate hain. Ginti 4 mein se 1, hissa 0.25.

**Kyun ye example?** Ek sum hi gap tay karta hai, aur poore numbers kaafi hain.

### Brute force

Har batwara banao. Har kyari mein 30 paudhe hon to ye 10^17 se bhi zyada hain.

### Optimal

Gap sirf ek kyari ke sum par tika hai, aur wo 12000 tak ka poora number hai. Tareekon ki table rakho: chune paudhe aur sum. Unchai h ka har naya paudha upar wali row ko h jagah khiska kar jodta hai. Ant mein un sums ke tareeke jodo jinka gap kaafi bada hai. Gap ko dono size se guna karne par tulna exact rehti hai.

## Code likho

Input padho, `lucky_gap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N * k * S) hai aur extra space O(k * S) hai.

Aam galti: Average ko decimals mein tulna karna. Jo gap barabar hona chahiye wo zara sa chhota nikalta hai aur batwaron ka poora dher gaayab ho jaata hai.

**Jab bahut se cases ka sum ek ho, to sums gino, cases nahi.**
