## Samasya

**Har din ka bill nikalo, aur ye bhi ki har machine ke ghante badalne par bill kitni tezi se badalta hai, kai dinon ke liye ek saath.**

```text
Input        Output
1            16.000000 11.000000 11.000000
2 2          12.000000 7.000000 11.000000
1.00 4.00
0.00 2.00
1.00 -1.00
1.00 2.00
3.00 0.00
```

Din 1 par machine 1 ka slope 11 hai: 2 apne square se, 8 machine 2 se milne par, aur 1 apne seedhe daam se.

## Samasya samjho

- `X` ki ek row ek din hai, isliye dono products `X` ke daayein se multiply hote hain.
- $A_{12}$ aur $A_{21}$ ghanton ke ek hi pair ke hain; bill ko sirf unke sum se matlab hai.
- Jo machine nahi chali uska slope bhi zero se alag ho sakta hai.

> **Note:** Agar ek pair ke dono daam cancel ho jaayein, jaise 6 aur -6, to wo pair bill mein kuch nahi jodta, isliye slope mein bhi kuch nahi jodta.

## Hal tak pahuncho

### Example 1: do machines, ek din

Pehli row mein daam 2, 5 lo aur doosri mein 1, 3, `b` nahi, aur din (1, 1). Bill 2 + 5 + 1 + 3 = 11 hai. Row wale products 7 aur 4 hain, column wale 3 aur 8. Slopes 10 aur 12 hain.

**Kyun ye example?** Row wale products ka do guna 14 aur 8 batata. (2, 1) par bill 23 hai aur (0, 1) par 3, isliye slope sach mein 20 / 2 = 10 hai.

### Brute force

Har bill ke liye saare pairs par loop chalao, aur har slope ke liye ek entry hila kar phir se. 280 din aur 200 machines par ye billions of steps hain.

### Optimal

Double sum ko $x_k$ se differentiate karo. $i = k$ wale terms `A` ki row $k$ times x dete hain, aur $j = k$ wale terms column $k$ times x. Dono milkar $(A + A^\top)x$ hain, aur `b` judta hai. Saare dinon ke liye `X` ko isi sum se multiply karo. Ek din ka bill hai `X` ki row times `A`, usi row se multiply karke joda hua.

## Code likho

Input padho, `bill_and_slope` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2) hai aur extra space O(n d) hai.

Aam galti: Yaad se 2Ax likh dena. Ye sirf symmetric table ke liye sahi hai. Doosri galti hai din-ke-saamne-din wali table ka diagonal lena, jise 20000 dinon ke liye 3.2 GB chahiye.

**Do x ke product mein differentiate karte waqt har x ko apni baari chahiye.**
