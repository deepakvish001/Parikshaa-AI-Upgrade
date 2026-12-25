## Samasya

**Do logon wali sabse kam naavon me sab ko le jao, jab har naav me ek chalane wala chahiye.**

```text
Input                 Output
10 10                 5
6 5 4 1 1 1 2 3 4 5
0 0 0 1 1 1 1 1 1 1
```

Wazan 6, 5 aur 4 wale chala nahi sakte aur 4, 5 aur 3 wale chalane walon ko lete hain, har jodi 10 ke andar. Chalane wale 1, 1, 1 aur 2 halke hain aur do naav baantte hain, to jawab 5 hai.

## Samasya samjho

- `rows[i]` batata hai ki kise chalani aati hai.
- Ek naav me ek ya do log, aur kam se kam ek chalane wala.
- Har naav ek baar chalti hai, to naav ki ginti n minus saajha naav hai.

> **Note:** Jise chalani nahi aati use saathi chahiye hi. Chunna sirf ye hai ki wo kaun se chalane wale lein, aur bache chalane wale kaise judein.

## Hal tak pahuncho

### Example 1: ek halka aur ek bhaari chalane wala

Limit 10 lo, na chalane wale 6 aur 2, aur chalane wale 3 aur 7. 6 wala sirf 3 wale ko le sakta hai. Phir 2 wala 7 wale ko leta hai. Do naav kaafi hain. Agar 2 wala pehle 3 wale ko le leta to 6 wala atak jaata.

**Kyun ye example?** Isse dikhta hai ki kis kram me seva ho ye maayne rakhta hai, aur halke chalane wale ko bhaari saathi ke liye bachana padta hai.

### Brute force

Naavon me baantne ka har tareeka aazmao aur har bache group ka best yaad rakho. Ye pakka sahi hai par 2 ki power n ki tarah badhta hai.

### Optimal

Chalane walon ko sort karo aur na chalane walon ko bhaari se halke ki taraf lo. Wo jitne halke hote hain utne zyada chalane wale fit hote hain, unhe stack par daalo aur har ek ko upar wala do, yaani sabse bhaari fit. Isse sabse halke chalane wale bache rehte hain. Phir unhe two pointers se jodo: sabse halka aur sabse bhaari fit hon to ek naav, warna bhaari akela.

## Code likho

Input padho, `fewestCoracles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:river-coracles-with-few-rowers-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sab par aam two pointer wala naav solution chalana, ya har na chalane wale ko sabse halka chalane wala dena.

**Kaam ka sabse bhaari saathi pehle kharch karo, taaki bache saathi aasani se judein.**
