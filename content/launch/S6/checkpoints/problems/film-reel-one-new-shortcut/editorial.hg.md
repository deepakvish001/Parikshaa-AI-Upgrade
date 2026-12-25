## Samasya

**Zyada se zyada ek nayi sadak chuno taaki film reel cinema n tak sabse jaldi pahunche.**

```text
Input   Output
4 3 4   9 2
1 2 5
2 3 5
3 4 5
1 3 8
4 2 4
1 4 9
2 4 4
```

Purani sadkein 15 minute leti hain. Offer 2, 4 aur 2 ko jodta hai: 1 se 2 tak 5, phir 4 aur cinema 4 tak, yaani 9.

## Samasya samjho

- Sadkein aur offers dono disha me chalte hain.
- Zyada se zyada ek offer banta hai.
- Offer 0 ka matlab kuch nahi banta.

> **Note:** Shortest route ko nayi sadak do baar kabhi nahi chahiye, to wo ek baar, do me se kisi ek disha me use hoti hai.

## Hal tak pahuncho

### Example 1: lambi sadak ko skip karne wala offer

Cinema 1-2 me 4 aur 2-3 me 10 minute lagte hain. Ek offer 1 aur 3 ko 9 me jodta hai. Purana samay 14 hai aur offer 9 deta hai, to offer 1 banao.

**Kyun ye example?** Isse kuch na banane ke saath tulna dikhti hai.

### Brute force

Har offer baari-baari jodo aur poora map phir search karo. 20000 offers ka matlab 20000 searches.

### Optimal

Nayi sadak wala route 1 se uske ek sire tak jaata hai, use paar karta hai, aur doosre sire se n tak jaata hai. Bahar ke dono hisse sirf purani sadkein use karte hain. To Dijkstra ek baar 1 se aur ek baar n se chalao. Offer `(a, b, w)` ke liye sabse achha samay `start[a] + w + stop[b]` aur `start[b] + w + stop[a]` me se chhota hai. Best ko tabhi badlo jab naya strictly chhota ho. Na pahunchne wale samay ko bahut bada number rakho.

## Code likho

Input padho, `bestShortcut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:film-reel-one-new-shortcut-run]]

Time complexity O((n + m) log n + k) hai aur extra space O(n + m) hai.

Aam galti: nayi sadak ki sirf ek disha check karna.

**Ek extra edge ke liye dono siron se distances jaan lo aur har edge ko constant time me test karo.**
