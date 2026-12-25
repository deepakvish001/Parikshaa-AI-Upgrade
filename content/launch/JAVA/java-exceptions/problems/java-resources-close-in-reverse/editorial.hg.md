## Samasya

**Badalti ginti wali machines ko ulte order mein off kaise karein, kaam chahe kaise bhi khatam ho?**

```text
Input                 Output
2                     +bed +lamp work -lamp -bed
2 0 0 bed lamp        +pump +fan -fan -pump error broken scan
3 3 0 pump fan scan
```

Pehle ilaaj mein dono machines khulti aur band hoti hain. Doosre mein teesri machine kharab hai: wo kabhi on hui hi nahi, isliye sirf usse pehle ki do band hoti hain, nayi wali pehle.

## Samasya samjho

- Kharab machine log mein kuch nahi likhti, isliye uska `-name` bhi nahi aata.
- `error` entry saari closing ke baad aati hai.

> **Note:** ek naam wali do machines phir bhi do machines hain.

## Hal tak pahuncho

### Example 1: teesri machine kharab

`x`, `y`, `z` lo aur `z` kharab. Index 0 wali call `x` kholti hai, agli call `y`, teesri `z` banane ki koshish karti hai aur constructor throw karta hai. Index 1 wali call se nikalte waqt `y` band hota hai, index 0 se nikalte waqt `x`, aur phir exception program tak pahunchti hai. Log hai `+x +y -y -x error broken z`.

**Kyun ye example?** isse dikhta hai ki sirf poore bane objects close hote hain.

### Brute force

Khuli devices stack mein rakho aur `finally` block mein pop karo. Opening `try` ke andar ho to sahi hai, aur in do baaton mein se ek galat karna aasaan hai: list order mein close karna, ya `try` se pehle kholna.

### Optimal

`AutoCloseable` implement karne wali class `try` ke brackets mein khadi ho sakti hai. Block kisi bhi tarah khatam ho, Java `close()` call karta hai. Ek ke andar ek hon to andar wala pehle band hota hai. Machines ki ginti fixed nahi, isliye method ek machine kholta hai aur baaki ke liye `try` ke andar khud ko call karta hai. Naam khatam hone par kaam karta hai. Phir Java calls ko wapas kholta hai aur aakhri se pehli tak close karta hai.

## Code likho

Input padho, `operate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total machines) hai aur extra space O(k) hai.

Aam galti: `try` se pehle saari machines khol dena, jisse kharab machine par pehli wali on reh jaati hain.

**Jo aakhir mein khula wo pehle band hota hai, aur jo khula hi nahi wo band nahi hota.**
