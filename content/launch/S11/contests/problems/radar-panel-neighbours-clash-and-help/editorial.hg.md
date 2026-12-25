## Samasya

**Values, side penalties aur corner bonuses ke score ko sabse bada karne wale on cells chuno.**

```text
Input     Output
2 2 3 4   14
5 2
1 5
```

Ek diagonal ke do cells dono values aur ek bonus dete hain, aur koi side penalty nahi lagti.

## Samasya samjho

- Side chess board ke ek safed aur ek kaale cell ko jodti hai.
- Corner ek hi rang ke do cells ko jodta hai.
- Negative cell bhi faayde ka ho sakta hai agar wo kai bonus laaye.

> **Note:** 40 by 40 ki limit row patterns try karne nahi deti.

## Hal tak pahuncho

### Example 1: ek chhota square

2 by 2 panel lo jisme saari values 1, P = 5 aur Q = 10 hain. Ek diagonal ke do cells 1 + 1 + 10 = 12 dete hain. Chaaron 4 - 20 + 20 = 4 dete hain. Best 12 hai.

**Kyun ye example?** Isse dikhta hai ki best set rows nahi, diagonals ke peeche chalta hai.

### Brute force

Cells ka har set try karo. Sabse bade panel par ye 2^1600 sets hain.

### Optimal

Minimum cut wo costs sambhalta hai jo tab lagti hain jab ek node source side par ho aur doosra nahi. Do on cells ka bonus is form me hai: Q xy = Qx - Qx(1 - y). Do on cells ki penalty is form me nahi. Par side pair me ek cell ki choice x ko 1 - y se badal sakte hain, aur tab P x (1 - y) cut cost hai. To kaale cells par node ka matlab "off" hai. Side pairs hamesha do rangon ko jodte hain, isliye sab cut costs ban jaate hain. Corner pairs ek rang ko jodte hain, to dono palatne par wo bonus hi rehte hain. Har cell ki value aur bache hue terms source ya sink ke edges me jaate hain. Score fixed hisse aur cut ke sum ka minus hai.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:radar-panel-neighbours-clash-a-run]]

Time complexity polynomial, one maximum flow on h·w nodes and about 5·h·w edges hai aur extra space O(h · w) hai.

Aam galti: cells palatna aur palatne se bane constant aur single-cell terms bhool jaana.

**Jab kharab pairs do rangon wale pattern me hon, to ek rang palat do.**
