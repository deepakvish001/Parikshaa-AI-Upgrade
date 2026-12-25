## Samasya

**Range ke wo minute gino jab theek `t` ghantiyaan bajti hain.**

```text
Input      Output
1          6
2 1 1 12
2 0
3 0
```

Ek ghanti wale groups 6 aur 4 minute dete hain, to `S_1 = 10`. Jodi minute 6 aur 12 deti hai, to `S_2 = 2`. `t = 1` par jawab `10 − 2·2 = 6` hai.

## Samasya samjho

- Ghanti `i` un minutes par bajti hai jinka `p_i` se remainder `r_i` hai.
- Range me `L` aur `R` dono shaamil hain.
- `t = 0` par khaamosh minute ginte hain.

> **Note:** Ghantiyon ka group ek hi remainder class me saath bajta hai, ya kabhi nahi.

## Hal tak pahuncho

### Example 1: teen ghantiyaan aur common factor

2, 3 aur 4 se remainder 0 wali ghantiyaan, minute 1 se 12, aur `t = 2` lo. Jodiyaan 2, 3 aur 1 minute deti hain, to `S_2 = 6`. Teeno minute 12 par bajti hain, to `S_3 = 1`. Jawab `6 − 3·1 = 3`: minute 4, 6 aur 8.

**Kyun ye example?** Factor 3 us teen wale minute ko hata deta hai jo teen jodiyon ke andar hai.

### Brute force

Har minute check karo. Range me 10^18 minute ho sakte hain.

### Optimal

Saare groups depth first chalo, ek baar me ek ghanti jodo, aur jis branch me `R` tak koi minute nahi use rok do. Jab period `R` se bada ho, to ek hi minute bachta hai, to agli ghantiyaan bas us par check karo. `c` bajne wali ghantiyon wala minute `S_j` me `C(c, j)` baar ginta hai, aur `C(j, t)` wala alternating sum sirf `c = t` wale minute chhodta hai. Sums 64 bit se bade ho sakte hain, to 128 bit me rakho.

## Code likho

Input padho, `exactMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:minutes-with-exactly-t-bells-run]]

Time complexity O(2^k · log) per case hai aur extra space O(k) hai.

Aam galti: group ka period periods ka product maan lena.

**Theek t ka matlab: group size se jodo, phir binomial weights se ghatao.**
