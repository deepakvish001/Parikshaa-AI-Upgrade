## Samasya

**Ek mark par bell curve ki oonchai aur do marks ke beech ka area do, chhah sahi digits ke saath, chahe area bahut chhota ho.**

```text
Input          Output
1              7.978845608e-01 1.079819330e-01
2 37.00 0.50   3.413447461e-01 9.544997361e-01
37.00 38.00
37.50 36.00
```

Marks 37 aur 37.5 matlab z = 0 aur z = 1, isliye chance erf(1/√2) = 0.682689 ka aadha, yaani 0.341345 hai. Mean par oonchai 0.398942 / 0.5 = 0.797885 hai.

## Samasya samjho

- Density oonchai hai, chance nahi; wo 1 se upar ja sakti hai.
- `sd` se divide karne par poora area 1 rehta hai.
- Marks ka kram area ko nahi badalta.

> **Note:** Model aise hi chhote chances ke log par train hota hai. 0 par round hua chance log mein minus infinity ban jaata hai.

## Hal tak pahuncho

### Example 1: 9 aur 10 sd door ke marks

z = 9 aur z = 10 ke left ka chance dono 1.0 print hote hain, isliye unka farq 0 aata hai. Right tails lagbhag 1.13e-19 aur 7.6e-24 hain. Unka farq 1.13e-19 hai, saare digits ke saath.

**Kyun ye example?** Kaagaz par dono tareeke ek hi formula hain; rounding ke baad sirf ek bachta hai.

### Brute force

Har jod ke liye hazaaron patli pattiyan jodo. 20,000 jodon par ye 40 million ya zyada steps hain.

### Optimal

Marks ko z values mein badlo aur har jod sort karo. Jod zyada baayein ho to use mirror karo: bell dono taraf ek jaisi hai. Ab dono marks mean ke daayein hon to `erfc` se mili do tails ghatao. Warna mean unke beech mein hai, aur `erf` dono taraf ke hisse jod deta hai.

## Code likho

Input padho, `between_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf right tail theek karna. Mean ke baayein `erfc` khud 2 ke paas hota hai, aur digits wahan kho jaate hain.

**Chhote numbers mein se chhote numbers ghatao, ek mein se ek kabhi nahi.**
