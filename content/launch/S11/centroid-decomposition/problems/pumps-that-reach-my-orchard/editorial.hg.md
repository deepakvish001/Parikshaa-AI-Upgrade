## Samasya

**Pumps lagne, badalne aur hatne ke beech gino ki kitne pumps junction `u` ko paani dete hain.**

```text
Input   Output
5 5     1
1 2     2
2 3
3 4
4 5
1 1 2
1 5 1
3 3
1 5 2
3 3
```

Dono pumps junction 3 se 2 pipes door hain. Pehle sirf reach 2 wala pahunchta hai. Doosre ki reach 2 hone ke baad dono.

## Samasya samjho

- `w` par reach `r` wala pump `u` ko tab paani deta hai jab distance zyada se zyada `r` ho.
- Har junction par zyada se zyada ek pump hai.
- Reach 0 sirf apne junction ko paani deta hai.

> **Note:** Har pump ki apni reach hai, to poochhe gaye junction se ek hi radius wali search kaam nahi karti.

## Hal tak pahuncho

### Example 1: beech ke junction par bachi reach

Junction `c` reach 5 wale pump A se 2 pipes aur reach 3 wale pump B se 3 pipes door hai, alag branches me. `c` par bacha hua 3 aur 0 hai. Teesri branch me `c` se 1 pipe door ki query poochhti hai ki kitne bache hue kam se kam 1 hain: sirf A.

**Kyun ye example?** Ye do distances ko har pump ka ek number bana deta hai.

### Brute force

Har query par poora tree ghoomo aur mile hue har pump ko check karo. Ye ek billion se zyada steps hain.

### Optimal

Centroid tree me har junction ke upar zyada se zyada 15 centroids hain. `w` wale pump aur uske upar centroid `c` ke liye doosri branch ka `u` tab milta hai jab `d(u, c) ≤ r - d(c, w)`. To `c` distance se index kiya hua leftovers ginne wala Fenwick tree rakhta hai: negative leftover chhodo, bade ko hisse ke size par kaat do, kyunki wahan usse door koi junction nahi. Unhi pumps ka har branch ke liye doosra tree rakho. Query `u` ke upar har `c` par `d(u, c)` se bade-barabar leftovers jodti hai aur `u` wali branch ke ghatati hai. Reach badle to purane leftovers hatao aur naye daalo.

## Code likho

Input padho, `reaching_pumps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pumps-that-reach-my-orchard-run]]

Time complexity O((n + q) log² n) hai aur extra space O(n log n) hai.

Aam galti: purani reach hataye bina nayi jodna, ya branch ghatana bhoolna.

**Jab har source ka apna radius ho, to centroid par uska bacha hua hissa rakho.**
