## Samasya

**Bina final-year student wale gift circles ki expected ginti nikalo.**

```text
Input     Output
4         499122178
2 0 0 4
0010
```

Student 4 pehle se saaf circle hai. Chain 1 → 2 aur student 3 random jodte hain, aur chain aadhi baar khud par band hoti hai. To jawab 1 + 1/2 hai.

## Samasya samjho

- Tay parchiyan kabhi nahi badalti.
- Khaali dene wale aur paane wale uniformly random jodte hain.
- Circle tabhi ginta hai jab usme koi final year wala nahi.

> **Note:** Tay chain ek student jaisi hai: ek khaali shuruaat aur ek khaali ant.

## Hal tak pahuncho

### Example 1: do saaf chains aur ek marked chain

r = 3 chains lo, g = 2 saaf. Jawab 1/2 + 1/3 = 5/6 hai. Check: har saaf chain akeli circle 1/3 chance se banti hai, kul 2/3, aur dono saaf chains ka circle 1/6 chance se.

**Kyun ye example?** Isse dikhta hai ki marked chain saaf chains ke chances bhi badalti hai.

### Brute force

Har matching try karo. Bahut saare khaali students me factorial tareeke hain.

### Optimal

Tay parchiyon ke band circles seedhe gino. Har khuli chain ek point ban jaati hai; phir lottery r points ka uniform permutation hai. Diye hue j points ka ek cycle banne ka chance (j-1)! (r-j)! / r! hai. Saaf points ke saare sets par jodne se 1/r + 1/(r-1) + ... + 1/(r-g+1) aata hai.

## Code likho

Input padho, `freeCircles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gift-lottery-circles-without-f-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 1 + 1/2 + ... + 1/g jodna, jaise saaf chains sirf aapas me milti hon.

**Pehle tay chains ko sikod do; phir ye bas random permutation ke cycles hain.**
