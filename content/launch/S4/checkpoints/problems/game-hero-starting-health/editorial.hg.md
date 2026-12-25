## Samasya

**Sabse chhoti shuruaati health batao jisse hero zinda rahe aur end me `goal` ya usse zyada ho.**

```text
Input         Output
5 4           8
-3 2 -6 4 1
```

Kamron ke baad sum -3, -1, -7, -3 aur -2 hain. Zinda rehne ke liye sirf sabse bura, -7, maayne rakhta hai, to shuruaat kam se kam 8 ho.

## Samasya samjho

- Kamra `i` ke baad health shuruaat plus pehle `i` changes hai.
- Do maang hain: hamesha 1 ya zyada rehna, aur end me `goal` ya zyada hona.
- Jawab kabhi 1 se kam nahi hota.

> **Note:** Sum karib `8 · 10^13` tak ja sakta hai, isliye 64-bit type lo.

## Hal tak pahuncho

### Example 1: ek game jisme goal faisla karta hai

`goal` = 20 aur changes 4, -6, 9 lo. Running sum 4, -2, 7 hain. Zinda rehne ko 1 - (-2) = 3 chahiye. Goal tak pahunchne ko 20 - 7 = 13 chahiye. Jawab 13 hai.

**Kyun ye example?** Yahan dip chhota hai aur aakhri maang badi hai, isliye dono check karne padte hain.

### Brute force

Har shuruaati health 1, 2, 3, ... try karke poora game khelo. Jawab `10^14` ke paas ho sakta hai, to ye kabhi khatam nahi hoga.

### Optimal

Agar shuruaat `s` hai, to kamra `i` ke baad health `s` plus running sum hai. Har jagah 1 ya zyada tabhi rahegi jab `s ≥ 1 - lowest`, jahan lowest sabse chhota running sum hai, ya 0 agar koi sum negative nahi. End ke liye `s ≥ goal - total` chahiye. Dono sach hone chahiye, to bada wala lo. lowest 0 se shuru hota hai, isliye pehli maang pehle se kam se kam 1 hai.

## Code likho

Input padho, `startHealth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:game-hero-starting-health-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf total dekhna, ya sirf dip.

**Jo shart har step par sach ho, wo sirf sabse bure step par tiki hoti hai.**
