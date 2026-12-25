## Samasya

**Patti ko `k` sections me aise kaato ki har ek ko running maximum tak uthane me sabse kam mitti lage.**

```text
Input         Output
6 2           4
5 2 4 9 1 3
```

Plot 4 ke baad kaatne par neeche wala plot 5 apne section ke shuru me aa jaata hai. Sirf plot 2 aur 3 ko mitti chahiye, 3 aur 1 unit.

## Samasya samjho

- Running maximum har section me naye sire se shuru hota hai.
- Plot par mitti uski uthi height minus purani height hai.
- Theek `k` sections chahiye.

> **Note:** Heights kisi kram me hon, ye zaroori nahi.

## Hal tak pahuncho

### Example 1: beech me ek ooncha plot

Heights 2, 6, 3, 4 ko ek section lo. Uthi heights 2, 6, 6, 6, to mitti 3 plus 2, yaani 5. Plot 2 ke baad kaato to 2, 6 aur 3, 4, jinhe mitti nahi chahiye.

**Kyun ye example?** Ek ooncha plot apne section ke har baad wale plot se kharcha karwata hai.

### Brute force

Har layer aur start se running maximum ke saath right chalo. Sabse bade size par ye karib 160 million steps hain.

### Optimal

Section ke left me plot jodne se aage ke maxima sirf badh sakte hain. To right ke extra plots lambe section ko chhote section se kam mehenge nahi padte, aur best aakhri cut peeche nahi jaata. Isliye har layer par divide and conquer chalta hai. Cost ke liye start plot se agle utne hi ya usse oonche plot par kood kar jao, aur aage bhi. Har jump running maximum ka ek flat hissa hai. Har start ke liye poori chain ka jod rakho. Section ka sabse ooncha plot is chain par hota hai. To us plot se aage ki chain ghatao, uski height guna bachi lambai jodo, aur asli zameen ghatao.

## Code likho

Input padho, `leastSoil` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:paddy-strip-terraces-fill-down-run]]

Time complexity O(k · n log n) hai aur extra space O(n log n) hai.

Aam galti: Running maximum ko cut ke paar le jaana, ya height aur lambai ko 32 bits me guna karna.

**Running maxima next-higher positions ki chain hain, to unke jod pehle se taiyaar ho sakte hain.**
