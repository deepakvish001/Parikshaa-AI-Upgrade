## Samasya

**Dono order rakhne wali sabse chhoti mala ki length aur aisi alag malaon ki ginti batao.**

```text
Input   Output
abcd    5 4
ae
```

Order abcd aur ae hain. Pehla phool a dono ke kaam aata hai. Phir e ko bcd ke beech 4 jagah rakha ja sakta hai. Har jagah 5 phoolon ki alag mala deti hai.

## Samasya samjho

- Mala ek string hai, to ek hi string do tareekon se banne par ek baar gini jaati hai.
- Sirf sabse chhoti malayein gino.
- Ginti modulo 1000000007 hai, length nahi.

> **Note:** Table ke raaste ginne se zyada ginti aati hai. Humein strings ginni hain.

## Hal tak pahuncho

### Example 1: ek string, do raaste

Order `gm` aur `mg` lo. Sabse chhoti mala 3 phoolon ki hai. `gmg` me dono ka m ek baar lagta hai. `mgm` me g ek baar lagta hai. To ginti 2 hai. Dhyan do, jab dono order alag letters par khatam hon, to ek letter par khatam mala doosre par khatam mala ke barabar kabhi nahi ho sakti.

**Kyun ye example?** Isse dikhta hai ki do ginti kahan bina darr ke jodi ja sakti hain.

### Brute force

Har sabse chhoti mala string ki tarah banao aur set me daalo. Set exponential badhta hai.

### Optimal

`size[i][j]` pehle `i` aur `j` letters ki sabse chhoti length hai. Aakhri letters barabar hon to har sabse chhoti mala usi par khatam hoti hai, to diagonal ki ginti copy karo. Alag hon to mala dono me se ek letter par khatam hoti hai. Chhoti length lo. Barabari par dono ginti jodo, kyunki alag aakhri letter wali strings alag hain. Khaali order ke saath theek 1 mala hoti hai.

## Code likho

Input padho, `countGarlands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:festival-garland-count-shortes-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: letters match hone par bhi barabar length wale saare raaston ki ginti jodna.

**Ginti tabhi jodo jab branches pakka alag strings dein.**
