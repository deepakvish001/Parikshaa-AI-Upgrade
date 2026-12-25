## Samasya

**Alag lambai ki rows kaise rakhein jo badhti, hatti aur jagah badalti hain?**

```text
Input      Output
8          9
new        no shelf
new        rack 2
put 1 4    1 7
put 2 7    1 4
put 2 9
swap 1 2
take 1
show 3
```

Shelf 1 ko 4 milta hai aur shelf 2 ko 7 aur 9. Swap ke baad `take 1` 9 deta hai. Shelf 3 hai hi nahi, aur bache do shelves par ek ek book hai.

## Samasya samjho

- Har shelf ka apna block, apni length aur apni capacity hai.
- Rack khud un shelf structs ki badhti array hai.
- Shelf hatne par baad wale upar khisakte hain.

> **Note:** shelves khisakne par books copy karne ki zaroorat nahi padti.

## Hal tak pahuncho

### Example 1: poori row khiskana

Teen shelves lo jin par `2`, `6 6` aur `1` hain. Pehli hatane ke liye uska block free karo, phir doosra struct jagah 0 par aur teesra jagah 1 par copy karo. Har copy ek pointer aur do numbers le jaati hai, to `6 6` ab shelf 1 hai jabki koi book chhui nahi gayi. Ginti 2 ho jaati hai.

**Kyun ye example?** isse dikhta hai ki row apne pointer, length aur capacity ke saath chalti hai.

### Brute force

Har array ko bilkul uske size par rakho: har put ya new par nayi array banao aur sab copy karo. Sahi hai par bahut zyada copy karta hai.

### Optimal

Bhari array ko `realloc` se double karo, shelves ke liye bhi aur ek shelf ki books ke liye bhi; `realloc(NULL, ...)` `malloc` jaisa chalta hai, to khaali shelf ka alag case nahi. Book lene mein sirf `len` ghatta hai. Hatane mein books free karke structs khiskao. Swap ek temporary `Shelf` se hota hai. Rack free karne ke liye har shelf ki books free karo aur phir shelf array.

## Code likho

Input padho, `putBook` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: shelf jodte waqt purana `Shelf *` pakde rakhna: `realloc` array ko hata sakta hai aur purana pointer latak jaata hai.

**Jagged array mein har row apna block aur apni length khud jaanti hai.**
