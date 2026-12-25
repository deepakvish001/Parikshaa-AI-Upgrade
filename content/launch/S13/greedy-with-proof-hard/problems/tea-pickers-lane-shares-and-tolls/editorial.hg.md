## Samasya

**1 se `m` tak pickers ki har ginti ke liye best kul kamaai batao.**

```text
Input       Output
7 5         8 12 15 17 17
1 1 1 6
1 0 2 4 3
2 2 1 5
2 0 1 3
3 1 0
3 0 0
```

Gate par ek aur picker ke gains 8, 4, 3, 2 aur phir hamesha 0 hain. Unke chalte hue sums 8, 12, 15, 17, 17 hain.

## Samasya samjho

- Share ek hi baar milta hai, toll sab dete hain.
- Pickers ek hi raasta dobara le sakte hain.
- Theek `k` pickers chalte hain, chahe nuksaan ho.

> **Note:** Lane ke shares kabhi badhte nahi, aur poora solution isi par khada hai.

## Hal tak pahuncho

### Example 1: do dead ends ke upar ek lane

Ek jagah ke neeche bina share wali do lanes hain, toll 1 aur 4. Har picker sasti lane leta hai, to gains -1, -1, -1 aur aise hi hain. Upar wali lane ke shares 9 aur 6 hain aur toll 2. Gains 6, 3 aur phir hamesha -3 ban jaate hain. 1, 2 aur 3 pickers ke jawab 6, 9 aur 6 hain.

**Kyun ye example?** Yahan neeche heap me kuch nahi hai, phir bhi upar ke shares ko gains chahiye.

### Brute force

`k` pickers ko saare dead ends me har tareeke se baantna exponential hai. Har picker ke liye best raasta dobara dhoondhna `n * m` steps hai, 1.5 billion.

### Optimal

Gain wo hai jo ek aur picker kisi jagah ke neeche jodta hai. Dead end par ye 0 hai. Jin lanes ke gains kabhi badhte nahi, unme pickers baantna matlab sorted lists milana. Lane sabse bade gain ko `c_1` deti hai, agle ko `c_2`, aur sabse toll ghatati hai, to kram wahi rehta hai. Induction se ye gate tak sach hai. Saare gains ke liye ek shift wala heap lo, aur chhote heap ko bade me daalo. Ek alag number wo gain hai jo hamesha dohraata hai.

## Code likho

Input padho, `bestHarvest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-pickers-lane-shares-and-to-run]]

Time complexity O((n + T) log^2 (n + T) + m log T), T is the number of shares hai aur extra space O(n + T) hai.

Aam galti: Heap khaali hone par 0 lena. Agla picker neeche ke toll phir bhi deta hai.

**Jo gains kabhi badhte nahi, unhe milao, shift karo aur greedy se lo.**
