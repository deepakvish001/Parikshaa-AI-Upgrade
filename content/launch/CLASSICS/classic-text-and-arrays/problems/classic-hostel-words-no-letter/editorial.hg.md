## Samasya

**Bina common letter wale do words ki lengths ka sabse bada product nikaalo.**

```text
Input   Output
4       16
kite
bulb
tea
ox
```

`kite` aur `bulb` me koi common letter nahi aur dono ki length 4 hai, to score 16 hai.

## Samasya samjho

- Jodi ke liye input ki do alag lines chahiye.
- Ek common letter bhi jodi ko rok deta hai.
- Score me poori length lagti hai, repeat letters bhi.

> **Note:** Sabse lamba word hamesha best jodi me nahi hota.

## Hal tak pahuncho

### Example 1: teen words jinme overlap hai

`dosa`, `roti` aur `kulcha` lo. `dosa` aur `roti` me `o` common hai. `roti` aur `kulcha` me kuch common nahi, to score 4 × 6 = 24. `dosa` aur `kulcha` me `a` common hai. Jawab 24 hai.

**Kyun ye example?** Isse dikhta hai ki har jodi check karni padti hai, aur ek common letter use rok deta hai.

### Brute force

Har jodi ke liye ek word ke har letter ko doosre ke har letter se milao. Lambe words me ye har jodi par wahi kaam dohraata hai aur karodon steps le sakta hai.

### Optimal

Word me kaunse letters hain, ye ek integer ke 26 bits me rakha ja sakta hai. Har word ka mask ek baar banao, total time total length jitna. Phir har jodi ko sirf ek AND chahiye, aur jodiyan kareeb 500000 hain.

## Code likho

Input padho, `bestPair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-words-no-letter-run]]

Time complexity O(total length + n^2) hai aur extra space O(n) hai.

Aam galti: word ki length ki jagah alag letters ki ginti lagana.

**Chhota alphabet ho to set ek integer ban jaata hai.**
