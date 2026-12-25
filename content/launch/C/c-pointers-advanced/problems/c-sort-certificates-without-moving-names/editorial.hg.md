## Samasya

**Naam ki table ko chhue bina uski rows ko alphabetical order mein kaise likhein?**

```text
Input   Output
3       2 3 1
ravi
anu
meena
```

Sabse chhota naam register number 2 mein hai, phir number 3, phir number 1. Sirf addresses ki list is order mein hai; register pehle jaisa hai.

## Samasya samjho

- `order[i]` ek row ka address hai, isliye register number address se nikalta hai.
- `reg` ki rows memory mein order se hain: baad wali row ka address bada hota hai.

> **Note:** `reg` ke andar naam copy ya sort karne se register badal jaata hai, aur print hone wale numbers galat aate hain.

## Hal tak pahuncho

### Example 1: do barabar naam

Rows `om`, `dev`, `om` lo. Pointers shuru mein rows 0, 1, 2 hain. `dev` sabse chhota hai, to row 1 pehle. Rows 0 aur 2 mein same text hai, to `strcmp` `0` deta hai aur addresses tay karte hain: row 2 nayi hai aur uska address bada hai, to wo agli. Jawab `2 3 1` hai.

**Kyun ye example?** isme dono rules dikhte hain, pehle naam aur phir tie.

### Brute force

`n` baar bacha hua sabse chhota naam chuno, ya padosiyon ko swap karte raho jab tak kuch na hile. Dono mein lagbhag `n * n / 2` comparisons hain, 40000 naamon par qareeb 800000000.

### Optimal

`order[i] = reg[i]` bharo aur `order` par `qsort` chalao, element size `sizeof order[0]` ke saath. Comparator ko `order` ke do elements ke `const void *` pointers milte hain, isliye har ek ko `const char *const *` ki tarah padho aur naam tak pahunchne ke liye ek baar follow karo. `strcmp` se compare karo; `0` aaye to bada address pehle. Kharcha `O(n log n)` hai.

## Code likho

Input padho, `make_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: comparator ke argument ko seedha `const char *` mein cast karke address ke bytes compare karna. Doosri galti ties ko `qsort` par chhod dena hai, jo barabar elements ka koi order pakka nahi karta.

**Data ko nahi, addresses ko sort karo, aur batao ki tie kaise tooti hai.**
