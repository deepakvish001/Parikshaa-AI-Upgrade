## Samasya

**Lambe text par segments mein attention chalao, ek fixed memory ke saath jise likhne se pehle padha jaata hai.**

```text
Input       Output
1           2.00000000 0.00000000 8.00000000
1 3 1 1 1   4.00000000
0           1.00000000
0 0 2       2.00000000
1 0 2       3.00000000
0 1 5
```

Doosra token kuch naya nahi laata, isliye uske write ka size 0 hai. Teesri key ko jawab 1 milta hai, value 5 hai, aur feature 2 ke saath write ka size 8 hai.

## Samasya samjho

- Output ke liye queries padhti hain, write ke liye keys; dono segment se pehle wali memory lete hain.
- Gate har head ka ek number hai aur pehle segment mein bhi lagta hai.
- Aakhri vector z values par bilkul depend nahi karta.

> **Note:** Memory ko wahi baat do baar batane se uska jawab pakka nahi hota. Doosra write M mein kuch nahi jodta, par z phir bhi badhta hai, isliye jawab chhota hota hai: sample mein wo 2 se 1 par aata hai.

## Hal tak pahuncho

### Example 1: key aur value ka ek ek number, ek token ke segments

Keys 0 aur 0 hain, values 4 aur 6. Pehla write M mein 1 · 4 aur z mein 1 daalta hai. Doosri key ko 4 / 1 = 4 milta hai, isliye sirf 6 - 4 = 2 judta hai: M = 6 aur z = 2. Agli key 0 ko ab 3 milega.

**Kyun ye example?** Ye is niyam ki asli keemat dikhata hai. Norm poora ek kadam badhta hai jabki matrix ko sirf farq milta hai, isliye purana jawab neeche khinchta hai.

### Brute force

Memory ki purani aur nayi copy ke saath formulas ko ek ek token par chalao. Python mein dheema hai par saaf dikhata hai ki kaunsi copy kahan lagti hai.

### Optimal

Har segment ke liye tay kram mein chaar kaam karo. Queries se padho, masked softmax banakar mix karo, keys se padho, phir transpose kiye key features aur bachi hui values ka product jodo. Jab tak z poora 0 hai recall 0 deta hai, aur aisa sirf pehle write se pehle hota hai, kyunki features positive hain.

## Code likho

Input padho, `infini` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H · n · (L · d + d · m)) hai aur extra space O(H · d · m + L^2) hai.

Aam galti: Pehle likh dena. Tab query ko memory mein apna hi segment, aur apne baad wale tokens bhi, mil jaate hain.

**Padho, mix karo, tulna karo, likho: memory sirf aakhri kaam mein badalti hai.**
