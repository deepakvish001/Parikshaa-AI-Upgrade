## Samasya

**Jin logon ki classes mein kuch common nahi, unke points kaise jodein?**

```text
Input          Output
4              2 80 om
bat anu 30
coach raj 99
bowl om 2
tally
```

Batter 30 deta hai aur bowler 50. Coach ka `points` number 99 hai, jise call nahi kar sakte, isliye wo chhoot jaata hai.

## Samasya samjho

- Koi saanjhi parent class nahi hai.
- `points` method ho sakta hai, object par rakha function, sirf number, ya ho hi nahi.
- Member ki nayi kind program chalte hue ban sakti hai.

> **Note:** zero aur negative points bhi asli points hain.

## Hal tak pahuncho

### Example 1: penalty wala din

Ek fan, -4 wala guest aur -2 wala naya member lo. Fan ke paas `points` nahi hai. Guest -4 ke saath ginta hai aur ab tak sabse aage hai. Naya member -2 ke saath ginta hai, jo bada hai, aur jagah le leta hai. Jawab 2, -6 aur naye member ka naam hai.

**Kyun ye example?** sabse bada bhi negative hai, isliye zero se shuru kiya hua best kisi ka naam nahi leta.

### Brute force

Har class ko `isinstance` mein likho aur alag sambhalo. Ye tab tak chalta hai jab tak nayi class na aaye, phir wo member chupchaap chhoot jaata hai.

### Optimal

Python ko common parent nahi chahiye. `getattr(person, "points", None)` lo, jo object par rakha function bhi dhoond leta hai. Agar `callable` na kahe to chhod do. Warna call karo, count aur sum badhao, aur naam tabhi badlo jab value ab tak ke best se sach mein badi ho; best ki shuruaat `None` se ho.

## Code likho

Input padho, `tally` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: sirf `hasattr` poochna; coach us test mein pass ho jaata hai aur number ko call karne par crash hota hai.

**Jo kaam chahiye wo kar sake to class matter nahi karti.**
