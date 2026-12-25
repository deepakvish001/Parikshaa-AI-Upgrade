## Samasya

**Batao ki list me kram se teen values hain ya nahi jo strictly badhti hain.**

```text
Input         Output
6             YES
9 6 2 5 8 1
```

Counts 2, 5 aur 8 isi kram me stops 3, 4 aur 5 par hain, isliye jawab YES hai.

## Samasya samjho

- Teeno stops time ka kram rakhte hain par unke beech doosre stops ho sakte hain.
- Har kadam sach me badhna chahiye; barabar counts madad nahi karte.
- Teen se kam stops wali list ka jawab hamesha NO hai.

> **Note:** Tumhe ye nahi batana ki kaunse teen stops hain. Bas ye pata karna hai ki wo hain, isliye lagbhag sab kuch bhula ja sakta hai.

## Hal tak pahuncho

### Example 1: beech me naya low

Counts 4, 6, 1, 7 lo. Pehle low 4 hai. Phir 6 low se bada hai, to mid 6. Phir 1 naya low banta hai, par mid 6 hi rehta hai, kyunki us 6 se pehle sach me ek 4 tha. Phir 7 mid se bada hai, to jawab haan: 4, 6, 7.

**Kyun ye example?** JoDa milne ke baad sabse chhoti value badal gayi. Kai galat programs yahin joDa bhool jaate hain.

### Brute force

Teen positions ke har chunaav ko aazmao. 100000 stops me karib 10 ki power 14 chunaav hote hain, bahut zyada.

### Optimal

Naya number triple tab poora karta hai jab pehle ka koi badhta joDa us number se neeche khatam hota ho. Sabse achha joDa wo hai jiska aakhri number sabse chhota hai, use `mid` rakho. Aage behtar joDe banane ke liye sabse chhota number `low` bhi rakho. Har number `x` ke liye: `x > mid` ho to haan; warna `x <= low` ho to `low = x`; warna `mid = x`. Interviewer aage sabse lambi badhti sequence pooch sakta hai, jisme har length ka aisa ek tail rakhte hain aur uski jagah binary search se dhoondhte hain.

## Code likho

Input padho, `risingTriple` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-three-rising-bus-stops-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: low update karte waqt `<=` ki jagah `<` likhna. Tab barabar number mid ban jaata hai aur badhne ka dikhawa karta hai.

**Har length ka sabse chhota aakhri number yaad rakho, poori sequence nahi.**
