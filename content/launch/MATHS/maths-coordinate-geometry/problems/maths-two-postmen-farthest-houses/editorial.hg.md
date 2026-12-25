## Samasya

**Alag postmen ke do gharon ke beech sabse badi Manhattan distance batao.**

```text
Input    Output
4        8
0 0 1
5 1 2
2 6 1
-1 2 2
```

Sirf postman 1 ke ghar aur postman 2 ke ghar wale pairs ginte hain. Un chaar pairs ki doori 6, 3, 8 aur 7 hai, to jawab 8 hai.

## Samasya samjho

- Manhattan distance east-west gap aur north-south gap ko jodti hai.
- Dono gharon ke `p` alag hone chahiye.
- Ek hi postman ho to jawab `-1` hai.

> **Note:** `x + y` aur `x − y` values, 45 degree ghumaya hua map hain.

## Hal tak pahuncho

### Example 1: chhote map par do ghar

(1,5) aur (4,2) ke liye `x + y` 6 aur 6 hain, gap 0. `x − y` −4 aur 2 hain, gap 6. Bada gap 6, 3 + 3 ke barabar hai.

**Kyun ye example?** Isse dikhta hai ki do ghume hue gaps me se ek hi doori deta hai, unka jod nahi.

### Brute force

Saare pairs try karo. 25000 gharon par ye karib 312 million pairs hain, bahut slow.

### Optimal

`|dx| + |dy|` chaar sign pairs par `s·dx + t·dy` me sabse badi value hai, kyunki har term apna sign le sakta hai. To jawab sign pairs par `(s·x_i + t·y_i) + (−s·x_j − t·y_j)` ki sabse badi value hai, jahan postmen alag hon. Ek direction ke liye best value aur uska postman, aur kisi doosre postman ki best value rakho. Agar direction ka best aur ulti direction ka best alag postmen ke hain, to jodo. Warna ek ka best doosri taraf ke second se jodo.

## Code likho

Input padho, `farthestHouses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-two-postmen-farthest-hou-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har direction me sirf ek best rakhna, jo tab fail hota hai jab dono sire ek hi postman ke hon.

**Jab dono sire alag group ke hone chahiye, to top do groups rakho.**
