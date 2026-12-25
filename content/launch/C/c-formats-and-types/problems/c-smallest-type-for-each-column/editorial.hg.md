## Samasya

**List ka pehla type kaunsa hai jisme column ka har number aa jaaye?**

```text
Input       Output
2           u8 3
3 1 200 7   i8 2
2 -1 100    5
```

Column 1, 200, 7 sab 0 aur 255 ke beech hain, to `u8` 3 bytes mein rakh leta hai. Column -1, 100 mein negative number hai, to `u8` bahar aur `i8` 2 bytes mein rakh leta hai. Kul 5 bytes.

## Samasya samjho

- Ek column ke saare numbers ka ek hi type hota hai.
- Same size wale do types mein list ka order faisla karta hai.
- Bytes matlab numbers ki ginti guna type ka size.

> **Note:** fixed-width types ka size aur limits har machine par same hote hain, jo simple `int` aur `long` promise nahi karte.

## Hal tak pahuncho

### Example 1: mila jula column

Column 40000, -2 lo. Sabse chhota -2 aur sabse bada 40000 hai. `u` wale types -2 nahi rakh sakte. `i8` 127 par rukta hai aur `i16` 32767 par. `i32` dono rakhta hai, to column ko 2 guna 4, yaani 8 bytes chahiye.

**Kyun ye example?** ek negative aur ek bada number saath mein kai types ko chhudwa dete hain.

### Brute force

Har type ke liye poora column ghoomo aur har number check karo. Saat tak chakkar lag sakte hain. Yahan yeh kaafi tez hai, par column ki wahi baatein baar baar nikalti hain.

### Optimal

Type column ko tabhi rakhta hai jab wo sabse chhota aur sabse bada number rakh le. Ek hi chakkar mein dono nikalo aur `int64_t` mein rakho. Phir table par chalo aur pehle type par ruko jahan `low <= small` aur `big <= high` ho. Table mein rows `sizeof types / sizeof types[0]` hain, aur aakhri row sab kuch rakh leti hai.

## Code likho

Input padho, `pick_type` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total k) hai aur extra space O(total k) hai.

Aam galti: sirf sabse bada number dekhna, limit par baithi value ke liye `<` lagana, ya extremes ko `int` mein rakhna, jo badi values kaat deta hai.

**Range ke sawaal ko bas dono sire chahiye; unhe input ke layak chaude type mein rakho.**
