## Samasya

**Aise steps chalao jinme memory aur gradient ke mix ka sirf sign weights ko chalata hai, aur saath mein decay.**

```text
Input                 Output
1                     0.64715200 -1.78834400 4.70596000
3 3 0.1 0.5 0.9 0.2   6.06000000 -0.00151000 0.00000000
1.0 -2.0 5.0
40.0 -0.01 0.0
-2.0 -0.03 0.0
30.0 0.02 0.0
```

Step 2 par weight 1 ka gradient -2 hai, par uski memory 4 hai, isliye mix 1 hai aur weight neeche hi jaata rehta hai. Uski aakhri value mein decay ka khinchav bhi hai.

## Samasya samjho

- `mix` disha chunta hai, `hold` memory update karta hai.
- 0 ka sign 0 hai, isliye jis weight ke paas gradient aur memory dono nahi, us par sirf decay lagta hai.
- Disha aur decay dono step se pehle ki values use karte hain.

> **Note:** Saare steps barabar lambe hain, isliye `lr` akela batata hai ki weight ek step mein kitna ja sakta hai. Aisa rate aam taur par doosre optimizers se kai guna chhota rakha jaata hai.

## Hal tak pahuncho

### Example 1: ek weight aur do gradients

`lr` 0.1, `mix` 0.5, `hold` 0.9, `decay` 0, weight 0. Gradient 10: mix 5, weight -0.1, memory 1. Gradient -0.5: mix 0.5 - 0.25 = 0.25, weight -0.2, memory 0.9 - 0.05 = 0.85.

**Kyun ye example?** Doosra gradient ulti taraf hai, par pehle ki memory usse zyada taakatwar hai.

### Brute force

Plain Python mein ek ek weight, sign ke liye do comparisons. Sahi hai, par millions of weights wale model ke liye dheema.

### Optimal

Sirf steps ek doosre par tike hain, weights nahi. Isliye rows par loop chalao aur har row ko ek array maano: pehle disha, phir weights, phir memory. Is order mein koi line pehle se nayi value nahi padhti. `np.sign` 0 par 0 deta hai.

## Code likho

Input padho, `sign_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T * d) hai aur extra space O(d) hai.

Aam galti: Memory ko pehle update karna. Tab abhi ka gradient memory mein bhi gina jaata hai aur mix mein bhi, aur disha badalne ke paas sign galat aata hai.

**Sign batata hai kidhar, `lr` batata hai kitna, aur decay apna hisaab alag rakhta hai.**
