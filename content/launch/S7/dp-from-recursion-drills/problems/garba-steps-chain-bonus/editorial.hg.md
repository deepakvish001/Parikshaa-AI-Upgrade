## Samasya

**Do dancers ke matching step pairs chuno taaki flow bonus ke saath score sabse bada ho.**

```text
Input   Output
abxcd   8
acdab
5
```

Pairs ke letters dono routines me kram me hote hain, aur dono me side by side pairs ko k aur milta hai.

## Samasya samjho

- Pair ke liye letters barabar hone chahiye.
- Kram dono routines me bana rehta hai.
- Bonus ke liye dono strings me theek pichhli positions pichhla pair honi chahiye.

> **Note:** State: dono routines me kahan tak pahunche aur aakhri letters pair hain ya nahi. Transition: step chhodo ya pair lo. Base case: khaali routine ka score 0.

## Hal tak pahuncho

### Example 1: ek block aur bikhre letters

a = xyab aur b = abxy lo, k = 4. x aur y match karne par 1 + 1 + 4 = 6. a aur b se bhi 6. Dono blocks saath nahi le sakte, kyunki unka kram dono strings me alag hai. To jawab 6.

**Kyun ye example?** Isse dikhta hai ki kram maayne rakhta hai aur do achhe blocks me se ek hi bach sakta hai.

### Brute force

Dono positions par recursion karke chhodna ya pair lena try karo. Raaste exponential badhte hain.

### Optimal

Sirf best score wali table nahi jaanti ki pichhla pair pichhli positions par tha ya nahi, isliye doosri table rakho. end[i][j] wo best hai jab a[i] aur b[j] pair banate hain. Ye pehle wale prefixes ke best se ek zyada, ya end[i−1][j−1] se ek aur k zyada hai, agar wo pair hai. best[i][j] kisi taraf se letter chhodne aur end[i][j] me sabse bada hai. Dono ki ek ek row kaafi hai.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garba-steps-chain-bonus-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: pehle longest common subsequence nikaalna aur phir usme bonus jodna.

**Jab score pichhle choice par tikta ho, to us choice ko yaad rakho.**
