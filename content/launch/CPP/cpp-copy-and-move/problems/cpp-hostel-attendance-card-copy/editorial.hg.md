## Samasya

**Array ke maalik card ko kaise copy karein ki dono cards independent rahein?**

```text
Input     Output
3 3       9 13 1
2 1 3     2 6 0
1 2 1 9   6 13 6 6 6
3 2 1
3 1 1
```

Paanchon cards `2 1 3` se shuru hote hain. Sirf card `2` ke slot `1` mein `9` aata hai, to wo `9`, total `13`, ek edit dikhata hai; card `1` mein `2`, total `6`, koi edit nahi.

## Samasya samjho

- Pehle ke baad har naya card aapke copy constructor se banta hai.
- `edits` card ka hissa hai, to wo bhi copy hota hai.
- Destructor array free karta hai, isliye do cards ek hi array nahi rakh sakte.

> **Note:** shared array do tarah se galat hai: write dono cards par dikhta hai, aur memory do baar free hoti hai.

## Hal tak pahuncho

### Example 1: copy, phir source par write

Card `1` mein `4 4` hai. Use card `2` mein copy karo: naya array `4 4` banta hai. Ab card `1` ke slot `1` mein `0` likho. Card `1` `0 4` hai, card `2` abhi bhi `4 4`.

**Kyun ye example?** dono cards ke do array hain, to ek write sirf ek tak pahunchta hai.

### Brute force

Zeros wala card banao aur bahar se har value likho. Har copy wali jagah extra calls chahiye aur edit count imaandari se set nahi hota.

### Optimal

Copy constructor source ko `const` reference se leta hai. Apne `n` aur `edits` source se set karta hai, `new int[other.n]` leta hai aur values ek ek karke copy karta hai. Jahan bhi card se card banta hai compiler ise call karta hai, to kisi caller ko kuch yaad nahi rakhna padta. Phir destructor har array ek hi baar safely free karta hai. Ek copy mein `n` steps lagte hain.

## Code likho

Ek `MealCard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `slots(other.slots)` likhna, jo numbers nahi, address copy karta hai.

**Jo `new[]` wali memory ka maalik hai, use likhna padta hai ki wo memory copy kaise ho.**
