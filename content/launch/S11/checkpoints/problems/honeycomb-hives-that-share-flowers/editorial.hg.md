## Samasya

**Un hives ke pairs gino jinke ghoomne wale areas me ek common cell hai.**

```text
Input    Output
4        2
0 0 1
2 0 1
2 2 1
-1 3 0
```

Sirf pairs 1-2 aur 2-3 apni ranges ke jod ke andar hain, to jawab 2 hai.

## Samasya samjho

- Doori `max(|da|, |db|, |da + db|)` hai.
- To hive ka area `a`, `b` aur `a + b` me ek-ek interval hai, sabka half-width `r`.
- Jawab 32 bits se bada ho sakta hai.

> **Note:** Do areas tabhi alag hain jab teen me se kisi ek interval pair me doori ho.

## Hal tak pahuncho

### Example 1: do directions me door

Hives (0, 0) aur (5, -1) par, range 1. a me doori 5 hai, 2 se zyada. a + b me 4 hai, wo bhi zyada. b me 1 hai. Pair a ke liye ek baar, a + b ke liye ek baar gina jaata hai, aur a aur a + b ke padosi pair ke liye ek baar ghatta hai: theek ek.

**Kyun ye example?** Isse dikhta hai ki teen gintiyan seedhe jodne par kuch pairs do baar ginte hain.

### Brute force

Har pair ko doori formula se check karo. Ye quadratic hai.

### Optimal

Chhe directions a, a + b, b, -a, -(a + b), -b par gol ghoomo. Har value apne do padosiyon ka jod hai, to jin directions me pair door hai wo ek lagataar arc banti hain, zyada se zyada teen lambi. k directions wale arc me k - 1 padosi pairs hote hain, to directions minus padosi pairs har alag jode ke liye theek ek hai. Saamne wale aadhe ek doosre ke aaine hain, to teen single aur teen double gintiyan bachti hain: (a, a+b), (a+b, b), (b, -a). Single ginti sort aur binary search hai. Double ginti ek start par sweep aur doosre end par Fenwick tree hai.

## Code likho

Input padho, `sharingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honeycomb-hives-that-share-flo-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Teeno directions me ek saath paas wale pairs ginne ki koshish, jise teen-dimension wala structure chahiye.

**Jab pair ke bure events circle par hamesha lagataar hon, to events minus padosi events gino.**
