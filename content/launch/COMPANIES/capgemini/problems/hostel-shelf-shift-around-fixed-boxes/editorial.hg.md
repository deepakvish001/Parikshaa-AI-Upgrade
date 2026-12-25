## Samasya

**Sirf free dabbon ko k baar right shift karo aur shelf print karo.**

```text
Input                  Output
7 2                    50 20 70 10 30 60 40
10 20 30 40 50 60 70
.#...#.
```

Paanch free jagah 0, 2, 3, 4 aur 6 hain. Do free jagah aage jaane par 10 jagah 3 par, aur 70 jagah 2 par pahunchta hai.

## Samasya samjho

- Shift sirf free jagah dekhta hai, bolted jagah uske liye hai hi nahi.
- `k` 10^18 tak ho sakta hai, isliye shifts ek-ek karke nahi ho sakte.
- Koi free jagah na ho to kuch nahi hilta.

> **Note:** `m` shifts ke baad, jahan `m` free jagah ki ginti hai, har free dabba wapas aa jaata hai. `k % m` lo, `k % n` nahi.

## Hal tak pahuncho

### Example 1: beech me ek bolt wali shelf

Numbers 5, 6, 7, 8 lo, doosra dabba bolted hai, aur k = 1. Free jagah 0, 2 aur 3 hain, jinme 5, 7 aur 8 hain. Ek shift me 5 jagah 2 par, 7 jagah 3 par, aur 8 ghoom kar jagah 0 par jaata hai. Shelf 8, 6, 5, 7 ban jaati hai.

**Kyun ye example?** Bolted dabba free dabbon ke beech me hai, to hilne wale dabbon ko uske upar se koodna padta hai.

### Brute force

Free numbers ki list ko ek-ek shift se ghumao. k 10^18 ke paas ho to ye kabhi khatam nahi hota, par chhote k ke liye achha jaanch hai.

### Optimal

Free positions kram se jama karo, maano m hain, aur unke numbers copy karo. k ko `k % m` kar do. Phir i-th copy wala number free position `(i + k % m) % m` par likho. Har dabba ek baar likha jaata hai, to time linear hai. Remainder se pehle m = 0 check karo.

## Code likho

Input padho, `rotateFree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-shelf-shift-around-fixe-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `k % n` lena, ya poora array rotate karke bolted dabbe wapas rakhna, jisse kuch numbers dobara aa jaate hain.

**Jab kuch positions fixed hon, to array par nahi, hilne wali positions ki list par kaam karo.**
