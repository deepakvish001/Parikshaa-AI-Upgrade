## Samasya

**Parents ko wapas point karne wale objects ka JSON kaise likhein?**

```text
Input                   Output
2                       {"room":12,"floor":{"first":"[Circular]","lift":"[Missing]"}}
o 2 room n12 floor @1
o 2 first @0 lift u
```

Sample 1 mein root abhi likha ja raha hai aur floor use phir rakhta hai, isliye wahan `[Circular]` print hota hai; `lift` `[Missing]` print hota hai.

## Samasya samjho

- `JSON.stringify` cycle par `TypeError` throw karta hai.
- Object do baar dikhna theek hai agar dono jagah ek doosre ke andar nahi hain.
- `undefined` aam taur par objects se hata diya jaata hai aur arrays mein `null` likha jaata hai.

> **Note:** check ko current raasta chahiye, poori history nahi.

## Hal tak pahuncho

### Example 1: do students ek hi room wale

Root ke `a` aur `b` dono wahi room hain. `a` likhte waqt raasta root, room hai. `b` se pehle holder root hai, to room pop ho jaata hai. Phir `b` ko room raaste par nahi milta aur wo use dobara poora likhta hai.

**Kyun ye example?** isse dikhta hai ki sab dekhi cheezon ki list galat jawab kyun deti hai.

### Brute force

Parents ki list ke saath apni recursion likho aur string haath se banao. Sahi hai, par JSON ke saare quoting rules dobara likhne padte hain.

### Optimal

Replacer use karo aur `path` array rakho. Holder `this` sabse gehra khula object hai, to usse top par aane tak pop karo. Agar `value` `path` mein hai to `[Circular]` text do, warna push karo. `undefined` ke liye `[Missing]` do. `path` function ke andar banao taaki doosri call saaf shuru ho.

## Code likho

Input padho, `safeStringify` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size * depth) hai aur extra space O(depth) hai.

Aam galti: visited objects ka `WeakSet`, jo shared room ko circular keh deta hai.

**Cycle raaste ki baat hai, isliye raasta rakho aur kuch nahi.**
