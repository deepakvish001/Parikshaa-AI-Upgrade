## Samasya

**Kam se kam flags rango taaki har di gayi length ki har window dono taraf se ek jaisi padhe.**

```text
Input   Output
5 1     3
abcab
3
```

Ek hi niyam length 3 ka hai, to har flag do jagah aage wale flag jaisa hona chahiye. Isse jagah ke hisaab se do groups bante hain, aur har ek ek rang rakhta hai.

## Samasya samjho

- Length `k` ka niyam saari `n - k + 1` windows par lagta hai.
- Ek hi length dobara aane se kuch nahi badalta.
- Sirf itna matter karta hai ki kaunse flags barabar hone chahiye.

> **Note:** Length `n` ki bas ek window hai, isliye wo alag tarah ka niyam hai.

## Hal tak pahuncho

### Example 1: 5 flags aur ek even niyam

5 flags aur `k = 4` lo. Pehli window kehti hai flag 1 = flag 4 aur flag 2 = flag 3. Doosri kehti hai flag 2 = flag 5 aur flag 3 = flag 4. Milake paanchon flags ek group hain.

**Kyun ye example?** Do windows wala even niyam hi sab kuch jod deta hai.

### Brute force

Har window ki mirror jagahon ko union-find me jodo. `k` jab `n / 2` ke paas ho to ye arbon joins hain.

### Optimal

Paas-paas ki do windows flag `i` ko flag `i + 2` se baandhti hain. 3 se `n - 1` tak ki odd `k` ke liye bas itna hi hai, to groups odd jagah aur even jagah hain. `n` se chhoti even `k` me mirror jode ki parity bhi alag hoti hai, to saare flags jud jaate hain. Length `n` flag `i` ko flag `n + 1 - i` se baandhti hai. Jab iske saath odd niyam ho aur `n` even ho, to mirror flags ki parity alag hoti hai, to dono groups jud jaate hain. Har group me sabse common rang rakho.

## Code likho

Input padho, `fewestRepaints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camp-flags-mirror-window-rules-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: length `n` ko chhoti lengths jaisa maanna, ya bhoolna ki wo dono parity groups jod sakti hai.

**Pehle dekho niyam kya barabar karwate hain, phir rang gino.**
