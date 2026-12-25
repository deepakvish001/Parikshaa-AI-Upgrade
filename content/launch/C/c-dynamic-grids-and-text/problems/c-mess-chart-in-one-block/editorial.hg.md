## Samasya

**Ek lambe block wale chart mein kisi din aur player ko kaise dhoondhein?**

```text
Input      Output
2 3 4      15
1 2 3      9
4 5 6      14
2 1        1 2 3 14 5 6
3 2
1 1 0 10
4 3
```

Block `1 2 3 4 5 6` hai. Din 1 jagah 3 se shuru hota hai, to wo `4 5 6` hai. Player 2 jagah 2 aur 5 par hai. Add jagah `1 * 3 + 0` par girta hai.

## Samasya samjho

- Block din ke baad din bhara jaata hai, to ek din ke players pados mein hote hain.
- `cell` address return karta hai, to program usse number badal sakta hai.

> **Note:** block ko rows ka kuch pata nahi; tumhara index formula hi use shape deta hai.

## Hal tak pahuncho

### Example 1: 3 din aur 2 players ka chart

`c = 2` ke saath block `4 1 7 2 9 3` lo. Din 2 do do numbers wale do dinon ke baad, jagah 4 se shuru hota hai, to usme `9 3` hai aur total 12. Player 1 jagah 1, 3 aur 5 par hai, wahan 1, 2 aur 3 hain, total 6. Player ke liye har kadam `c` jagah koodta hai.

**Kyun ye example?** din players se zyada hain, to rows aur columns ulte karne ki galti dikh jaati.

### Brute force

Har total ke liye saari `r * c` jagah chalo aur dekho kaunsi us din ya player ki hai. 40000 jagah aur 2000 queries matlab 80000000 tak checks.

### Optimal

`r * c` ka ek `calloc` zero wala block deta hai. Har pichhla din `c` jagah leta hai, to din `d` `d * c` se shuru hota hai aur player `p` usse `p` jagah aage. Din ka total `c` padosi padhta hai. Player ka total `p` se shuru hokar `r` baar `c` jagah badhta hai. Ek `free` sab chhod deta hai.

## Code likho

Input padho, `cell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * c + q * (r + c)) hai aur extra space O(r * c) hai.

Aam galti: columns ki jagah rows ki ginti se multiply kar dena.

**Ek block mein index hai row guna row ki lambai, plus column.**
