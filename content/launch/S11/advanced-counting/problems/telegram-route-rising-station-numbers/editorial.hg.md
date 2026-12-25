## Samasya

**Har telegram ke liye wo wiring plans gino jinme raaste ke numbers sirf badhte hain.**

```text
Input   Output
4 4     8
1 2     11
1 3     15
1 4     8
2 3
```

4 office aur telegram 1 se 3 ho, to seedha taar 8 plans me hai aur raasta 1-2-3 3 plans me, to jawab 11.

## Samasya samjho

- Plan `n` labelled offices par ek tree hai.
- Badhte raaste par sirf wahi office aa sakte hain jinka number `s` aur `t` ke beech hai.
- Har telegram alag se gina jaata hai.

> **Note:** Beech ke offices ka set chunte hi raasta tay ho jaata hai, kyunki badhta kram ek hi hota hai.

## Hal tak pahuncho

### Example 1: paanch office, telegram 2 se 4

5 office aur telegram 2 se 4 lo. Beech me sirf office 3 aa sakta hai. Seedhe taar me raaste ke do office forest ke roots hain: 2 x 5^2 = 50 plans. Raaste 2-3-4 me teen roots: 3 x 5 = 15 plans. Kul 65.

**Kyun ye example?** Ek hi optional office hai, to sum ke dono terms dikhte hain aur check ho sakte hain.

### Brute force

Har plan banao aur har raasta dekho. 10 office par hi 100 million plans ho jaate hain, aur yahan n ek billion tak hai.

### Optimal

m = t - s - 1 lo. Agar in me se j office raaste par hain, to raaste par j + 2 office aur j + 1 taar hain. Wo taar hata do: bacha hua forest hai jiske roots raaste ke office hain, aur aise (j+2) n^(n-j-3) forests hain. To jawab C(m,j) (j+2) n^(n-j-3) ka sum hai. j+2 ko 2 aur j me todo, dono par binomial theorem lagao, aur sum n^(n-3-m) (n+1)^(m-1) (2n+2+m) ban jaata hai. Negative exponent ko p - 1 se modulo karo.

## Code likho

Input padho, `risingPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegram-route-rising-station-run]]

Time complexity O(q log n) hai aur extra space O(q) hai.

Aam galti: simple power loop me negative exponent ka chupchaap 1 ban jaana.

**Raasta tay karo, baaki ko rooted forest ki tarah latkao, aur binomial theorem se sum band karo.**
