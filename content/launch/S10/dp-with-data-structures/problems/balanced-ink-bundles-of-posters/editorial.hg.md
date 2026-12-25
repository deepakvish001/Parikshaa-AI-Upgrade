## Samasya

**C aur B posters ki line ko aise bundles me kaatne ke tarike gino jinme dono ginti ka fark zyada se zyada D ho.**

```text
Input    Output
6 1      16
CCBCBB
```

CCBCBB ko kaatne ke 16 tarike hain jinme har fark zyada se zyada 1 hai.

## Samasya samjho

- Cut aakhri poster ko chhodkar kisi bhi poster ke baad ho sakta hai.
- Fark sirf ek bundle ke andar ki ginti se banta hai.
- Jawab 0 ho sakta hai, jaise D = 0 aur n odd ho.

> **Note:** C ko +1 aur B ko -1 do, to bundle ka fark uske do cuts ke beech running total ka badlav hai.

## Hal tak pahuncho

### Example 1: do barabar hisse

CBCB lo, D = 0. Running total shuru me, 2 ke baad aur 4 ke baad 0 hai. To cut sirf poster 2 ke baad ho sakta hai, 2 tarike: poori line, ya CB aur CB.

**Kyun ye example?** Isse dikhta hai ki sirf barabar total wali positions judti hain.

### Brute force

ways[i] un sab j ke ways[j] ka sum hai jinka bundle santulit ho. Har i se peeche chalna n = 2·10^5 par karib 20 billion steps hai.

### Optimal

ways[i] un ways[j] ko jodta hai jinka total i ke total se D ke andar ho. Har total ke liye ways ka bucket rakho. Total 1 sarakta hai, to window me ek bucket aata hai aur ek jaata hai, aur sum constant time me update hota hai.

## Code likho

Input padho, `countBundles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:balanced-ink-bundles-of-poster-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: naye ways ko bucket ke saath window me na jodna, ya subtract ke baad negative remainder chhod dena.

**Values par ek-ek sarakne wali window ko tree nahi chahiye.**
