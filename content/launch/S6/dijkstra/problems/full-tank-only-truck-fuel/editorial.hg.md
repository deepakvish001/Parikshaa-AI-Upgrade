## Samasya

**City 1 se city n tak sabse kam paise nikaalo jab pump sirf tank poora bharta hai.**

```text
Input   Output
3 2 5   23
4 1 9
1 2 3
2 3 4
```

City 1 me bharne ke 20 lagte hain. City 2 me 2 litre bache hain, to bharne ke 3 aur. Total 23.

## Samasya samjho

- Truck khali shuru hota hai, to pehla kaam bharna hai.
- Chalane ka paisa nahi, sirf fuel lagta hai.
- City n par bacha fuel bas bekaar jaata hai.

> **Note:** Full tank rule me sirf zarurat bhar nahi khareed sakte. Ek litre wala solution alag problem solve karta hai aur kam paise print karta hai.

## Hal tak pahuncho

### Example 1: saste pump par wapas jaana

Tank 4, city 1 ka price 10, city 2 ka 1, road 1-2 1 litre aur 1-3 4 litre. 1 par 40 me bhar kar seedha jao: total 40. Ya 2 jaakar 1 litre 1 me bharo, phir 3 litre ke saath lauto, jo kaafi nahi. To 40 hi hai.

**Kyun ye example?** Isse dikhta hai ki tank ka fuel tay karta hai kya mumkin hai, to sirf city state nahi hai.

### Brute force

Har (city, litre) pair ke paise rakho aur saare pumps aur roads se behtar karo jab tak kuch badle.

### Optimal

Har (city, litre) pair ko node banao. Bharna (city, cap) tak ek edge hai jiska kharcha price guna kam litre hai. w wali road (u, f) se (v, f - w) tak 0 kharche me jaati hai agar w, f tak ho. Koi kharcha negative nahi, to Dijkstra chalta hai. City n ka state pehli baar heap se nikle to ruk jao.

## Code likho

Input padho, `fullTankTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:full-tank-only-truck-fuel-run]]

Time complexity O((n + m) · cap · log(n · cap)) hai aur extra space O(n · cap) hai.

Aam galti: har city ka ek hi kharcha rakhna, ya truck ko kitne bhi litre khareedne dena.

**Jab koi resource moves ko rokta hai, to uski maatra node ka hissa banao.**
