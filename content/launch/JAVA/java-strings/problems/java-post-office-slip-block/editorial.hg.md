## Samasya

**Chaar values bhari hui kai lines wali slip theek theek kaise lautaayein?**

```text
Input             Output
1                 9
Ravi Pune 12000   151
                  "SPEED".POST
                  ..To:...Ravi......|
                  ..City:.Pune

                  ..Weight:.12000.g
                  ..Charge:.Rs.380.00
                  ..Sign:....
                  Keep.this.slip.safe.till.the.parcel.is.delivered.
                  ---
                  END
```

Ravi `10` jagah tak bhara jaata hai, weight `12000` mein pehle se paanch digit hain, aur `38000` paise `380.00` chhapte hain. Length har space aur newline ginti hai.

## Samasya samjho

- Statement mein jo indentation dikhti hai wo text ka hissa hai.
- `Sign:` ke baad ke chaar spaces aur aakhri newline bhi hissa hain.

> **Note:** length wali line wo pakadti hai jo aankh nahi dekhti.

## Hal tak pahuncho

### Example 1: halka parcel

`Om`, `Puri`, 40 grams lo. `Om` ke baad aath spaces aur bar aata hai. Weight `00040` dikhta hai. Charge `2000 + 120 = 2120` paise hai, yani `21.20`. Khaali line khaali rehti hai, aur text `---` aur ek newline par khatam hota hai.

**Kyun ye example?** chhote numbers par padding, zero filling aur do decimals saaf dikhte hain.

### Brute force

Nau string literals `+` aur `\n` se jodo. Chalta hai, par slip ki shakal dikhti nahi aur `SPEED` ke quotes ko backslash chahiye.

### Optimal

Text block `"""` aur nayi line se shuru hota hai. Java content lines aur closing quotes ki saanjhi indentation hata deta hai, isliye closing quotes ko content ke baayein kinare par alag line mein rakho. Andar ke quotes ko backslash nahi chahiye. `Sign:` wali line teen spaces ke baad `\s` par khatam karo. Line ke ant ka `\` use agli line se jodta hai, to lamba vaakya source mein baanta ja sakta hai. Phir chaar values format karo.

## Code likho

Input padho, `slip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * L) hai aur extra space O(L) hai.

Aam galti: line ke ant mein spaces type karke bharosa karna ki wo rahenge; compiler unhe hata deta hai.

**Text block mein kinaaron par jo dikhta hai wahi hamesha nahi milta.**
