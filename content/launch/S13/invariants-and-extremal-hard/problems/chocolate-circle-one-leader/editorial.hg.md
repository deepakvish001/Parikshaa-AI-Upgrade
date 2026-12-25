## Samasya

**Doston ka ek ghera aur leader dhoondho jisme leader ko na chhune wale boxes ka jod `k` ka multiple ho.**

```text
Input    Output
5 9 2    3
1 2 4    3 2 1
2 3 10
3 4 2
4 5 6
1 3 5
1 4 7
2 4 8
2 5 1
3 5 9
```

Ghera 3, 2, 1 hai aur leader 3. Sirf 2 aur 1 ke beech ka box ginta hai, aur 4 even hai.

## Samasya samjho

- Ghere me kam se kam 3 alag bachche hain.
- Leader ke dono boxes nahi gine jaate.
- `m > k · (n - 1)` vaada hai, aur usi se ghera pakka milta hai.

> **Note:** 3 bachche hon to sirf ek box ginta hai.

## Hal tak pahuncho

### Example 1: ek path ke upar ek bachcha

Maano k = 2 hai aur bachche 1, 2, 3 ek path par hain jiske boxes 3 aur 5 hain. Path sums 0, 3 aur 8 hain, yaani modulo 2 me 0, 1, 0. Bachcha 4 teeno ka dost hai. 1 aur 3 ke sum barabar hain, to 4, 3, 2, 1 ghera hai jiska leader 4 hai: gine gaye boxes ka jod 8 hai.

**Kyun ye example?** Teen dost aur sirf do remainders: do dost barabar honge hi.

### Brute force

Har leader se doston ki har line badhana exponential hai. 30 bachchon par bhi ye khatam nahi hota.

### Optimal

Club me depth first chalo. Tab doston ka har joda ek bachche ko uske kisi ancestor se jodta hai. Saare `m` jode sirf `n - 1` bachchon se upar jaate hain (pehle bachche ke upar koi nahi), to kisi bachche ke upar kam se kam `k + 1` dost hain. Har bachche ko path sum modulo `k` do. Remainders `k` hain, to in doston me se do barabar honge, aur unke beech ke tree path ka jod `k` ka multiple hai. Wo bachcha leader bankar ghera band karta hai.

## Code likho

Input padho, `circleWithLeader` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chocolate-circle-one-leader-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: breadth-first tree lena. Usme dost aksar ancestor nahi hota, to do doston ke beech ka path seedhi line nahi hota.

**DFS tree me har vertex ki upar jaane wali edges gino; sabse zyada wala vertex kaam kar deta hai.**
