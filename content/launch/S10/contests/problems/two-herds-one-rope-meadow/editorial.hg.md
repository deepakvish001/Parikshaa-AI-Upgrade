## Samasya

**Wo diagonals gino jinke dono taraf ke andar wale integer points ki ginti me farak `d` se zyada nahi.**

```text
Input   Output
4 2     1
0 0
4 0
4 4
0 2
```

(0,0) se (4,4) wala diagonal 3 aur 1 points deta hai, doosra diagonal 5 aur 1. d = 2 par sirf pehla fair hai.

## Samasya samjho

- Gucchha wo integer point hai jo kisi hisse ke strictly andar ho.
- Fence ya rassi par pade points nahi ginte.
- Har rassi do gair-padosi posts ka ek unordered pair hai.

> **Note:** Jawab zyada se zyada lagbhag 800 million hai, lekin areas ke liye 64-bit integers chahiye.

## Hal tak pahuncho

### Example 1: chhote meadow ki ek rassi

Corners (0,0), (6,0), (6,6), (0,6) wala square lo aur (0,0) se (6,6) ki rassi. Ek triangle ka doguna area 36 hai aur uski sides par 18 points hain, to andar (36 - 18 + 2) / 2 = 10 points hain. Doosre triangle me bhi 10 hain.

**Kyun ye example?** Isse dikhta hai ki kisi point par jaana nahi padta: area aur side ke points kaafi hain.

### Brute force

Har rassi aazmao aur har integer point test karo. Meadow me lagbhag 10^14 points ho sakte hain, to ye bekaar hai.

### Optimal

Integer corners wale polygon me andar ke points ka doguna, doguna area minus boundary points plus 2 ke barabar hai. Cross products ke prefix sums posts `i..j` ka area dete hain, aur side gcds ke prefix sums boundary points; rassi gcd(dx, dy) aur jodti hai. Doosre hisse me saare andar wale points minus pehla hissa minus rassi ke gcd(dx, dy) - 1 points hain. `j` aage badhne par pehla hissa sirf badhta hai, to difference kabhi ghatta nahi. Two pointers har `i` ke liye pehla aur aakhri fair `j` dete hain. Har rassi dono siron se milti hai, to sum aadha karo.

## Code likho

Input padho, `fairRopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-herds-one-rope-meadow-run]]

Time complexity O(n log V), V is the largest coordinate hai aur extra space O(n) hai.

Aam galti: bhool jaana ki rassi par pade points kisi taraf ke nahi hote.

**Lattice par area aur boundary points andar ki ginti khud de dete hain.**
