## Samasya

**Gandi lines se naamon ki ek saaf line kaise banate hain?**

```text
Input           Output
3               Ravi Kumar | Meena
  Ravi Kumar

Meena
```

Pehli line `Ravi Kumar` ban jaati hai, doosri mein kuch nahi hai to wo chhoot jaati hai, aur separator ke baad `Meena` aata hai.

## Samasya samjho

- Line khaali ho sakti hai ya sirf spaces wali; dono se koi naam nahi banta.
- Separator sirf naamon ke beech aata hai, na shuru mein na ant mein.

> **Note:** `strip` naam ke beech ke spaces ko kabhi nahi chhuta.

## Hal tak pahuncho

### Example 1: teen kachchi lines

Lines `" Om"`, `"  "` aur `"Lila "` lo. Strip karne par `Om`, ek khaali String aur `Lila` milte hain. Khaali wali list mein nahi jaati. Do naamon ki list join karne par `Om | Lila` banta hai.

**Kyun ye example?** isse dikhta hai ki sirf spaces wali line apne separator ke saath gayab honi chahiye.

### Brute force

Har line ka pehla aur aakhri letter index loop se dhoondo, wo hissa copy karo aur pehle naam ko chhod kar har naam se pehle bar lagao. Time text ke barabar lagta hai, do hazaar lines ke liye theek hai, par haath ka kaam off by one galti bulata hai.

### Optimal

Java ke paas tools pehle se hain. `strip` dono siron ke spaces hata kar nayi String deta hai; purani String waisi hi rehti hai, isliye returned value rakhni padti hai. Har khaali na hone wale result ko `ArrayList` mein daalo. List khaali ho to `(nobody)` return karo, warna `String.join` do, jo separator sirf items ke beech rakhta hai.

## Code likho

Input padho, `noticeLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: akela `row.strip();` likh kar phir `row` use karna; saaf kiya hua text phenk diya jaata hai.

**String ka method nayi String deta hai, isliye jo return ho use hamesha rakho.**
