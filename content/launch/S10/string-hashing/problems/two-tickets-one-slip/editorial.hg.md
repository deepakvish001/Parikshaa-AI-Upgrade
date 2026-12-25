## Samasya

**Entries ke wo pairs gino jinke codes ek position par ya ek padosi swap se alag hain.**

```text
Input   Output
4 3     4
abc
bac
abd
abc
```

List me `abc` do baar hai, saath me `bac` aur `abd`. Har `abc` `bac` aur `abd` se milta hai, jisse 4 pairs bante hain.

## Samasya samjho

- Saare codes ki length `m` ek hi hai.
- Entries gini jaati hain, to do baar likha code do baar ginta hai.
- Barabar codes pair nahi hain.

> **Note:** Dono rules ek saath kabhi sach nahi hote: asli swap do positions badalta hai, ek nahi.

## Hal tak pahuncho

### Example 1: ek swap aur ek badla hua letter

`ram`, `arm` aur `rat` lo. Teesra letter chhodne par `ram` aur `rat` dono `ra_` ban jaate hain: ek pair. `arm` ke pehle do letters swap karne se `ram` banta hai: ek pair. `arm` aur `rat` teen jagah alag hain. Total 2 hai.

**Kyun ye example?** Isme har rule ek baar lagta hai aur ek pair aisa hai jo kisi rule me nahi aata.

### Brute force

Har pair ko letter by letter milaao. 100000 tickets me ye lagbhag 5 billion pairs hain.

### Optimal

Har alag code ek baar rakho, uski copies `c` ke saath. Har position ke liye wo letter hash se hata do. Do alag codes ek hi key par tabhi milte hain jab wo theek wahin alag hon, aur wo apni gintiyon ka product jodte hain. `word[i] < word[i+1]` wale letters ke swap ke liye swapped code ka hash nikaalo aur dhoondo. Chhote letter wala niyam har swap pair ko ek baar ginta hai. 61 bit prime aur random base lo.

## Code likho

Input padho, `closePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-tickets-one-slip-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: entries ko ek ek karke dekhna, jisse ek hi code ki do copies ek hole me milti hain aur gin li jaati hain.

**Hash se word ko ek step me badla ja sakta hai, naya word banaye bina.**
