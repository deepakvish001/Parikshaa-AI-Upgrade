## Samasya

**Har kachchi matra ke liye nikaalo ki bahut chhote badlaav ki ek unit par aakhri result kitna hilta hai.**

```text
Input             Output
2                 8.000000 4.000000 2.000000
2 2               0.462117 0.786448 0.000000 0.000000
2.00 3.00
mul 0 1
add 2 0
3 2
0.50 -1.00 4.00
max 0 1
tanh 3 3
```

Pehli matra do raaston se ant tak pahunchti hai, product se aur seedhe, isliye uska pull 3 + 1 = 4 hai.

## Samasya samjho

- Results `0` se `n - 1` kachchi matra hain; steps ke number unke baad aate hain.
- Ek result do baar use ho sakta hai, ek hi step mein bhi.
- Jo matra ant tak nahi pahunchti uska pull 0 hai.

> **Note:** Ek loss wale bade network ki slopes aise hi milti hain: laakhon inputs, ek aakhri number.

## Hal tak pahuncho

### Example 1: teen chhote steps

x = 2 lo. Step 1 hai x + x = 4, step 2 hai wo guna x = 8. Ulta chalo to step 2 ka pull 1 hai. Wo step 1 ko x ki value 2 deta hai, aur x ko step 1 ki value 4. Step 1 ka pull 2 hai aur wo x ko 2 aur phir 2 deta hai. Kul x ko 4 + 2 + 2 = 8 mila.

**Kyun ye example?** Ek hi matra teen baar use hui, aur har use gina jaata hai.

### Brute force

Har kachchi matra ke liye poori recipe ek baar chalo. 20,000 matra aur 40,000 steps par ye 800 million steps hain.

### Optimal

Ant se poocho. Aakhri result ka pull 1 hai. Ulta chalte hue jab ek step par pahunchte hain, to use karne wale saare steps dekhe ja chuke hote hain, isliye uska pull poora hai. `add` use waise hi deta hai, `mul` doosri value se guna karke, `max` sirf jeetne wale ko, `tanh` ek minus apne result ke square se guna karke. Ek chakkar mein saare pulls.

## Code likho

Input padho, `pinch_effect` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: Pull mein jodne ki jagah use set kar dena. Do baar use hua result tab apna ek hi raasta rakhta hai.

**Inputs bahut hon aur output ek, to output se shuru karo.**
