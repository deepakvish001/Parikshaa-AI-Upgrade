## Samasya

**x ko sorted ring me start ke baad pehle sahi gap me daalo, aur ring start se print karo.**

```text
Input       Output
5 2 4       7 9 1 3 4 5
3 7 1 9 5
5 4 1 3 2
```

Dancer 2 se padhne par 7, 9, 1, 3, 5 milta hai. Jodi 7 aur 9, 9 aur 1, aur 1 aur 3, 4 ko mana karti hain. Jodi 3 aur 5 use le leti hai.

## Samasya samjho

- `after[i]` clockwise padosi hai, to ring links follow karke padhi jaati hai.
- `start` kahin bhi ho sakta hai, zaroori nahi ki sabse chhote number par ho.
- Print ki gayi ring `start` ke number se shuru hoti hai, to `start` ke theek pehle daala number aakhri me aata hai.

> **Note:** Jab saare numbers barabar hon to aisi koi jagah nahi jahan numbers ghatte hon.

## Hal tak pahuncho

### Example 1: ek naya sabse bada number

Start se padhi ring 6, 8, 2, 4 lo, aur x ko 9. 6 aur 8 ke beech 9 fit nahi hota. 8 aur 2 ke beech numbers ghatte hain, aur 9 kam se kam 8 hai, to wahin fit hota hai. Nateeja 6, 8, 9, 2, 4.

**Kyun ye example?** Sahi gap sirf wahi hai jahan order tootta hai, aur sirf beech wala test use chhod deta hai.

### Brute force

Har gap try karo, poori nayi ring banao aur gino ki wo kitni jagah ghatti hai. Ye 50000 numbers ki 50000 rings hain.

### Optimal

Start se chalo aur har jodi a, b dekho. Agar a zyada se zyada x ho aur x zyada se zyada b ho to jodi lo. Agar a, b se bada ho aur x kam se kam a ya zyada se zyada b ho, tab bhi lo. Poore chakkar me kuch na mile to saare numbers barabar hain, to pehla gap lo. Interviewer phir aisi ring se delete karne ko pooch sakta hai.

## Code likho

Input padho, `joinRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-garba-ring-new-dancer-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse bade aur sabse chhote wali jodi bhool jaana, ya saare numbers barabar hone par hamesha ghoomte rehna.

**Ek normal gap test, ek girne wali jagah ka test, aur ek poore chakkar ke baad rukna.**
