## Samasya

**Branch ke chaar prices se kitaabon ki ginti ko zero par laane ka sabse sasta tareeka kya hai?**

```text
Input         Output
3             0
10 10 12 15   35
1 1 50 50     3
1 0
1 6
2 3
```

Chhe kitaabein ek ek karke dene par 60 lagte hain. Aadhi van aur phir teen kitaabein 12 plus 25. Badi van aur phir do kitaabein 15 plus 20, jo sabse kam hai, 35.

## Samasya samjho

- Van wale step ko poora multiple chahiye; `one` aur `add` ginti ko wahan tak le jaate hain.
- Dono branches ke same gintiyon ke liye alag prices hain.
- `n` `10^12` tak hai, isliye saari gintiyon ki table namumkin hai.

> **Note:** ek kitaab lena kitaabein dene se sasta ho sakta hai.

## Hal tak pahuncho

### Example 1: upar round karna

`one = 9`, `add = 2`, `half = 1`, `third = 50` aur `n = 3` lo. Ek ek karke dene par 27. Neeche round: ek do, aadha karo, aakhri do: 9 + 1 + 9 = 19. Upar round: ek lo, 4 ko aadha karke 2, phir 1, use do: 2 + 1 + 1 + 9 = 13.

**Kyun ye example?** sabse achha plan pehle ginti badhata hai.

### Brute force

Har ginti ko point aur har step ko price wali sadak maano aur zero tak Dijkstra chalao. Har price ke liye sahi hai, par `n = 10^6` par hi lakhon gintiyon ki memory chahiye.

### Optimal

Do van steps ke beech tum bas ek multiple tak chalte ho. Sabse paas wale se aage jaana bekaar hai, kyunki wahi badlav van ke baad kam kitaabon mein ho jaata hai. Isliye har van ke liye `n // d` aur `n // d + 1` try karo, ya sab de do. Milne wali gintiyan bas `n / (2^i 3^j)` ke aas paas hain, kuch hazaar, aur `lru_cache` har ek ko ek baar nikalta hai. Price tuple argument hai, isliye key ka hissa hai; `partial` use bind karta hai.

## Code likho

Input padho, `make_teller` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * log^2 n) hai aur extra space O(q * log^2 n) hai.

Aam galti: sirf ginti wali key ka ek dictionary, jo dono branches share karti hain.

**Answer jis bhi cheez par depend karta hai wo cache key mein honi chahiye.**
