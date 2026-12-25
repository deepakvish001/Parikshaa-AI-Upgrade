## Samasya

**Har sawaal ke liye deewar ya taar se r ke andar wale drones gino.**

```text
Input         Output
4 4           2
1 2 2         1
0 0 0 0 0 1   4
1 1 1         1
3 4 0
0 0 5
-2 0 1
1 10 1
2 1
2 5
1 0 1
```

`1 10 1` ke liye `x+2y+2z` ki allowed values 7 se 13 hain, aur do drones ki values aisi hain. Baaki teen sawaal 1, 4 aur 1 dete hain.

## Samasya samjho

- Deewar `a*x+b*y+c*z = d` hai; deewaron me sirf `d` badalta hai.
- Taar ek endless line hai, tukda nahi.
- Border wala gina jaata hai.

> **Note:** Yahan har value 2^53 se chhoti hai, to 64-bit integers kaafi hain aur JavaScript numbers bhi exact rehte hain.

## Hal tak pahuncho

### Example 1: ek farsh aur ek khamba

Farsh `z = 0` aur z axis par khamba lo. Point (3, 4, 2) wala drone farsh se 2 aur khambe se 5 door hai. r = 4 par wo farsh ke liye gina jaata hai, khambe ke liye nahi.

**Kyun ye example?** Ek hi point ki do dooriyan alag numbers hain, aur alag tareeke se banti hain.

### Brute force

Har sawaal ke liye har drone jaancho. Sabse bade size par ye 400 million tests hain, bahut slow.

### Optimal

Deewar ke liye `v = a*x+b*y+c*z` sirf drone par depend karta hai, aur test `|v-d| <= r*|n|` hai, yaani `|v-d| <= isqrt(r^2 |n|^2)` kyunki left side poora number hai. Taar ke liye `w = drone - (px,py,pz)` lo. Cross product ki lambai `|w| |u| sin` hai, to `|u|` se bhaag dene par doori milti hai. `|w x u|^2` ko `r^2 |u|^2` se milao. Dono lists sort karo aur binary search karo.

## Code likho

Input padho, `countNear` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-drones-near-wall-and-wir-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: compare se pehle square root lena ya bhaag dena, jisse drones border ke paar chale jaate hain.

**Square karo aur cross multiply karo; phir doori ke sawaal integer ke sawaal ban jaate hain.**
