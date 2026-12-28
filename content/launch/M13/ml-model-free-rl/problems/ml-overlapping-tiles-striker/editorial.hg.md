## Samasya

**Log se `K` khiske hue grids ke weights seekho, phir har poochi gayi jagah ki value aur uski seekhi hui tiles ki ginti do.**

```text
Input            Output
1                2.000000 2
100 60 20 30 2   1.000000 1
2 4              0.000000 0
0.5 0.5          1.000000 2
35 20 4 -1 -1
10 50 1 38 25
35 20
25 10
99 59
15 45
```

Jagah (25, 10) kabhi dekhi nahi gayi, phir bhi uski value 1 hai, kyunki wo grid 0 ki usi tile par hai jis par (35, 20) hai.

## Samasya samjho

- Ek step theek `K` weights badalta hai.
- Kinare ke bahar latakti tile apni alag tile hai.
- Agli jagah se sirf uski value poochi jaati hai.

> **Note:** Badi tiles se seekhna jaldi hota hai, zyada grids se baareek. Thodi door ki do jagahein zyada tar tiles baantti hain, bahut door ki koi nahi.

## Hal tak pahuncho

### Example 1: do grids wali ek line

Sirf $x$ lo, `w` = 10 aur grids 0 aur 5 se khiske hue. Jagah 7 ki tiles 0 aur 1 hain, jagah 3 ki 0 aur 0, jagah 12 ki 1 aur 1. Jagah 7 par surprise 4 aur $\alpha = 1$ ke baad uski har tile ko 2 milta hai. Values 7 par 4, 3 par 2 aur 12 par 2 hain, aur 25 par 0.

**Kyun ye example?** Dono padosi iska aadha seekhte hain, alag alag grids se.

### Brute force

(grid, column, row) key wali dictionary sahi aur aasan hai, par wo tiles ko plain Python mein baar baar nikaalti hai.

### Optimal

Har tile ko ek number do: grid, phir row, phir column. Sabse bada shift `w` se chhota hai, isliye bina khiske grid se ek column zyada ho sakta hai, aur rows mein bhi. Saari jagahon ke numbers ek saath nikaalo. Phir loop abhi wali aur agli jagah ke `K` weights jodta hai aur ek step daalta hai. Abhi wali tiles ko ek alag table mein mark karo.

## Code likho

Input padho, `board_values` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) K) hai aur extra space O((n + m) K) hai, plus weights ki table.

Aam galti: Bina khiske grid ke columns ki ginti lena. Tab latakti tile ko agli row ki pehli tile ka number milta hai, aur do door ki jagahein ek doosre se seekhne lagti hain.

**Thode khiske hue kai mote grids ek grid se zyada baareek dekhte hain.**
