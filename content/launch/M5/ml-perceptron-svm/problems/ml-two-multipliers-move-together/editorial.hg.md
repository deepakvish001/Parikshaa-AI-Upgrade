## Samasya

**Pair moves ki list chalao jo $D$ badhate hain aur multipliers ka balance banaye rakhte hain.**

```text
Input     Output
1         2 0.250000000
3 2 1 0   0.500000000 0.750000000 0.250000000
1 -1 1
0 0 0
2 0 1
0 2 1
1 1 4
0 1
2 1
```

Pehla pair 0, 0 se 0.5, 0.5 par jaata hai. Doosre pair mein dono 1 / 4 badhte hain, isliye row 1 ant mein 0.75 par hai.

## Samasya samjho

- Har pair pichhle pair ke chhode hue multipliers aur $b$ use karta hai.
- Seedhe ya upar mudte curve ki sabse achhi jagah interval ke sire par hoti hai.
- Skip hua pair kuch nahi badalta, aur wo gina nahi jaata.

> **Note:** $K$ mein dot products hon to bend $\eta$ ek squared distance hai, isliye tab wo kabhi negative nahi hota. Do barabar rows use 0 kar deti hain, aur haath se bhari table use negative kar sakti hai.

## Hal tak pahuncho

### Example 1: ek pair jo deewar se takrata hai

Labels 1 aur -1 hain, $C$ 1 hai, multipliers 0.5 aur 0.2 hain, slope 3 aur bend 2. Choti 0.2 + 1.5 = 1.7 par hai. Farq -0.3 tay hai, isliye $H$ 0.7 hai. Pair 1 aur 0.7 par jaata hai.

**Kyun ye example?** Doosra multiplier akela 1 tak ja sakta tha; uska saathi use pehle rok deta hai.

### Brute force

Har pair ke liye teen trial points par poora $D$ nikalo. 300 rows aur 5000 pairs par ye ek billion se zyada terms hain.

### Optimal

`K` ke columns ke saath do dot products errors dete hain. Labels batate hain ki sum tay hai ya farq, aur usse $L$ aur $H$. Neeche mudte curve par step slope bhaag $\eta$ hai, interval mein kaata hua. Warna dono siron par $G$ compare karo. Saathi step ka $-y_i y_j$ guna badalta hai. $b$ ke liye move se pehle wale errors kaafi hain.

## Code likho

Input padho, `run_pairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · n) hai aur extra space O(n) hai.

Aam galti: $\alpha_j$ ko sirf 0 aur $C$ par kaatna. Tab $\alpha_i$ ko bhi kaatna padta hai, aur balance toot jaata hai.

**Ek hilta hai, doosra keemat deta hai, aur box batata hai ki kab rukna hai.**
