## Samasya

**Query ko us ek shakal mein likho jise service sign karti hai.**

```text
Input                                                Output
2                                                    "client=Jain%20%26%20Sons&page=10&page=2"
"client=Jain%20%26%20Sons&page=2&page=10&sig=9f3a"   "client=N%C4%81gpur&note=&to=2026-04-30"
"to=2026-04-30&client=N%c4%81gpur&note"
```

Case 1 mein client ka naam pehle se sahi likha hai. Dono page rehte hain, text ki tarah sort hokar, aur `sig` chala jaata hai. Case 2 mein fields apni jagah badalte hain.

## Samasya samjho

- Input kisi bhi sahi tareeke se likha ho sakta hai, kisi bhi library se.
- Output service wale se ek letter bhi alag hua, to link mana ho jaata hai.
- `sig` padhne ke baad milaya jaata hai, isliye `%73ig` bhi `sig` hai.

> **Note:** Zyadatar clients ke naam seedhe letters ke hain. Isi liye aisi galti teesre hafte mein milti hai, "Jain & Sons" par.

## Hal tak pahuncho

### Example 1: `tax-year=26&tax=a/b`

Pairs hain (`tax-year`, `26`) aur (`tax`, `a%2Fb`). Naam ke hisaab se `tax` `tax-year` se pehle aata hai. Result `tax=a%2Fb&tax-year=26` hai.

**Kyun ye example?** Bane hue text ki tarah `tax-year=26` pehle aata, kyunki `-` ka code `=` se chhota hai.

### Brute force

Allowed letters ki list ke saath bytes par haath se chalo, aur har field ko uski jagah par daalo. Har rule dikhta hai, par zyada fields par bahut comparisons lagte hain.

### Optimal

Library dono taraf use karo: `unquote_plus` se padho, `quote` aur khaali `safe` se likho. Pairs rakho, unhe sort karo, aakhir mein jodo.

## Code likho

Input padho, `canonical_query` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + f log f) per case hai aur extra space O(n) hai.

Aam galti: Is par bharosa karna ki library kya chhod deti hai. Python ka `quote` `/` ko rakhta hai, doosri `*` ko rakhti hain ya space ka `+` banati hain. Faisla manual ka hai, library ka nahi.

**Pehle padho, phir naya likho, phir sort karo, aur sabse aakhir mein jodo.**
