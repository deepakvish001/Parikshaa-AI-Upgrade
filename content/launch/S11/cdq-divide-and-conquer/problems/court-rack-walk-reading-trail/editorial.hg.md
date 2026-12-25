## Samasya

**Kram me aisi files chuno jinki claim kabhi na ghate, taaki marks minus chalna sabse zyada ho.**

```text
Input    Output
4 2      25
5 1 10
7 6 10
6 2 8
8 2 9
```

Trail 1, 3, 4 ke marks 27 hain aur wo sirf rack 1 se rack 2 tak chalti hai, jiska kharcha 2 hai. To 25.

## Samasya samjho

- Padhne ka kram register ka kram hai.
- Chalne ka kharcha sirf trail ki padosi files ke beech lagta hai, pehli file par nahi.
- Files chhodna muft hai.

> **Note:** Totals 2^31 se aage jaate hain, to 64-bit integers lo.

## Hal tak pahuncho

### Example 1: teen files, ek bahut door

`c = 1` ke saath files (claim, rack, marks) = (1, 10, 5), (2, 80, 5), (3, 12, 5) lo. Teeno se jaane me 70 + 68 chalna lagta hai. 1 se seedha 3 par 10 − 2 = 8 milta hai, jo best hai.

**Kyun ye example?** Jis file se aana best hai wo pichhli hi ho ye zaroori nahi, aur racks dono taraf ho sakte hain.

### Brute force

Har file ke liye chhoti ya barabar claim wali saari pehli files try karo. 36000 files me ye karib 650 million pairs hain, bahut slow.

### Optimal

`best[i] = w_i + max(0, best[j] − c·|r_i − r_j|)`. Absolute value todo: `r_j ≤ r_i` ho to term `(best[j] + c·r_j) − c·r_i` hai, warna `(best[j] − c·r_j) + c·r_i`. Register par divide and conquer chalao: left half poora karo, phir dono halves par claim value se sweep karo, left files ko racks par bane do Fenwick maximum me daalo aur right files ke liye poochho. Phir right half poora karo, jiske totals me ab left ka sab kuch shaamil hai.

## Code likho

Input padho, `bestTrail` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:court-rack-walk-reading-trail-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: left half ke totals milne se pehle right half solve kar dena. DP me kram left, cross, right hi hai.

**DP me divide and conquer ka kram: left half, cross, right half.**
