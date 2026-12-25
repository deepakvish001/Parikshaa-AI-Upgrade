## Samasya

**Sabse kam eentein batao jinse raaste ka har step safe ho jaye.**

```text
Input       Output
5 2 1       11
1 1 6 1 1
```

6 wali oonchi slab apne padosiyon ko upar dhakelti hai: uske baad wali slabs ek baar me sirf 1 cm utar sakti hain, aur usse pehle wali sirf 2 cm chadh sakti hain.

## Samasya samjho

- Tum ek hi disha me chalte ho, isliye `U` aur `D` alag niyam hain.
- Slabs sirf upar ja sakti hain, to har final height purani height se kam nahi.
- Ek slab ho to jawab 0 hai.

> **Note:** Ek oonchi slab dono taraf ki slabs ko utha sakti hai.

## Hal tak pahuncho

### Example 1: aakhir me ek oonchi slab

`U` = 1, `D` = 5 aur heights 0 0 4 lo. Left pass kuch nahi badalta. Right pass slab 2 ko 3 aur phir slab 1 ko 2 karta hai. Eentein 2 + 3 = 5.

**Kyun ye example?** Oonchi slab aakhir me hai, to sirf right se left wala pass use time par dekh pata hai.

### Brute force

Toote hue step dhoondte raho aur theek karo, jab tak koi na bache. 100000 slabs ke aakhir me oonchi slab ho to har sweep khabar ek hi slab aage badhata hai, to karib 10 billion checks lagte hain.

### Optimal

Final height purani height se kam nahi ho sakti, pichhli slab ki height minus `D` se kam nahi, aur agli slab ki height minus `U` se kam nahi. Left pass pehli limit lagata hai aur right pass doosri. Right pass left pass ka kaam nahi todta. Isliye har slab ko sabse neechi allowed height milti hai aur total sabse chhota hota hai.

## Code likho

Input padho, `minBricks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:footpath-slabs-uneven-step-lim-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf ek pass chalana, ya `U` aur `D` ko ulta lagana. Total 64-bit rakho.

**Jab limit dono taraf se aati hai, to dono taraf se ek-ek sweep karo aur badi value rakho.**
