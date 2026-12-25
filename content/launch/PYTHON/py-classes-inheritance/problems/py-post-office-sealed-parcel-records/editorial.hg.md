## Samasya

**Aisa record kaise banao jo sort ho, set mein rahe aur kabhi na badle?**

```text
Input                  Output
5                      new
ADD 3 200 kite glass   new
ADD 3 150 lamp books   lamp kite
ORDER                  more
CMP 1 2                locked 200
SET 1 50
```

Dono parcels ka day 3 hai, to weight faisla karta hai aur `lamp` pehle hai. Weight set karne ki koshish fail hoti hai.

## Samasya samjho

- List har aane wale ko rakhti hai; set barabar group mein se ek rakhta hai.
- `replace` se bani copy naya object hai; purana waisa hi rehta hai.

> **Note:** note saath chalta hai par kabhi compare nahi hota.

## Hal tak pahuncho

### Example 1: fields ka order

`(4, 90, tea)` aur `(4, 80, urn)` lo. Days barabar, to weights compare hote hain aur 80 jeetta hai, chahe alphabet mein `tea` `urn` se pehle ho. `(4, 80, urn)` doosre note ke saath phir jodo: teeno compare wale fields same hain, set bada nahi hota aur pehla note rehta hai.

**Kyun ye example?** fields declare karne ka order hi sorting ka niyam hai.

### Brute force

Tuples aur `(day, weight, code)` se pehle note ki dictionary rakho. Jawab sahi aate hain, par record ko badalne se koi nahi rokta, aur har user ko yaad rakhna padta hai ki kaunsi positions compare hoti hain.

### Optimal

`day`, `weight`, `code`, `note` isi order mein declare karo. `order=True` `<`, `<=`, `>` aur `>=` likhta hai jo inhe tuple ki tarah compare karte hain. `field(compare=False)` `note` ko comparison, equality aur hashing se bahar rakhta hai. `frozen=True` assignment par `FrozenInstanceError` deta hai, jo `AttributeError` ki ek kism hai, aur equality ke saath hash bhi likhta hai, to set chalta hai.

## Code likho

Ek `Parcel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n log n) hai aur extra space O(n) hai.

Aam galti: `note` ko ordinary field declare karna. Tab sirf note mein alag do records do baar store hote hain.

**Ordered data class mein field list hi comparison ka niyam hai.**
