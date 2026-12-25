## Samasya

**Do lambe logs ko pairs aur lost blocks se sabse kam kharche me samjhao, ya batao ki wo limit se upar hai.**

```text
Input         Output
6 5 3 2 1 8   7
sscclb
sslbb
```

Block `cc` ka kharcha 4 aur B ke aakhri `b` ka 3 hai. Baaki saare metres free me pair hote hain, to total 7 hai.

## Samasya samjho

- Dono logs ka har metre theek ek pair ya ek lost block me hai.
- 5 metres ka ek block `open` ek baar deta hai, paanch blocks paanch baar.
- Jawab `-1` tabhi hai jab sabse kam kharcha `limit` se upar ho.

> **Note:** Logs lambe hain lekin limit zyada se zyada 500 hai. State ko limit use karni chahiye.

## Hal tak pahuncho

### Example 1: ek lost metre

A ko `abcd`, B ko `abd` lo, change 2, open 1, step 1. Kharche 0 me free slide dono logs ke metre 2 tak pahunchti hai. Kharche 2 me A ka `c` chhod sakte ho aur A me 3, B me 2 par khade ho. Letter `d` same hai, to 4 aur 3 tak phislo, dono ka end. Jawab 2 hai.

**Kyun ye example?** Saara kaam do free slides ke beech ek jump hai.

### Brute force

Poori table me n · m cells hain, yaani 1.6 · 10^11.

### Optimal

Table ko ulta karo. Kharche `c` aur farak `d = i - j` ke liye sabse bada `i` rakho jahan pahunch sakte ho. Aur door hona kabhi bura nahi: pehle wale point ka koi bhi plan lo aur uska pehla letters ka pair hata do, to wo mehnga nahi hota. Farak zyada se zyada `(limit - open) / step` hai, to karib `limit²` states hain. Khula block saste metres ka vaada hai, isliye har log me uska apna number chahiye.

## Code likho

Input padho, `matchCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-borehole-rock-logs-run]]

Time complexity O(n + limit^2) moves, plus the free slides hai aur extra space O(limit^2) hai.

Aam galti: khule block ko tabhi rakhna jab wo sabse door ka point ho. Block ke andar paas wala point bhi jeet sakta hai, kyunki uska agla metre sasta hai.

**Jab jawab chhota ho aur positions badi, to poochho ki har kharcha kitni door ja sakta hai.**
