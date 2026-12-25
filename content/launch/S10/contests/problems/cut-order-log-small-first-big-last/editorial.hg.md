## Samasya

**Log ke wo splits gino jahan har shift apne sabse chhote bill se shuru aur sabse bade par khatam ho.**

```text
Input     Output
4         5
1 3 2 4
```

`1 3 2 4` me shift `3 2` niyam todti hai, to lambi shifts sirf `1 3`, `2 4` aur poora log hain.

## Samasya samjho

- Dono niyam sirf ek shift ke hain, to splits ko shift dar shift gina ja sakta hai.
- Dono siron par barabar bills chalte hain.
- Jawab modulo `1000000007` liya jaata hai.

> **Note:** Akele orders hamesha clean shifts hote hain.

## Hal tak pahuncho

### Example 1: beech me ruki hui shift

`2 8 5 6` lo. Aakhri order 6 ke liye bill 8 bada hai, to aakhri shift uske baad shuru hogi: 5 se ya 6 se. Dono paas hain, kyunki 5, 6 se bada nahi. Pehle do orders `2 8` ke 2 tareeke hain, to shift `5 6` ke liye 2, aur akele `6` ke liye teen orders `2 8 5` ke 2 tareeke, yaani 2 aur: kul 4.

**Kyun ye example?** Isme dono niyam dikhte hain: 8 ki deewar aur uske baad ke starts.

### Brute force

Har end ke liye har start try karo. 100000 orders ke badhte log me ye karib `5·10^9` steps hai.

### Optimal

`ways[i]` pehle `i` orders ki ginti hai. `i` par khatam hone wali shift ka start `s` chahiye jiske baad koi chhota bill na ho, yaani `s` badhte minima ke stack par ho, aur `bill[i]` se bada koi bill na ho, yaani `s` aakhri bade bill ke baad ho. Dono stacks rakho. Pehle ke saath har start se pehle wale `ways` ke prefix sums rakho. Deewar ko binary search karo aur ghatao.

## Code likho

Input padho, `shiftSplits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cut-order-log-small-first-big-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar bills me galti: barabar bill wala start rehna chahiye, aur aakhri ke barabar pehle wala bill rokna nahi chahiye.

**Ek sire ki shart stack ho aur doosri deewar, to stack par prefix sums kaam poora kar dete hain.**
