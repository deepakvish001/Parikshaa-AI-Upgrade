## Samasya

**T tak wo seconds gino jin par kam se kam ek ghanti bajti hai.**

```text
Input   Output
3 20    9
1 4
3 6
2 10
```

Ghantiyan 5, 3 aur 2 baar bajti hain, kul 10. Second 20 se pehle sirf ghanti 1 aur 2 milti hain, ek baar, second 9 par. To 9 seconds hain.

## Samasya samjho

- Ghanti apne start se pehle chup rehti hai.
- Ghantiyon ka set ek pehle saanjhe second par aur phir har LCM second par milta hai, ya kabhi nahi.
- Periods 1000 se zyada nahi.

> **Note:** Ek jaisi parity wale periods wali do ghantiyan bhi kabhi na milein, aisa ho sakta hai.

## Hal tak pahuncho

### Example 1: do ghantiyan jo milti hain

T = 30 aur ghantiyan (2, 3) aur (5, 4) lo. Pehli 10 baar bajti hai aur doosri 7 baar. 5 se 4 ke kadam: 5 par pehli ghanti bhi bajti hai, to wo 5 par aur phir har 12 second par milti hain: 5, 17, 29. Jawab 10 + 7 - 3 = 14 hai.

**Kyun ye example?** Milne wale seconds 0 se shuru nahi hote, to T / LCM galat hoga.

### Brute force

Saare T seconds check karo. T = 10^12 par ye mumkin nahi.

### Optimal

Khaali set se shuru karo: 0 se har second, step 1. Ghanti (s, p) jodne ke liye pehle saanjhe second ko purane step ke kadamon se kam se kam s tak le jao, phir tab tak koodo jab tak (first - s), p se divide na ho. p kadam ke baad remainders dohraate hain, to chhod do: set kabhi nahi milta. Naya step LCM hai, T + 1 par kata hua. Har rakha hua set (T - first) / step + 1 seconds jodta ya ghatata hai.

## Code likho

Input padho, `ringingSeconds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bells-that-start-at-different-run]]

Time complexity O(2^k · p), p is the largest period hai aur extra space O(2^k) hai.

Aam galti: ye maan lena ki do ghantiyan baad wale start par milti hain. Wo bahut baad me ya kabhi nahi mil sakti.

**Overlap jodne se pehle poochho ki wo hai bhi ya nahi aur kahan se shuru hota hai.**
