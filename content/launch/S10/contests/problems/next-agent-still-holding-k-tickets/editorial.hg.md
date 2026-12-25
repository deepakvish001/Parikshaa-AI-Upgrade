## Samasya

**Range badlaav ke saath har seat ke open tickets rakho aur `p` se pehli seat batao jis par kam se kam `k` hon.**

```text
Input     Output
4 5       2
2 7 4 1   2
3 1 5     3
2 1 3 5
3 1 2
1 3 4 6
3 3 6
```

5 band karne se seats 1 aur 3 khali ho jaati hain par seat 2 par 2 tickets bachte hain, to baad ke sawal yahi dekhte hain.

## Samasya samjho

- Band karne wala event kisi seat ko `0` se neeche nahi le jaata.
- Isi clamp ki wajah se events ka order maayne rakhta hai.
- Sawal `p` par ya uske baad ki sabse left seat maangta hai.

> **Note:** Values `2^31` se aage jaati hain, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: band tickets band hi rehte hain

Seats 3 aur 8 lo. 5 band karo: 0 aur 3 bachte hain. 4 jodo: 4 aur 7. Badlaavon ka jod -1 lagate to 2 aur 7 aata, jo pehli seat ke liye galat hai.

**Kyun ye example?** Clamp ko ek akele jod se nahi badal sakte.

### Brute force

Range ki har seat badlo aur `p` se scan karo: sabse bade size par karib 600 million steps.

### Optimal

Har badlaav `x` ko `max(x + a, b)` banata hai: jodna `(v, 0)` aur band karna `(-v, 0)`. Lagataar do badlaav phir ek aisa hi map hain, `(a + c, max(b + c, d))`. Ye map values ka order nahi badalta, to block ka maximum bhi isi tarah badalta hai. Maxima ka segment tree rakho aur yahi pair lazy tag banao. Jawab ke liye wo blocks chhodo jo `p` se pehle khatam hote hain ya jinka maximum `k` se chhota hai, aur pehle left child dekho.

## Code likho

Input padho, `nextLoaded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:next-agent-still-holding-k-tic-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: do alag tags rakhna aur unhe tay order me lagana.

**Update agar ek function hai, to pata karo ki do functions kaise judte hain.**
