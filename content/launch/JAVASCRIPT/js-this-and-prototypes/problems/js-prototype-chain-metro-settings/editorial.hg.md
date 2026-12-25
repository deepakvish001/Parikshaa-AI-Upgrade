## Samasya

**Kisi setting ka asli owner object kaise dhundhoge, aur use wahin badloge ya delete karoge?**

```text
Input           Output
6               30 2 1
set 1 fare 30   35
new 1           35 0 1
new 2
get 3 fare
add 3 fare 5
get 1 fare
```

Fare line mein hai, gate 3 se do link upar. 5 jodne se line ki value badalti hai, isliye neeche ke har object ko 35 dikhta hai.

## Samasya samjho

- Padhna chain mein upar jaata hai; `=` se likhna usi object par rehta hai.
- `delete` sirf object ki apni key hataata hai.

> **Note:** line ke upar bhi chain `Object.prototype` tak jaati hai.

## Hal tak pahuncho

### Example 1: chhupa hua fare

Line mein `fare` 20 hai. Station uska child hai aur `fare` 25 set karta hai. Station se ek gate banta hai. `find(gate, "fare")` gate (kuch nahi), station (1 step par hit) aur line (doosra hit) dekhta hai, to `[1, 2]` deta hai. `change(gate, "fare", 1)` station mein 26 likhta hai; line 20 hi rehti hai.

**Kyun ye example?** isme paas wala holder door wale ko chhupata dikhta hai.

### Brute force

Apne parent numbers aur dictionaries rakho. Ye chalta hai, par phir objects jude nahi hote, aur seedha `obj.fare` padhne par kuch nahi dikhta.

### Optimal

`Object.create(parent)` ek khaali object deta hai jo `parent` se juda hai. `Object.getPrototypeOf` se `Object.prototype` tak chalo, aur har level par `Object.hasOwn` se dekho, jo tab bhi chalta hai jab setting ka naam `hasOwnProperty` ho. Ek walk se dono numbers milte hain. Value badalne ke liye holder `o` mein likho, `obj` mein nahi. Hatane se pehle ownership dekho, kyunki `delete` missing key par bhi `true` deta hai.

## Code likho

Input padho, `find` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * depth) hai aur extra space O(objects + settings) hai.

Aam galti: `obj[key] += d` likhna, jo holder se padhta hai par `obj` par nayi copy likhta hai.

**Padhna chain chadhta hai, likhna wahin rehta hai jahan likha.**
