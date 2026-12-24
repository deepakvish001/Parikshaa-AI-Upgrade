## Samasya

**Jinka rukna lo se hi din ka ho, un K sabse saste round trips ke daam likho.**

```text
Input     Output
4 4 1 2   3 6 8 13
5 2 9 4
7 8 1 6
```

Paanch allowed trips hain, daam 13, 6, 3, 8 aur 15. Kram me pehle chaar 3, 6, 8 aur 13 hain.

## Samasya samjho

- Wapsi jaane ke din ke `lo` se `hi` din baad honi chahiye.
- Barabar daam wale trips alag gine jaate hain.
- `K` se kam trips hon to sab print karo.

> **Note:** Allowed pairs ek billion se zyada ho sakte hain, isliye sab likh nahi sakte.

## Hal tak pahuncho

### Example 1: ek jaane wala din

Jaane ka daam 10 lo aur uske block me wapsi ke daam 7, 2, 9, 4. Best trip 12 hai, doosri wapsi se. Block 7 wale hisse aur 9, 4 wale hisse me tootta hai. Unke best 17 aur 14 dete hain, to agla 14 hai.

**Kyun ye example?** Isse dikhta hai ki todne se baaki saari wapsi bina dohraaye bachi rehti hain.

### Brute force

Har allowed pair ka daam likho aur sort karo. 50000 dino aur chaude stay range me ek billion se zyada pairs hain, bahut slow.

### Optimal

Har jaane wale din `i` ke liye allowed wapsi ek block hai. Sparse table kisi bhi block me sabse saste `b` ki jagah turant deti hai. Har din ka best trip min-heap me daalo. Har pop agla sabse sasta trip hai. Phir usi din ki `j` ke left aur `j` ke right wali wapsi bachti hain, dono hisson ka best push karo. Har pop zyada se zyada do item jodta hai, isliye `K` pops saste hain.

## Code likho

Input padho, `cheapestTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-trips-cheapest-within-st-run]]

Time complexity O((n + K) log n) hai aur extra space O(n log n) hai.

Aam galti: sirf ek hissa push karna, ya har din ka sirf best trip lena.

**Kai ranges me se K best chahiye to best nikalo aur uski range todo.**
