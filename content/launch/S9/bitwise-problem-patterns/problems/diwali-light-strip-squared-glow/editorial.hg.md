## Samasya

**Saare blocks par `XOR × XOR` jodo, modulo 1000000007.**

```text
Input   Output
2       14
1 2
```

Sample 1 me teen blocks ka mix 1, 2 aur 3 hai, glow 1, 4 aur 9.

## Samasya samjho

- Block uske pehle aur aakhri bulb se tay hota hai.
- Uska mix do prefix XOR ka XOR hai.
- Codes `2^30` se chhote hain.

> **Note:** Har bit ko akela ginna kaafi nahi, kyunki square bits ko aapas me jodta hai.

## Hal tak pahuncho

### Example 1: square ko bits me kholna

`X = 5` me bits 0 aur 2 hain. Uska square `(1 + 4) × (1 + 4) = 1 + 4 + 4 + 16 = 25` hai. Terms pairs (0,0), (0,2), (2,0) aur (2,2) hain.

**Kyun ye example?** Har term ko `X` ke sirf do bits chahiye, to har pair alag gina ja sakta hai.

### Brute force

Har block ka XOR nikaal kar square karo. Karib 5 billion blocks hain.

### Optimal

Prefix XOR `P` ke saath block do prefixes ka pair hai aur mix `P_l ^ P_r` hai. Square un ordered bit pairs `(i, j)` par `2^(i+j)` ka jod hai jo mix me dono set hain. `i` aur `j` tay karo aur `n + 1` prefixes ko in do bits se 4 classes me daalo. Mix me dono bits tabhi set hain jab dono prefixes dono bits me alag hon, to ginti `n00·n11 + n01·n10` hai. `i = j` par ye zeros guna ones hai. `i ≤ j` wale 465 pairs hain; `i < j` walon ko do baar gino.

## Code likho

Input padho, `glowBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diwali-light-strip-squared-glo-run]]

Time complexity O(900·n) hai aur extra space O(n) hai.

Aam galti: har bit ko akele `4^b` weight se jodna. Cross terms gayab ho jaate hain.

**Square ko bits ke pairs chahiye, akele bits nahi.**
