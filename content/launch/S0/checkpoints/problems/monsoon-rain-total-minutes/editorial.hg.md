## Samasya

**Baarish ka time minutes me print karo.**

```text
Input   Output
2 15    Rain: 135 minutes
```

2 ghante 2 * 60 = 120 minute hain. 15 minute jodo to 135.

## Samasya samjho

- `h` poore ghante ginta hai.
- `m` poore ghanton ke baad ke minute ginta hai.
- Ek ghanta hamesha 60 minute ka hota hai.

> **Note:** Sirf ghante multiply hote hain. Minutes pehle se usi unit me hain jo chahiye.

## Hal tak pahuncho

### Example 1: thodi lambi baarish

3 ghante aur 5 minute lo. Teen ghante 60, 60 aur 60, yaani 180 dete hain. 5 extra minute milakar 185, to line `Rain: 185 minutes` hai.

**Kyun ye example?** Minutes chhote hain aur zero nahi, to bhoola hua jod turant dikh jaata hai.

### Brute force

Har ghante ke liye 60 ek baar jodkar phir minutes jod sakte ho. Chalta hai, par multiplication ek step me kar deta hai.

### Optimal

Jodne se pehle dono hisse minutes me hone chahiye. To `h * 60 + m` nikaalo, `total` me rakho aur `Rain: ` aur ` minutes` ke beech print karo. Multiply jodne se pehle hota hai, to brackets ki zarurat nahi.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:monsoon-rain-total-minutes-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: ghante ko 100 minute maanna, ya `h` aur `m` ko bina badle jod dena.

**Sab kuch ek unit me badlo, phir jodo.**
