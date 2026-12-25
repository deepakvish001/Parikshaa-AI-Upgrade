## Samasya

**Kitni readings kharab hain, kitni minus zero hain, aur display par value kitni baar badalti hai?**

```text
Input               Output
6                   2 2 3
5 NaN NaN 0 -0 -0
```

Pehle sample mein saath wale do NaN ek hi value hain, isliye unke beech change nahi ginte. Aakhri do readings dono -0 hain, to phir koi change nahi. Baaki teen kadam value badalte hain.

## Samasya samjho

- Words `NaN` aur `-0` program ke andar sach mein numbers `NaN` aur `-0` bante hain.
- Change sirf padosiyon ke beech dekhte hain, pehli reading se nahi.

> **Note:** `0` aur `-0` bahut jagah ek jaise print hote hain, isliye print karke farak nahi dikhega.

## Hal tak pahuncho

### Example 1: uchhalta hua scale

Readings -0, 0, NaN, NaN lo. Pehli minus zero hai. -0 se 0 change hai, kyunki sign alag hai. 0 se NaN change hai. NaN se NaN change nahi. To do NaN readings, ek -0 reading aur do changes.

**Kyun ye example?** isme dono special values saath hain, jahan aam comparison do baar galat jawab deta hai.

### Brute force

NaN ko `x !== x` se aur minus zero ko `x === 0 && 1 / x < 0` se pakdo, phir in dono se apna sameness test likho. Ek pass mein chalta hai, par koi case bhoolna aasaan hai.

### Optimal

`Number.isNaN(x)` kharab readings dhoondhta hai. `Object.is(x, -0)` sirf minus zero ke liye true hai. Change ke liye `!Object.is(current, previous)` poochho: ye do NaN ko ek value maanta hai aur dono zero ko alag. Teeno ginti ek hi pass mein ho jaati hain.

## Code likho

Input padho, `scaleReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `===` ya `!==` se compare karna, jo kehta hai NaN khud se alag hai aur -0, 0 ke barabar hai.

**Jab NaN ya zero ka sign matter kare, to Object.is use karo.**
