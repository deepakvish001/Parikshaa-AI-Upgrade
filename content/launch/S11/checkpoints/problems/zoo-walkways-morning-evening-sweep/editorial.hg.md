## Samasya

**Har raaste ko shift do ki har busy enclosure ko dono milen, ya batao ki ho nahi sakta.**

```text
Input   Output
4 4     MEME
1 2
2 3
3 4
4 1
```

Chaar ki ring ek baar chali jaati hai aur M, E, M, E badalte hain, to har enclosure ko dono milte hain.

## Samasya samjho

- Busy enclosure wo hai jisme 2 ya zyada raaste hain.
- Raaste `i` ko answer ka letter `i` milta hai.
- Zoo ke alag hisse ek doosre se azaad hain.

> **Note:** Enclosure se guzarne wala chakkar wahan do raaste lagataar use karta hai.

## Hal tak pahuncho

### Example 1: ek triangle aur chaar ki ek ring jo ek enclosure share karte hain

Shared enclosure se shuru karo, pehle triangle aur phir chaar wali ring chalo. 7 letters M, E, M, E, M, E, M hain. Pehla aur aakhri dono M hain, par chakkar shared enclosure se letters 3 aur 4 ke beech dobara guzarta hai, jo M aur E hain. Baaki har enclosure ko do padosi letters milte hain. Kahin aur se shuru karte to us jagah ko do baar M milta.

**Kyun ye example?** Raaston ki ginti odd hai phir bhi jawab milta hai, aur dikhta hai ki shuruaat matter karti hai.

### Brute force

Shifts dene ke saare 2^m tareeke try karo aur har enclosure check karo. Ye sirf kuch raaston par chalta hai.

### Optimal

Agar saari ginti even hain to har hisse me har raasta ek baar use karne wala band chakkar hota hai. Us par M aur E badalte raho: enclosure se har pass ko do alag letters milte hain. Sirf shuruaat wala pass fail ho sakta hai jab length odd ho, isliye 4 ya zyada raaston wale enclosure se shuru karo, jahan se dobara guzarte hain. Kuch ginti odd hain to unhe ek extra point se jodo aur chakkar wahin se shuru karo. Jis even hisse me har ginti 2 hai wo ek ring hai, aur length even ho tabhi chalta hai. Iterative walk likho jo use ho chuke raaste list se hata de.

## Code likho

Input padho, `splitShifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zoo-walkways-morning-evening-s-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: Bina soche enclosure 1 se shuru karna, ya har odd raaston ki ginti par -1 dena.

**Band chakkar par alternate karna kai do-hisson wale sawaal hal karta hai; bas jahan chakkar band hota hai use check karo.**
