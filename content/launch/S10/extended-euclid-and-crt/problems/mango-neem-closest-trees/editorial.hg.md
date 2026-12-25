## Samasya

**Aam aur neem ke beech sabse chhoti doori aur use paane wala pehla aam batao.**

```text
Input       Output
1           2 22
10 2 15 9
```

10 aur 15 ka gcd 5 hai, aur `9 - 2 = 7` ka remainder 2 hai, to differences 2, 7, -3 aadi hain. Sabse paas 2 hai, pehli baar aam 22 par.

## Samasya samjho

- `p`, `q` ek kism ke pedon ke beech ka gap hai.
- `r1`, `r2` pehle ped hain.
- Neem aam se aage ya peeche ho sakta hai.

> **Note:** Positions 10^18 ke paas tak ja sakti hain.

## Hal tak pahuncho

### Example 1: dono taraf barabari

Aam 5, 13, 21 par aur neem 1, 9, 17 par lo. Dono gap 8 hain, aur difference ka 8 se remainder 4 hai. To `d = 4`, neem 4 peeche ya 4 aage. 5 wale aam ke paas 1 aur 9 par neem hain, to `x = 5`.

**Kyun ye example?** Jab remainder theek gcd ka aadha ho, to dono sign chalte hain aur dono try karne padte hain.

### Brute force

Aam ki qataar par chalo aur sabse paas ka neem naapo, har case me lagbhag 10^9 ped tak.

### Optimal

Koi bhi difference `neem - mango`, `r2 - r1 + j·q - k·p` hai, to wo `g = gcd(p, q)` ke modulo me `r2 - r1` hai, aur aisa har number aata hai. `e = (r2 - r1) mod g` lo, to sabse chhoti doori `d = min(e, g - e)` hai. `d` aur `-d` me se har us `δ` ke liye jisme `δ ≡ e (mod g)` ho, `x ≡ r1 (mod p)` aur `x ≡ r2 - δ (mod q)` solve karo. Sabse chhota aisa `x` lo; agar `x + δ` negative ho to `lcm(p, q)` jodo. Jawab candidates me se chhota hai.

## Code likho

Input padho, `closestTrees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mango-neem-closest-trees-run]]

Time complexity O(log) per case hai aur extra space O(1) hai.

Aam galti: negative position par neem maan lena.

**gcd batata hai ki kaun se differences hain; juda hua congruence batata hai kahan.**
