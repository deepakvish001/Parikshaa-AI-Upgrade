## Samasya

**1, 2 aur 3 metre ke rangeen pattharon se lambai `n` ki borders gino jahan padosi ki lambai alag ho.**

```text
Input     Output
4 2 1 1   8
```

Sirf 1+3, 3+1 aur 1+2+1 me padosi barabar nahi hain. 1 metre wale har patthar ke 2 rang hain, to kul 2 + 2 + 4 = 8.

## Samasya samjho

- `c1`, `c2` aur `c3` har lambai ke rangon ki ginti hain.
- Niyam sirf lambai dekhta hai, rang nahi.
- Rang ki ginti `0` ho to wo patthar use nahi ho sakta.

> **Note:** Agle patthar ko beete hue kaam me se sirf aakhri patthar ki lambai jaanni hai.

## Hal tak pahuncho

### Example 1: har patthar ka ek rang

Har lambai ka ek rang aur total 5 ho to kram 1+3+1, 2+3, 3+2 aur 2+1+2 hain. Kul 4 borders.

**Kyun ye example?** Isse dikhta hai ki wahi lambai dobara aa sakti hai, bas turant saath me nahi.

### Brute force

`n` tak har lambai ke liye pichhli lambai ke baaki do endings jodo. Ye `O(n)` hai, `n` 10^18 ke paas ho to namumkin.

### Optimal

`f[L][m]` = lambai `m` ki borders jo `L` wale patthar par khatam hon. Ye `L` ke rang guna, lambai `m - L` par baaki do endings ka jod hai. Step zyada se zyada 3 peeche dekhta hai, to nau numbers ki state banti hai. Lambai 1 se 3 seedhe nikalo, phir 9 by 9 matrix ki `n - 3` power lo.

## Code likho

Input padho, `countBorders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stone-border-without-twin-leng-run]]

Time complexity O(9^3 · log n) hai aur extra space O(9^2) hai.

Aam galti: ye bhoolna ki 3 metre ka akela patthar khud lambai 3 ki ek border hai.

**Kai judi hui sequences ek lambi state vector ban jaati hain.**
