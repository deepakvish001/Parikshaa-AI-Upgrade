## Samasya

**Rows ke siron wale logon ko gino aur unke lucky numbers jodo.**

```text
Input              Output
8                  6 23
1 2 3 4 5 -1 6 7
```

Har row apne do sire deti hai. Row 4 5 6 se 4 aur 6. Ek insaan wali row se ek.

## Samasya samjho

- `-1` yaani us side bachcha nahi.
- Row matlab ek generation.
- Output me pehle ginti, phir jod.

> **Note:** Do alag logon ka lucky number same ho sakta hai, to "wahi insaan" position se tay karo, value se nahi.

## Hal tak pahuncho

### Example 1: ek aur do size wali rows

`5 1 2 9` lo. Row 0 me 5: ek tohfa. Row 1 me 1 2: dono sire, do tohfe. Row 2 me 9: ek tohfa. Yaani 4 log, jod 17.

**Kyun ye example?** Upar aur neeche akeli rows hain, jahan double tohfe wali galti dikhti hai.

### Brute force

Har row ko sort karke pehli aur aakhri position ek set me daalo, to akela insaan ek hi baar aata hai. Kaam karta hai par sorting ki zarurat nahi.

### Optimal

Abhi wali row ko list me rakh kar tree par row-dar-row chalo. Pehla item left sira hai. Row me kam se kam do hon to aakhri item doosra insaan hai. Unhe ginti aur jod me daalo, phir agli row banao. Har node ek baar sambhalta hai.

## Code likho

Input padho, `endGifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gifts-for-both-ends-of-rows-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: size dekhe bina har row ka pehla aur aakhri jodna. Tab akela insaan do baar gina jaata hai.

**Dono side ke view ek insaan par mil sakte hain, isliye row ka size dekho.**
