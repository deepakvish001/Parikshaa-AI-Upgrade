## Samasya

**Parties ke har range shift ke baad hall ka wo sabse chhota ghumana batao jo bas har party ko ek hi t se badle.**

```text
Input         Output
6 3 3         6 0
0 1 1 2 2 0   2 1
2 3 1         2 1
2 3 2
1 6 1
```

`0 1 1 2 2 0` me 2 se ghumane par har seat me 1 judta hai, to pehli haalat me d = 2 aur t = 1.

## Samasya samjho

- Naam badalna sab seats ke liye ek hi shift `t` hai, mod `c`.
- Badlaav circle ke paar ja sakta hai, aur saari seats bhi le sakta hai.
- `n` se ghumana hamesha accha hai, to jawab hamesha milta hai.

> **Note:** t diya nahi hai. Constant shift maangna wahi hai jo antaron ka theek-theek dohraana maangna.

## Hal tak pahuncho

### Example 1: aath seats, do ka period

c = 4 ke saath `0 1 2 3 0 1 2 3` lo. Saare antar 1 hain, circle ke paar bhi, to d = 1 aur t = 1. Seat 1 me 2 jodo. Do antar badalte hain, aur ab sirf d = 8 chalta hai.

**Kyun ye example?** Lambai 8 ka ek hi prime hai, 2, isliye search ko usse baar-baar divide karna padta hai.

### Brute force

Har d ke liye har seat ko d aage wali seat se milao. Ye har badlaav par lagbhag n² kaam hai, 100000 seats ke liye namumkin.

### Optimal

`diff[i]` ko agli seat minus seat i rakho, mod c. d se ghumana tabhi accha hai jab `diff` d ke baad dohrata hai. Acche ghumane ek group banate hain, to sabse chhota wala n ko divide karta hai. Har prime p ke liye n ko p se divide karte raho jab tak chhoti lambai chalti hai. Sirf n / p^e lambaiyan poochhi jaati hain, lagbhag 17 tak. Har ek ke liye mismatch wali jagahon ki ginti rakho. Badlaav do antar badalta hai, aur har ek har lambai ke do pairs par asar karta hai. t pehle d antaron ka sum hai; d, n/(pq) bhi ho sakta hai, to in sums ke liye Fenwick tree rakho.

## Code likho

Input padho, `hallTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turning-hall-with-renamed-part-run]]

Time complexity O(n·k + q·(k + log n)), k ≤ 17 is the number of prime powers in n hai aur extra space O(n) hai.

Aam galti: badli hui jagah se shuru hone wala pair hi check karna. Wahan khatam hone wala pair bhi badalta hai.

**Antar dekhte hi range addition sirf do badlaav reh jaata hai.**
