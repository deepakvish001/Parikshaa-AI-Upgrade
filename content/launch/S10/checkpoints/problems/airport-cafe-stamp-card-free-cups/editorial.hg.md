## Samasya

**Stamp card ke niyam se muft cups gino.**

```text
Input               Output
7 2 10              2
1 4 9 11 12 15 30
```

Pehla card din 1 par khulta hai, din 4 par bharta hai aur din 9 par muft cup deta hai. Agla din 11 par khulta hai aur din 15 par muft cup deta hai.

## Samasya samjho

- Card apne khulne wale din se juda hai, aakhri stamp se nahi.
- Wo theek `d` din chalta hai.
- Muft cup card khatam karta hai aur kuch shuru nahi karta.

> **Note:** Din repeat ho sakte hain aur aakhri din ek billion ho sakta hai, to calendar par loop mat chalao.

## Hal tak pahuncho

### Example 1: bhara hua card jo bekaar gaya

`k` 2 aur `d` 3 lo, visits din 1, 2 aur 4 par. Card par do stamps aate hain, par din 4, din 3 ke baad hai. To din 4 wala cup paid hai aur naya card kholta hai.

**Kyun ye example?** Bhara hua card bhi aakhri din ke baad kisi kaam ka nahi.

### Brute force

Har din par jaao aur us din ke cups serve karo. Billion tak ke dino par ye bahut slow hai.

### Optimal

`opened` aur `stamps` rakho. `day` par visit ho to pehle `day - opened >= d` hone par card hatao. Phir agar `k` stamps hain to ek muft cup gino aur stamps 0 karo. Warna stamp jodo, aur pehla stamp ho to `opened = day` rakho. Har visit constant time leta hai.

## Code likho

Input padho, `freeCups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:airport-cafe-stamp-card-free-c-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: purane stamps ko `d` din ki sarakti window ki tarah ek-ek karke girana.

**Sirf wahi store karo jo agle step ko chahiye, aur expiry sabse pehle check karo.**
