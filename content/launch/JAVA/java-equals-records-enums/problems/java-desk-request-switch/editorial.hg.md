## Samasya

**Har tarah ki `Request` se kitaabon ki nayi ginti aur charge kaise nikalein?**

```text
Input      Output
2 1 5      1 0
ISSUE 1    NO
ISSUE 1    1 5
RENEW 1    0 200
LOST 1     NO
RETURN 1   205
```

Pehla issue `1 0` deta hai. Doosra mana hai kyunki limit 1 hai. Renew ke 5 lagte hain, kitaab khone ke 200 lagte hain aur koi nahi bachti, isliye return mana hai. Total 205 hai.

## Samasya samjho

- `ISSUE` limit dekhta hai; baaki teen ko haath mein kitaab chahiye.
- Mana hui request `null` lautati hai aur kuch nahi badalti.

> **Note:** `LOST` kitaab hatata hai aur charge bhi leta hai, jabki `RENEW` charge leta hai aur kitaab rehne deta hai.

## Hal tak pahuncho

### Example 1: do ki limit wala member

0 kitaabon aur limit 2 se shuru karo. `ISSUE` `{1, 0}` deta hai, agla `ISSUE` `{2, 0}`, teesra `null` deta hai kyunki 2, 2 se kam nahi. `LOST` `{1, 200}` deta hai, phir `RENEW` `{1, 5}`.

**Kyun ye example?** isme limit ek baar paar hoti hai aur teen alag cases chalte hain.

### Brute force

`if (request == Request.ISSUE)` jaisi jaanch ek ke baad ek likho. Chalta hai, par conditions lambi ho jaati hain aur kisi ek branch mein check bhoolna aasaan hai.

### Optimal

`switch (request)` use karo. Enum ka case label enum ke naam ke bina likhte hain: `case ISSUE:`, na ki `case Request.ISSUE:`. Har case apni condition dekhta hai aur do numbers ka naya array ya `null` lautata hai. Har case return karta hai, isliye control agle case mein nahi gir sakta. `null` lautane wala `default` compiler ko santusht rakhta hai, kyunki method ko har raaste par return chahiye. Har request mein tay kaam hai, isliye das hazaar requests turant ho jaati hain.

## Code likho

Input padho, `apply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(m) hai.

Aam galti: `return` ya `break` bhoolna, jisse ek case agle mein chala jaata hai aur renew ko khoyi kitaab maan liya jaata hai.

**Ek constant, ek case, ek saaf nikaas.**
