## Samasya

**`s` ke end me sabse kam letters jodo taaki wo kisi block ko kam se kam do baar likhne jaisa ho jaye.**

```text
Input   Output
ababa   1
```

`ababa` me block `ab` fit hota hai. Teen copies 6 letters banati hain aur recording me 5 hain, to 1 letter baaki hai.

## Samasya samjho

- Recording pehli copy ke pehle letter se shuru hoti hai.
- Block pata nahi hai; recording par fit hone wala koi bhi block chun sakte ho.
- Kam se kam do copies chahiye, chahe recording ek saaf word ho.

> **Note:** Block tabhi fit hota hai jab `s` ka har letter ek block lambai pehle wale letter ke barabar ho. Aisi lambai `s` ka period hai.

## Hal tak pahuncho

### Example 1: lamba block pehle khatam hota hai

`abcabcaabcabcaa` lo, 15 letters. Block lambai 7 fit hoti hai, par 3 copies chahiye, 21 letters, to 6 baaki. Block lambai 10 bhi fit hoti hai, aur 2 copies 20 letters hain, to sirf 5 baaki.

**Kyun ye example?** Yahan sabse chhota block best nahi hai, aur yahi is problem ka jaal hai.

### Brute force

Jodne wale letters ki har ginti aur har block lambai try karo, har baar letters milao. `2·10^5` letters ke liye ye bahut slow hai.

### Optimal

Prefix function nikalo. Uski aakhri value sabse lamba border hai, aur `pi[border - 1]` follow karne se har border milta hai. Har border se period `p = n - border` milta hai. Us period ke liye banner ko `max(2, ceil(n / p))` copies chahiye. Saare periods me sabse kam baaki letters lo; poori lambai `n` bhi ek period hai.

## Code likho

Input padho, `lettersLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kitchen-banner-finish-whole-lo-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse chhote period par ruk jaana. Lamba period kam total lambai de sakta hai.

**Jab har possible block lambai matter karti ho, to borders ki poori chain par chalo.**
