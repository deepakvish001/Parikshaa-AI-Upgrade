## Samasya

**Line ko kaatne ke tareeke gino jisme har group ka koi sabse bhaari container ek sire par ho.**

```text
Input   Output
3       3
1 5 2
```

Sirf poori line galat hai, kyunki 5 beech me hai. To 4 me se 3 cuts ginte hain.

## Samasya samjho

- Plan cuts ki positions ka set hai.
- Kisi bhi ek sire par sabse bhaari container kaafi hai.

> **Note:** Ginti 1000000007 se modulo hoti hai, aur difference ko non-negative banana padta hai.

## Hal tak pahuncho

### Example 1: barabar bhaari weights wali line

4 2 4 lo. Container 1 se shuru group ke dono siron par 4 hai, to wo dono ginti me aata hai aur use ek hi baar ginna hai. Starts 2 aur 3 bhi theek hain.

**Kyun ye example?** Barabar weights se dono kism ke starts overlap karte hain.

### Brute force

Har end ke liye start baayein chalao aur maximum rakho. 100000 containers par ye karib 5 billion steps hain.

### Optimal

Maano way(r) pehle r containers ke plans ki ginti hai. Aakhri group l se shuru hota hai. Agar aakhri container sabse bhaari hai to l aakhri strictly bhaari container ke baad hai, to ye terms prefix sums ka ek range hain. Agar pehla sabse bhaari hai to l se r tak koi a_l se bada nahi, jo non-increasing weights ka monotonic stack hai; running sums rakho. Dono sach hon to a_l, a_r ke barabar hai, jo stack ke upar wala barabar weights ka group hai. Pehle do jodo aur teesra ghatao.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crane-lifts-heaviest-at-an-end-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: barabar weights pop karke purana start kho dena.

**Har kism ke starts gino, phir overlap ghatao.**
