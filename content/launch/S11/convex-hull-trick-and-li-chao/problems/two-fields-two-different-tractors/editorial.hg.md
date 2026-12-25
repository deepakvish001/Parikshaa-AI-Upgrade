## Samasya

**`a` aur `b` ghanton ke kaam ke liye do alag tractor sabse kam total me lo.**

```text
Input    Output
3 2      160
100 10   850
0 40
500 2
1 2
5 100
```

Tractor 2 1 aur 2 ghante dono par jeetta hai. Runner-up 1 ghante par 110 aur 2 ghante par 120 ka hai, to 40 + 120 = 160, 80 + 110 = 190 se behtar.

## Samasya samjho

- Har tractor ghanton me ek line hai.
- Ek hi tractor dono khet nahi le sakta, par do barabar tractor alag hain.
- Har ghante par sirf do sabse saste tractor matter kar sakte hain.

> **Note:** Runner-up aisa tractor ho sakta hai jo kisi bhi ghante par sabse sasta nahi hota.

## Hal tak pahuncho

### Example 1: chhupa hua runner-up

`10h`, `20 + 4h`, `60` aur `1 + 10h` lo. 1 ghante par pehla 10 ka aur chautha 11 ka hai. Chautha kabhi sabse sasta nahi, phir bhi doosra hai.

**Kyun ye example?** Ek akela hull chauthi line phenk deta aur jawab kho jaata.

### Brute force

Har kisan ke liye tractors ke saare jode: `O(q n^2)`. Ek scan se do sabse saste rakhna `O(q n)` hai, phir bhi 4·10^8 steps.

### Optimal

Lines ko rate se sort karke lower hull banao. Jo lines bahar rahin unhe doosre group me daalo aur uska bhi hull banao. `h` par pehle hull me binary search se best line nikaalo. Hull par best se door jaate hue values sirf badhti hain, to doosra best uske do padosiyon me se ek hai ya doosre hull ka best. Ye `a` aur `b` dono ke liye karo. Winners alag hon to jodo. Ek hi tractor ho to use baari baari dono khet par try karo, doosre par runner-up.

## Code likho

Input padho, `twoFields` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-fields-two-different-tract-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: Winner ko kisi niyam se lambe ya chhote khet ko de dena. Badalne se kis khet ka zyada nuksaan hai, ye dono runner-ups par depend karta hai.

**Jab chunav dohraya na ja sake, to do best jawab rakho aur takraav do tries se suljhao.**
