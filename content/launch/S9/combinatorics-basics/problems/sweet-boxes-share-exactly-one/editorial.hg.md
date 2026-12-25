## Samasya

**Dabbon ke wo jode gino jinme theek ek cheez common ho.**

```text
Input   Output
4       5
1 2 3
3 4 5
5 1 6
3 2 1
```

Kul 6 jode hain. Dabbe 1 aur 4 set ke roop me barabar hain, wo nahi gine jaate. Baaki 5 jodon me ek ek cheez common hai.

## Samasya samjho

- Dabba 3 numbers ka set hai; likhne ka kram kuch bhi ho.
- 0, 2 ya 3 common cheezon wale jode nahi gine jaate.
- Ek jaise dabbe phir bhi do alag dabbe hain.

> **Note:** Jawab `8·10^8` ke paas ja sakta hai, aur S1 usse bhi bada.

## Hal tak pahuncho

### Example 1: alag alag overlap wale teen dabbe

Dabbe {1,2,3}, {1,2,4}, {4,5,6}. S1: cheez 1, 2 aur 4 do do dabbon me hain, to 3. S2: jodi (1,2) do dabbon me hai, to 1. S3 = 0. Jawab 3 - 2 = 1, jo aakhri do dabbon ka joda hai.

**Kyun ye example?** Isme do common cheezon wala joda hai jise kat jaana chahiye.

### Brute force

Har do dabbon ko milao. 40000 dabbon me ye 800 million comparisons hain.

### Optimal

Ek cheez ke liye un dabbon ke jode ginna aasaan hai jinme wo ho. `t` common cheezon wala joda S1 me `t` baar, do cheezon wale S2 me `C(t,2)` baar aur teen wale S3 me `C(t,3)` baar ginta hai. Humein t = 1, 2, 3 par 1, 0, 0 chahiye. Weights 1, -2, 3 ye karte hain: t = 2 par 2 - 2, t = 3 par 3 - 6 + 3. Har dabba sort karo, phir uske 3 akele, 3 jodi aur 1 tikdi maps me gino aur har baar purani ginti jodo.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-boxes-share-exactly-one-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `+ - +` wale sign lagana, jo kam se kam ek common wale jode ginta hai.

**Shared subsets se gino, phir weights aise chuno ki sirf chaha hua overlap bache.**
