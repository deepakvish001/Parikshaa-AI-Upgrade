## Samasya

**Sirf achhi tiles se bana chaar barabar arms wala sabse bada plus aur uska centre batao.**

```text
Input   Output
5 5     9 3 3
##.##
#...#
.....
#...#
##.#.
```

Row 3, column 3 wale centre ke upar, neeche, left aur right do do achhi tiles hain. Koi aur tile chaaron taraf itni door nahi ja sakti, to jawab 9 3 3 hai.

## Samasya samjho

- Ek plus ke chaaron arms barabar hone chahiye; sabse chhoti direction tay karti hai.
- Akeli achhi tile bhi 1 tile ka plus hai.
- Tie me sabse chhoti row, phir sabse chhota column jeetta hai.

> **Note:** Sirf arms wali tiles achhi honi chahiye; plus ke bahar ki tiles, jaise centre ke paas ke corners, matter nahi karti.

## Hal tak pahuncho

### Example 1: ek chhote arm wala cross

Ek centre lo jiske left me 3, right me 3, upar 3 aur neeche sirf 1 achhi tile hai. Plus ke arms sirf 1 ke ho sakte hain, to 5 tiles, chahe teen sides aur aage ja sakti thi.

**Kyun ye example?** Isse dikhta hai ki chaaron ginti me sabse chhoti matter karti hai, sabse badi nahi.

### Brute force

Har achhi tile se shuru karke arms tab tak badhao jab tak chaaron achhe hon. Bina crack wali 600 by 600 deewar par ye dus crore se zyada steps hain, jo slow hai.

### Optimal

Har tile ke liye gino ki left se aate hue kitni achhi tiles us par khatam hoti hain, wo tile samet. Right, upar aur neeche se bhi aisa hi karo. Har ginti ek sweep me nikalti hai, kyunki wo pichhli ginti plus ek hai, ya crack par zero. Chaaron me sabse chhoti ginti sabse lambe arm se ek zyada hai, to wahan plus me 4 guna wo minus 3 tiles hain. Rows upar se dekho aur pehli strictly badi value rakho.

## Code likho

Input padho, `biggestPlus` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:school-wall-largest-plus-sign-run]]

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: sirf do directions check karna, ya chaaron me sabse badi lena.

**Chaar directions wale arms ka shape matlab chaar ek-direction ginti aur ek minimum.**
