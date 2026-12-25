## Samasya

**Kaunsa template items ki kisi bhi list ko beech mein separator ke saath stream mein print karta hai?**

```text
Input              Output
3                  1:3 [agra - 12 - B
3 dash agra 12 B   ]
0 comma            2:0 [
2 bar 7 depot      ]
                   3:2 [7|depot
                   ]
```

Row 1 mein ek word, ek number aur ek letter hain, do dash se jude. Row 2 khaali hai. Row 3 ek number aur word ko bar se jodti hai.

## Samasya samjho

- Ek call ke items alag types ke hote hain, isliye har ek ko apna `<<` chahiye.
- Separators items se ek kam hote hain, aur kabhi negative nahi.
- Sab kuch `out` mein jaata hai, `cout` mein nahi.

> **Note:** newline tab bhi likhi jaati hai jab usse pehle kuch na ho.

## Hal tak pahuncho

### Example 1: teen items

Ise `"/"` aur items 4, `x`, 9 ke saath call karo. Pehle item par `first` true hai: 4 se pehle kuch nahi judta. Doosra `/x` likhta hai, teesra `/9`. Phir newline aati hai, aur function 3 lautata hai.

**Kyun ye example?** flag pehle item ke baad badal jaata hai, isliye separator sirf padosiyon ke beech dikhta hai.

### Brute force

Program jitni types ki lists use karta hai, har ek ke liye `printRow` likho. Yahan chhe lists hain, aur naye tarah ki row ko saatvi copy chahiye.

### Optimal

`const Ts&... items` lo. Ek chhota generic lambda banao jo pehle kuch aaya ho to separator likhe, phir item. Fold `(one(items), ...)` use har item ke liye left se right call karta hai, aur khaali pack par kuch nahi karta. `sizeof...(items)` ginti hai.

## Code likho

Input padho, `printRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: har item ke baad separator likhna, jisse har row ke ant mein ek faltu reh jaata hai.

**Separator items ke beech ka hai, isliye pehle ko chhod kar sabse pehle likho.**
