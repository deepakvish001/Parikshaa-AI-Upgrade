## Samasya

**Har shaam ke liye `l` se `r` tak `2^s` ke jumps me liye gaye stall numbers ka XOR batao.**

```text
Input    Output
4        3
3 11 1   4
4 4 3    0
0 14 2   29
5 21 3
```

Pehli shaam ke numbers 3, 5, 7, 9, 11 hain. Paanchon me sabse neeche ka bit 1 hai, to wo bachta hai. Upar wale hisse 1, 2, 3, 4, 5 ka XOR 1 hai, jo wapas shift karne par 2 banta hai, aur 2 me neeche ka bit jodo to 3.

## Samasya samjho

- Jump hamesha do ki power hota hai.
- `r` khud tabhi chuna jaata hai jab koi jump us par utre.
- Kam se kam ek stall, `l`, hamesha hota hai.

> **Note:** Limits `10^18` tak jaati hain, isliye jawab ke liye 64-bit integers chahiye.

## Hal tak pahuncho

### Example 1: 4 ke jumps

`l = 6`, `r = 15`, `s = 2` lo. Stalls 6, 10, 14 hain. Binary me har baar aakhri do bits `10` hain. Stalls 3 hain, to `10` bachta hai. Upar wale hisse 1, 2, 3 hain, jinka XOR 0 hai. Code 2 hai.

**Kyun ye example?** Isme dono hisse ek saath dikhte hain: common neeche ke bits aur lagataar upar wale hisse.

### Brute force

Har chune gaye stall par jaakar XOR karo. Jump 1 aur `r = 10^18` ho to ek hi shaam me 10^18 steps lagte hain.

### Optimal

Saare chune numbers me `l` ke neeche ke `s` bits same hain. Odd baar XOR karne par wo bachte hain, even baar par mit jaate hain. Unke upar values `h, h + 1, ...` hain, jahan `h = l >> s` aur `count = ((r - l) >> s) + 1`. `0..m` ka XOR `m` mod 4 ke 0, 1, 2, 3 hone par `m, 1, m+1, 0` hota hai. To upar wala hissa `h + count - 1` ke prefix aur `h - 1` ke prefix ka XOR hai.

## Code likho

Input padho, `luckyCode` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-stall-lucky-code-jumps-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: aakhri upar wale hisse ke liye `r >> s` lena. Jab `r` ke neeche ke bits `l` se chhote hon to wo ek zyada hota hai.

**Jab har term me kuch neeche ke bits common hon, to number ko wahin se do hisson me baanto.**
