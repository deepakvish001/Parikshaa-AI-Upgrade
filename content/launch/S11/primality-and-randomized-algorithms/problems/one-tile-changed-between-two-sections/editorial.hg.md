## Samasya

**Do barabar length ke sections ke liye batao ki pehle ki zyada se zyada ek tile badalne par colour counts barabar hote hain ya nahi, aur badlaav batao.**

```text
Input             Output
8 4               2 7
2 5 2 7 2 2 9 5   5 7
1 2 3             2 9
1 4 3             0 0
1 6 3
3 4 2
```

Sawaal 1 ka pehla section 2,5,2 hai aur doosra 5,2,7. Dono me ek 2 aur ek 5 common hai, to sirf ek 2 ko 7 banna hai. Sawaal 3 me doosra section tile 6 se 2,9,5 hai. Ek 2 aur ek 5 mil jaate hain, to doosre 2 ko 9 banna hai.

## Samasya samjho

- Section ek multiset hai: order matter nahi karta, counts karte hain.
- `x y` A se B ki taraf padha jaata hai: `x` A ka extra colour hai, `y` B ka.
- `0 0` aur `-1 -1` colours se kabhi confuse nahi hote, kyunki codes 1 se shuru hote hain.

> **Note:** Sections lambe ho sakte hain aur sawaal bahut hain, isliye har sawaal constant time me hona chahiye.

## Hal tak pahuncho

### Example 1: shuffle me chhupa ek badlaav

A = 4,8,8 aur B = 8,3,4 lo. Sums 20 aur 15 hain, to x - y = 5. Squares 144 aur 89 dete hain, to x^2 - y^2 = 55 aur x + y = 11. Phir x = 8 aur y = 3. Weights milte hain, to jawab 8 3.

**Kyun ye example?** B ka order alag hai, aur sirf sections ke sums use hote hain.

### Brute force

Har sawaal ke liye dono sections ke colours gino. Lambe sections par 35000 sawaalon me ye karib 10^9 steps hai.

### Optimal

Agar ek tile x se y ho jaaye to sums ka farak x - y aur squares ke sums ka farak (x - y)(x + y) hota hai. In do numbers se x aur y nikal aate hain. Ye sirf ek proposal hai, kyunki doosre collections bhi yahi do numbers dete hain. Isliye har colour ko ek random 64-bit weight do aur weights ke prefix sums rakho. Barabar weight sums matlab barabar collections, galti ka chance lagbhag zero. Warna proposal theek tab sahi hai jab weight ka farak weight[x] - weight[y] ho.

## Code likho

Input padho, `changedTiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-tile-changed-between-two-s-run]]

Time complexity O(n + q + C), C is the largest colour code hai aur extra space O(n + C) hai.

Aam galti: do sums par bharosa karna. 1,4,6,7 aur 2,3,5,8 dono me barabar hain aur kuch bhi common nahi.

**Exact arithmetic se andaza lagao aur random weights se verify karo.**
