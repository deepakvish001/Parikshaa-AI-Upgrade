## Samasya

**Ek number, ek ganda naam aur ek ginti se saaf token line kaise banayein?**

```text
Input         Output
2             #0007 Ravi ooo
7 3 Ravi      #0042 Asha -
42 0   Asha
```

`7` ban jaata hai `0007`, naam `Ravi` pehle se saaf hai, aur teen rotis `ooo` hain.

## Samasya samjho

- Token ek number hai, isliye padding se pehle use string banana padta hai.
- Naam ke sirf bahar wale spaces hatte hain.

> **Note:** chaar sabse chhoti width hai, sabse badi nahi.

## Hal tak pahuncho

### Example 1: late order

Token `305` lo, naam `Neha` jiske pehle do spaces hain, aur `2` rotis. `String(305)` hai `305`, aur `padStart(4, "0")` ek zero jodta hai: `0305`. `trim()` deta hai `Neha`. `"o".repeat(2)` deta hai `oo`. Line hai `#0305 Neha oo`.

**Kyun ye example?** isme teeno methods ek ek baar lagte hain aur har ek nayi string deta hai.

### Brute force

Loops likho: jab tak text chaar se chhota hai zero jodo, do pointers ko spaces ke paar andar lao, aur har roti ke liye ek `o` jodo. Sahi hai par kai lines lagti hain, aur har loop ek se chook sakta hai.

### Optimal

Har kaam ka ek bana banaya method hai. `padStart(4, "0")` aage se chaar width tak bharta hai aur lambi string ko chhod deta hai. `trim()` dono sire ke spaces hatata hai. `repeat(rotis)` letter ko utni baar likhta hai. Template literal tukde jodta hai. Sirf ek khaas case hai, `0` rotis, jahan `repeat` khaali string deta hai.

## Code likho

Input padho, `tokenLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * length) hai aur extra space O(n * length) hai.

Aam galti: width `("0000" + token).slice(-4)` se banana, jo `12345` ka pehla digit phenk deta hai.

**`padStart` sirf jodta hai, kaatta kabhi nahi.**
