## Samasya

**Book numbers ko slant ke kram me likho, aur ek slant ke andar neeche wali shelf se upar.**

```text
Input     Output
3         1 4 2 6 5 3 7 8
3 1 2 3
2 4 5
3 6 7 8
```

Kitaab 4 (shelf 1, position 0) aur kitaab 2 (shelf 0, position 1) dono slant 1 par hain, aur 4 neeche hai to pehle aati hai. Baaki slants bhi isi niyam se chalte hain.

## Samasya samjho

- Kitaab ka slant uska shelf number plus position hai, dono 0 se.
- Shelves kisi bhi length ki ho sakti hain, to ek slant ke beech me khaali jagah ho sakti hai.
- Numbers dohra sakte hain aur unse kram par koi asar nahi padta.

> **Note:** Square table bas ek khaas case hai. Width kisi ek shelf se kabhi mat lo.

## Hal tak pahuncho

### Example 1: beech wali lambi shelf

1, 3 aur 1 kitabon wali shelves lo: 5, phir 6 7 8, phir 9. Neeche se: 9 slant 2 me jaata hai. Phir 6, 7, 8 slants 1, 2, 3 me. Phir 5 slant 0 me. Lists padhne par milta hai 5, 6, 9 7, 8.

**Kyun ye example?** Sabse lambi shelf na pehli hai na aakhri, isse slants ki ginti ke andaaze toot jaate hain.

### Brute force

Har slant ke liye har shelf dekho aur kitaab ho to le lo. 50000 shelves aur 50000 length wali ek shelf par arbon checks lagte hain. Kitabon ko slant se sort karna kaafi behtar hai, par usme ek extra log factor lagta hai.

### Optimal

Kitaabein dhoondho mat, har kitaab ko uski jagah bhejo. Har slant ki ek list rakho. Shelves neeche se upar dekho, to har list me neeche wali kitaab pehle judti hai. Aakhir me slant 0 se lists jod do. Har kitaab par ginti ke tay kaam hi hote hain.

## Code likho

Input padho, `diagonalOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-uneven-shelves-slant-r-run]]

Time complexity O(t), t is the number of books hai aur extra space O(t) hai.

Aam galti: ye maan lena ki pehli ya aakhri shelf se slants ki ginti pata chal jaati hai.

**Jab cheezon ko kisi chhote whole number se group karna ho, to har cheez ko uske bucket me daal do.**
