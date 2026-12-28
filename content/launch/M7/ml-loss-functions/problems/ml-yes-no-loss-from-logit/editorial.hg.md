## Samasya

**Raw scores aur 0 ya 1 labels se har pot ka loss aur mean nikaalo, jo 1000 size ke scores par bhi sahi ho.**

```text
Input            Output
1                2.079442 0.693147 0.000000 3000.000000
4 3              750.693147
0 0 1000 -1000
1 0 1 1
```

Do pots ka logit 0 hai, jahan dono jawabon ka chance 0.5 aur loss 0.693147 hai. Weight 3 crack hue pot ko 2.079442 bana deta hai. Aakhri pot crack hua jabki model ne pakka nahi kaha tha, aur wo 3000 deta hai.

## Samasya samjho

- Weight sirf label 1 wali rows ko chhoota hai.
- Mean `n` se divide hota hai.
- Pakke aur galat logit ki cost lagbhag uske apne size jitni hai, jo ek normal number hai.

> **Note:** Training inhi numbers par chalti hai. Batch mein ek `inf` mean ko, slopes ko aur phir model ke har weight ko `nan` bana deta hai.

## Hal tak pahuncho

### Example 1: ek pot, logit -3, crack hua

Chance 1 / (1 + 20.0855) = 0.047426 hai, aur uske log ka minus 3.048587 hai. Juda hua form bhi log(1 + 20.0855) = 3.048587 deta hai. Logit -1000 par pehla tarika 0 ka log leta hai, jabki doosra 1000 deta hai.

**Kyun ye example?** Shaant numbers par dono tarike same jawab dete hain, isliye galti tab tak chhupi rehti hai jab tak logit bada na ho.

### Brute force

60 digit ke decimal numbers lo aur formula ko waise hi chalao. Ye sahi hai, lekin har `exp` aur log hazaaron guna slow hai.

### Optimal

$p$ ko formula mein haath se daalo. Haan ke liye loss $\log(1 + \exp(-z))$ hai aur na ke liye $\log(1 + \exp(z))$. NumPy ka `logaddexp(0, a)` $\log(\exp(0) + \exp(a))$ ko dono mein se badi power se nikaalta hai, isliye kuch overflow nahi hota. Haan wali rows ko weight do, dono hisse jodo aur mean lo.

## Code likho

Input padho, `yes_no_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Chance ko `1e-12` par clip karna. `inf` chala jaata hai, lekin ab har bahut galat jawab ki cost 27.6 hai, logit chahe 30 ho ya 1000.

**Log aur exp ko computer tak pahunchne se pehle kaagaz par simplify karo.**
