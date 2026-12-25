## Samasya

**Gaon ka aisa order chuno ki sabse busy section sabse halka ho.**

```text
Input   Output
3 3     6
110 4
011 3
101 2
```

Gaon 2 beech me ho to dono sections par 6 aur 5 log hain. Koi aur beech wala gaon ek section par 7 log deta hai.

## Samasya samjho

- Group sirf apne sabse baayen aur sabse daayen gaon ke beech chadhta hai.
- Ek gaon wala group koi section use nahi karta.
- Teen gaon wala group bhi ek section par ek hi baar ginta hai.

> **Note:** Groups 30000 tak hain, par gaon ke alag sets sirf `2^18`.

## Hal tak pahuncho

### Example 1: ek bada group

Gaon 1, 2, 3 ka 5 logon ka ek group lo. Kisi bhi order me dono sections par 5 log hain. 10 nahi, chahe beech wale gaon 2 ke do saathi hon.

**Kyun ye example?** Group pairs ka set nahi hai. Wo jis section ko paar karta hai, us par ek hi baar chadhta hai.

### Brute force

Har order try karo aur saare sections ke load jodo. 18 gaon par 6 · 10^15 orders hain.

### Optimal

Pehle kuch gaon ke baad wala section lo. Unke set ko `mask` kaho. Group section use karta hai, jab tak uski list poori `mask` ke andar ya poori bahar na ho. To load `all - inside[mask] - inside[rest]` hai. `inside[S]` un groups ka jod hai jinki list `S` ka subset hai: har group ko uske mask par rakho, phir har bit ke liye bina us bit wali value jodo. Ab line banao. `low` set ke sabhi `v` par sabse chhota `best[mask - v]` hai. Phir `best[mask] = max(load(mask), low)`. Jawab poore set ka `best` hai.

## Code likho

Input padho, `thinnestCable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ropeway-station-order-thinnest-run]]

Time complexity O(m · n + n · 2^n) hai aur extra space O(2^n) hai.

Aam galti: group ko gaon ke pairs me todna, ya sabse halka agla section chunkar greedy line banana.

**Jab gap ka cost sirf uske baayen wale hisse par tika ho, to line sets se ban sakti hai.**
