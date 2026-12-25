## Samasya

**Theek `k` flags barabar doori par kaise lagaoge, jab door wale end par flag sirf seedhe raaste par ho?**

```text
Input       Output
2           0.0000 25.0000 50.0000 75.0000 100.0000
0 100 5 0   0.0000 20.0000 40.0000 60.0000 80.0000
0 100 5 1
```

`0` se `100` tak paanch flags mein seedhe raaste par chaar gaps hain, isliye flags `25` door hain. Ring par paanch gaps hain, isliye doori `20` hai aur aakhri flag `80` par hai.

## Samasya samjho

- Flags ki ginti di gayi hai; gap usse nikalta hai.
- Seedhe raaste mein `k - 1` gaps hain aur ring mein `k` gaps.

> **Note:** positions aksar fractions hoti hain, isliye dtype `float64` hai.

## Hal tak pahuncho

### Example 1: teen flags, dono tarah

`start` `2`, `end` `8` aur `k` `3` lo. Seedhe raaste par do gaps `3` ke hain: `2 5 8`. Ring par teen gaps `2` ke hain: `2 4 6`, aur mark `8` wahi jagah hai jo `2` hai, isliye wahan flag nahi.

**Kyun ye example?** same numbers do alag rows dete hain, aur badlaav sirf door wala end hai.

### Brute force

Gaps ki ginti nikaalo, phir har position `start` plus `i` guna length bata gaps se banao. Ye sahi hai, aur NumPy andar yahi karta hai.

### Optimal

`np.linspace` dono ends aur ginti leta hai, isliye array mein hamesha theek `k` values hoti hain. Uska argument `endpoint` batata hai ki `end` aakhri value hai ya nahi. `endpoint=False` se length `k - 1` ke bajaye `k` hisson mein bant-ti hai, jo ring se milta hai. Isliye `endpoint=not loop` ek line mein dono raaste sambhal leta hai.

## Code likho

Input padho, `flag_spots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) per case hai aur extra space O(k) hai.

Aam galti: fractional step ke saath `np.arange` lagana. Uski ginti round hui division se aati hai, isliye kuch inputs par ummeed se ek value zyada milti hai. Ring par `endpoint` bhoolna doosri aam galti hai.

**Step pata ho to `arange`, ginti pata ho to `linspace`.**
