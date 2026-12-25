## Samasya

**Station 1 se station n tak ke wo routes gino jo kam se kam ek inspection station se guzarte hain.**

```text
Input      Output
8 9        4
01111000
1 2
1 3
2 4
3 4
4 5
4 6
5 8
6 8
1 7
```

1 se 4 tak 2 raste hain, 4 se 8 tak 2, to 4 routes. Sab station 4 se guzarte hain. Station 7 wali belt kahin nahi jaati.

## Samasya samjho

- Route belt ki disha me chalta hai.
- Station 1 aur n bhi inspection station ho sakte hain.
- Kai inspections wala route ek hi baar gina jaata hai.

> **Note:** Station ke number se kaam ka kram pata nahi chalta; belt station 3 se station 2 tak ja sakti hai.

## Hal tak pahuncho

### Example 1: do raste, ek par inspection

Belts 1-2, 2-4, 1-3, 3-4 hain aur sirf station 3 inspect karta hai. Station 2 par 1 raw route hai, station 3 par 1 safe. Station 4 ko 1 raw aur 1 safe milta hai, to jawab 1.

**Kyun ye example?** Isse dikhta hai ki dono tarah ke routes ko aakhir tak alag rakhna padta hai.

### Brute force

Har route par ek-ek karke chalo. Har kuch stations par fork ho to routes baar baar double hote hain.

### Optimal

Stations ko aise order karo ki har belt aage jaaye: baar baar wo station lo jiski koi incoming belt baaki nahi. `raw` rakho, yaani 1 se aaye routes jinka inspection nahi hua, aur `safe`, jinka ho chuka. `raw[1] = 1` se shuru karo. Station lete waqt agar wo inspect karta hai, to `raw` ko `safe` me jodo aur `raw` ko 0 karo. Phir dono ginti har agle station me jodo, modulo 1000000007. Jawab `safe[n]` hai.

## Code likho

Input padho, `inspectedRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:factory-belt-routes-through-in-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: inspection station par `raw` me purani ginti chhod dena, jisse routes do baar gine jaate hain.

**Jab path ko koi shart poori karni ho, to har state ki alag ginti rakho aur DAG ko topological order me chalo.**
