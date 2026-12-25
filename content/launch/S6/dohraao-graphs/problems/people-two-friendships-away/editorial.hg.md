## Samasya

**Un students ko gino jinka s ke saath koi common friend hai par jo na s hain na s ke friend.**

```text
Input   Output
7 7 1   4
1 2
1 3
2 4
3 4
3 5
2 6
3 7
```

Student 1 ke friends 2 aur 3 hain. Unke raaste 4, 5, 6 aur 7 milte hain, to ginti 4 hai. Student 4 do baar milta hai par ek baar gina jata hai.

## Samasya samjho

- Har friendship do students ke beech ek two-way edge hai.
- Suggest hone wala student `s` se theek do edges door hota hai.
- Agar `s` ka koi friend nahi, to jawab `0` hai.

> **Note:** Jo student friend bhi hai aur friend ka friend bhi, use suggest nahi karte. Seedhi friendship jeet-ti hai.

## Hal tak pahuncho

### Example 1: ek triangle aur ek poonch

Friendships 1-2, 1-3, 2-3 aur 3-4 lo, `s = 1`. 1 ke friends 2 aur 3 hain. 2 se 1 aur 3 dikhte hain, dono pehle se mark hain. 3 se 1, 2 aur 4 dikhte hain. Sirf 4 naya hai, to jawab 1.

**Kyun ye example?** Triangle dikhata hai ki do steps chalne par aksar aise log milte hain jinhe ginna mana hai.

### Brute force

Har student ke liye `s` ke har friend ko friendship list se milao. 50000 students aur bahut friends hon to ye arbon checks ban jata hai.

### Optimal

Har student ki friends wali list rakho. Pehle `s` aur uske saare friends mark karo. Phir har friend ke friends par jao. Koi bina mark wala mile to use gino aur turant mark karo. Har friendship do se zyada baar nahi dekhi jati.

## Code likho

Input padho, `countSuggestions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:people-two-friendships-away-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har raaste ke liye ek jodna. Tab teen common friends wala student teen baar gina jata hai.

**Ginne se pehle mark karo, to har insaan ek hi baar gina jayega.**
