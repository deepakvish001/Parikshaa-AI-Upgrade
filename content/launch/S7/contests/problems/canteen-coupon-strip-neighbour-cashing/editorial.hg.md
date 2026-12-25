## Samasya

**Padosi pairs ko kisi bhi order me phaado aur jitna ho sake utna paisa jama karo.**

```text
Input   Output
abcd    15
3
bc 5
ad 10
cd 4
```

Strip abcd se pehle bc aur phir ad phaad kar 15 milta hai, jabki a aur d shuru me padosi nahi the.

## Samasya samjho

- Pair ka order hota hai: list me `ab` hone se `ba` ke baare me kuch pata nahi chalta.
- Phaadne ke baad dono taraf jud jaati hain, to door ke coupons padosi ban sakte hain.
- Coupons strip par chhode ja sakte hain.

> **Note:** Kaun se pairs phate, ye order se kahin zyada matter karta hai. Phate hue pairs kabhi ek doosre ko cross nahi karte.

## Hal tak pahuncho

### Example 1: do pairs ke gird ek pair

Strip `pqqrrs` lo jahan qq aur rr 1 dete hain aur ps 50. qq phaado, phir rr, aur ab p aur s mil jaate hain. Total 52 hai. ps ke andar do alag blocks bagal bagal hain.

**Kyun ye example?** Isse dikhta hai ki kisi pair ke andar kai phate blocks ho sakte hain, sirf ek nahi.

### Brute force

Abhi ki strip par har mumkin phaadna try karo aur bache hue ko solve karo. Alag strips ki ginti exponential badhti hai, 400 coupons ke liye bekaar.

### Optimal

Agar coupons i aur j saath phatte hain, to unke beech ka sab kuch pehle aapas me phat jaata hai. To poori tarah gayab hone wala hissa ya to apne dono siron ka pair hai jiske andar ka sab gayab hota hai, ya do gayab hone wale hisse bagal bagal. Ise even lengths ke liye chhote se bade nikaalo, aur namumkin hisson par nishan lagao. Phir strip par chalo. Pehle j coupons ka best paisa ya to coupon j ko chhodta hai, ya i se shuru ek gayab hisse par khatam hota hai aur pehle i ka best jodta hai.

## Code likho

Input padho, `mostRupees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-coupon-strip-neighbour-run]]

Time complexity O(n³) hai aur extra space O(n²) hai.

Aam galti: pair dikhte hi phaad dena, jisse wo letter kharch ho jaata hai jo mehnge pair ko chahiye tha.

**Jab hatane se gap band hota hai, to pehle tay karo ki ek poora hissa kya kar sakta hai, phir poori line dekho.**
