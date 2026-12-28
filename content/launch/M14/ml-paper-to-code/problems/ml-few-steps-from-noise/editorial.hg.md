## Samasya

**Noise model ko kam baar bula kar, uneven steps ki grid par, ek point ko noise se saaf data tak le jao.**

```text
Input                 Output
1                     1.00000000 0.50000000
1 1 1 1 1 1 0.5 1 0   1.93072279 4.00000000
1 2                   2.00000000
1                     2.00000000
```

Bina spread ka ek group prediction ko har jagah 2 banata hai. Tab rule sirf noise ke hisse ko 0.795060 se 0.627271 aur phir 0 tak ghatata hai, isliye safar theek 2 par khatam hota hai.

## Samasya samjho

- Means har step ke baad liye jaate hain, aakhri step ke baad bhi.
- Model step ki shuruaat par bulaya jaata hai, time 0 par kabhi nahi.
- Weights ka sirf ratio maayne rakhta hai.

> **Note:** Saaf data kyun predict karein? Safar mein wo dheere badalta hai, aur constant prediction par rule kisi bhi step lambai ke liye exact hai.

## Hal tak pahuncho

### Example 1: history wala ek step

Predictions 1.0 aur phir 1.6, steps ki lambai 0.5 aur phir 1. Ratio r 0.5 hai, isliye 1 / (2r) = 1 aur D = 2 · 1.6 - 1.0 = 2.2. Line lambda ki har unit par 1.2 chadhti hai, aur naye step ka aadha 0.5 hai: 1.6 + 0.6 = 2.2.

**Kyun ye example?** Isse formula naye step ke beech tak kheenchi gayi line jaisa dikhta hai.

### Brute force

Har call mein points, groups aur numbers ke teen nested loops: lagbhag 40 million rounds, plain Python mein limit se kaafi upar.

### Optimal

Do times ke beech exact solution ghata hua point plus prediction ka lambda par integral hai. Constant prediction first-order rule deti hai, seedhi line second-order. Alpha aur lambda closed forms se lo, times ke liye quadratic ko 2q / (b0 + root) ki shakal mein solve karo, aur saare points ko ek matrix ki tarah chalao. Aakhri step mein purane point ka weight 0 aur prediction ka weight 1 hai.

## Code likho

Input padho, `sample` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B K d M) hai aur extra space O(B (K + d)) hai.

Aam galti: Ratio ko ulta kar dena. Barabar steps mein wo 1 hota hai aur kisi ko pata nahi chalta; uneven steps mein line galat jagah pahunchti hai.

**Steps aadhe karo to is rule ka error lagbhag chaar guna girta hai: code par bharosa karne se pehle ye check karo.**
