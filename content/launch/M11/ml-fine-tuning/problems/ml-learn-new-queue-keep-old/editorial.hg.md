## Samasya

**Nayi queue seekho aur un weights ko pakde rakho jinhe purani queue ne sabse zyada use kiya, phir sabse halki pakad chuno jisse old loss limit mein rahe.**

```text
Input         Output
2             0.800000000 1.885813149
2 2 2 2 0.5   0.800000000 0.263840830
2.00 1.00     2 1.000000000 1.117647059
1 0 2         2.000000000
0 2 2         2.000000000
2 0 0         0 1.000000000
0 1 3
1.00 4.00
1 1 1 1 1.0
1.00
1 1
1 5
1.00
```

Yahan columns mix nahi hote, isliye har weight akela hai: pehla λ / (2 + 0.5λ) aur doosra (1.5 + 2λ) / (0.5 + 2λ). Strength 4 par 1 aur 1.1176 milte hain.

## Samasya samjho

- Limit purane weights ke apne loss se naapi jaati hai, jo 0 hona zaroori nahi.
- Pick di hui list mein jagah hai, 1 se ginkar.
- Strength ke saath new loss sirf badh sakta hai, isliye fit hone wali sabse chhoti strength ka new loss bhi un sab mein sabse kam hai.

> **Note:** Asli networks mein importance gradients ke squares se aati hai (Fisher information). Unit noise wale is linear model mein ye bas inputs ke squares ka mean hai.

## Hal tak pahuncho

### Example 1: ek weight 1 par pakda hua

Purana weight 1, importance 4. Naye ticket mein x = 2 aur y = 10. Equation hai (4 + 4λ) w = 20 + 4λ. λ = 1 par weight 24 / 8 = 3 hai; λ = 3 par 32 / 16 = 2.

**Kyun ye example?** Jawab nayi chaah 5 aur purane weight 1 ka weighted mean hai, jisse strength ka kaam saaf dikhta hai.

### Brute force

Har strength ke liye equations phir se banao aur loops se solve karo. 1000 strengths aur 30 weights par wahi sums hazaar baar dohraye jaate hain.

### Optimal

J ka slope XᵀX w/n − Xᵀy/n + λF(w − w0) hai. Ise zero rakho aur w ko left mein samet lo. Har F 0 se upar hai, isliye matrix positive definite hai aur kam naye tickets par bhi ek hi jawab hai. Naye data wale do hisse strength par depend nahi karte: unhe ek baar banao aur saare systems ek stack mein solve karo. Phir har old loss ko limit se compare karo aur fit hone walon mein sabse chhoti strength lo.

## Code likho

Input padho, `learn_and_keep` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n·d² + s·d³ + s·(m + n)·d) hai aur extra space O(s·d² + s·(m + n)) hai.

Aam galti: Strengths ko aadha aadha karke dhoondhna. Old loss girkar phir badh sakta hai, kyunki F weights ka aapsi asar nahi dekhta aur w0 purana optimum na bhi ho.

**Har weight ko utna pakdo jitna purane kaam ko chahiye, phir purane kaam ko khud check karo.**
