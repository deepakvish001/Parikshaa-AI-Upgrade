## Samasya

**Kya office ke rules se do nested records match karte hain?**

```text
Input            Output
3                SAME
A 2 n:NaN s:ab   SAME
A 2 n:NaN s:ab   DIFFERENT
n:5
b:5
n:0
n:-0
```

Pehle pair mein dono arrays mein do items hain, NaN, NaN se match hai aur strings barabar hain. Doosre pair mein number aur bigint dono ki value 5 hai. Teesre pair mein sirf zero ka sign alag hai.

## Samasya samjho

- Array mein items ka order matter karta hai.
- Alag types mein sirf number aur bigint match ho sakte hain.

> **Note:** `typeof []` `"object"` hai, isliye arrays ke liye `Array.isArray` use karo.

## Hal tak pahuncho

### Example 1: record ke andar record

Arrays [1, [NaN]] aur [1n, [NaN]] compare karo. Length barabar hai. Pehle items ek hi value ke number aur bigint hain. Doosre items length ek ke arrays hain, aur andar NaN, NaN se milta hai. To records match hain.

**Kyun ye example?** isme recursion, mixed rule aur NaN rule teeno saath lagte hain.

### Brute force

Har value ko uske type ke tag ke saath text mein likho, jaise numbers ka ek nishaan aur strings ka doosra, aur text compare karo. Chalta hai, par -0, badi values aur nesting ke tags mein dhyaan chahiye.

### Optimal

Pehle arrays: dono arrays hon aur length barabar, phir har position par recursion. Phir mixed pair: number `Number.isInteger` pass kare, `-0` na ho, aur `BigInt(number)` bigint ke barabar ho. Ye conversion exact hai, jabki bigint ko number banana round karta hai. Jo bacha wo bilkul `Object.is` ka kaam hai.

## Code likho

Input padho, `sameRecord` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size) hai aur extra space O(depth) hai.

Aam galti: mixed pair ko `==` se ya `Number` se compare karna, ya `JSON.stringify` lagana, jo bigint likh nahi sakta aur NaN ko null bana deta hai.

**Pehle har special case tay karo, phir aam cases ek built-in par chhodo.**
