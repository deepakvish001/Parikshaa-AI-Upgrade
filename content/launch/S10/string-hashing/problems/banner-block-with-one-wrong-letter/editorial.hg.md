## Samasya

**Strip ke har hisse ke liye wo sabse chhoti block length batao jo zyada se zyada ek letter badal kar hissa bana de.**

```text
Input      Output
8 2        3
abcabdab   8
1 6
1 8
```

`abcabd` me block length 3 ko ek badlav chahiye. Poori strip me 8 ka koi chhota divisor ek badlav me kaam nahi karta.

## Samasya samjho

- `d` se hisse ki length poori bhaag honi chahiye.
- Poore hisse me sirf ek letter badal sakta hai, har block me ek nahi.
- `d` length ke barabar ho to hamesha chalta hai.

> **Note:** Orders alag alag hain; ek order ka badlav agle me nahi rehta.

## Hal tak pahuncho

### Example 1: pehle block me typo

`xbabab` aur `d = 2` lo. `xbab` ko uske shift `abab` se milao. Sirf pehli jagah alag hai. To typo jagah 0 ya jagah 2 par hai. Jagah 0 ka ek hi padosi hai, do jagah aage `a`. `x` ko `a` banane se `ababab` milta hai.

**Kyun ye example?** Pehla block hi galat hai, to use model nahi maan sakte.

### Brute force

Har divisor ke liye blocks ke har column ko check karo. Ye poora hissa padhta hai, kuch lengths ke liye karib 160 baar, aur 2000 orders ke liye.

### Optimal

Hisse ka period `d` tab hota hai jab aakhri `d` letters hata kar bacha `t`, pehle `d` letters hata kar bache `t` ke barabar ho. Jagah `p` ka ek typo is comparison ki sirf jagah `p - d` aur `p` bigaad sakta hai. Prefix hash aur binary search se pehla mismatch `i` nikaalo. Tab `p` ya to `i` hai ya `i + d`. Har choice me `p - d` aur `p` ke aas paas ke teen tukde hash se match hone chahiye. `p - d` aur `p + d` wale letters, jab dono hon, barabar hone chahiye, taaki ek naya letter dono me fit ho. Divisors chhote se bade try karo.

## Code likho

Input padho, `smallestBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:banner-block-with-one-wrong-le-run]]

Time complexity O(q · divisors · log n) hai aur extra space O(n) hai.

Aam galti: shifted comparison ke mismatches ginkar koi bhi 2 maan lena. Wo theek wahi jodi honi chahiye jo ek letter samjha sake.

**Ek typo shifted comparison me bahut chhota nishaan chhodta hai; uski jagah andaza lagao, phir verify karo.**
