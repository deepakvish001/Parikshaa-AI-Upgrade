## Samasya

**Aas paas ke arrays badalte rahein, phir bhi tag hamesha waisa hi kaise rahe?**

```text
Input               Output
4                   1
make asha 3 4 5 6   2
fix 1 0 9           asha 4 5 6
show 1              asha 9 5 6
show 2
```

Tag `1` `4 5 6` ke saath banta hai. Correction `9 5 6` wala tag `2` banata hai. Dono dikhane se saabit hota hai ki purana tag chheda nahi gaya.

## Samasya samjho

- `make` aur `fix` ek ek naya tag jodte hain; koi command bane hue tag ko nahi badalti.
- Program pehle wale tag ko diye hue array mein naye numbers likh sakta hai.
- `show` sirf `size()` aur `code(i)` se padhta hai.

> **Note:** class mein tag badalne wala koi method nahi hai.

## Hal tak pahuncho

### Example 1: ek array, do tags

Program array mein `3 3` daal kar Tara ka tag banata hai. Phir usi array mein `8 1` likh kar Kabir ka tag banata hai. Agar Tara ke tag ne sirf reference rakha hota, to ab wo `8 1` padhta. Usne array clone kiya tha, isliye ab bhi `3 3` padhta hai.

**Kyun ye example?** isse array rakhne aur uski copy rakhne ka fark dikhta hai.

### Brute force

Loop se ek ek number naye array mein copy karo. Sahi hai, aur `clone()` yahi ek call mein karta hai.

### Optimal

Dono fields `final` banao, taaki constructor ke baad koi method unhe kahin aur point na kar sake. Array ke liye ye kaafi nahi: jiske paas array hai wo ab bhi `codes[0] = 9` likh sakta hai. Isliye constructor `codes.clone()` rakhta hai, aisi copy jo sirf is tag ko pata hai. `withCode` apne array mein kabhi nahi likhta. Wo use clone karta hai, clone badalta hai aur clone naye tag ko de deta hai.

## Code likho

Ek `LockerTag` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(q * k) hai.

Aam galti: ye maan lena ki array field par `final` uske numbers ko freeze kar deta hai. Wo sirf reference ko freeze karta hai.

**Final reference ko pakadta hai; copy contents ko bachati hai.**
