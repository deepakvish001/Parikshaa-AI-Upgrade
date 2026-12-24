## Samasya

**`s` ki rakhi jagahon ke wo sets gino jo theek `t` padhte hain.**

```text
Input   Output
diiya   2
diya
```

`diiya` me do `i` hain aur `diya` ko ek chahiye. Dono me se koi bhi reh sakta hai, to 2 tareeke hain.

## Samasya samjho

- Tareeka jagahon ka set hai, bacha hua shabd nahi.
- Rakhe letters apne purane kram me rehte hain.
- Ginti bahut badi ho sakti hai, isliye modulo `1000000007` lete hain.

> **Note:** `t`, `s` se lamba ho to jawab 0 hai.

## Hal tak pahuncho

### Example 1: do letters jinme se har ek chuna ja sakta hai

`ggoo` aur `go` lo. Do `g` me se koi bhi reh sakta hai, aur uske baad do `o` me se koi bhi. Yaani 2 guna 2, kul 4 tareeke.

**Kyun ye example?** Bacha shabd har baar same hai, phir bhi jawab 4 hai, kyunki jagahein alag hain.

### Brute force

Banner ke har letter ke liye dono choices aazmao, rakho ya dhako. Ye 2 ki power 2000 raaste hain.

### Optimal

`ways[j]` rakho, yaani ab tak padhe letters se `t` ke pehle `j` letters banane ke tareeke. Naya letter `c` dhaka ja sakta hai, jisse counts wahi rehte hain, ya `t` ka `j`-va letter ban sakta hai, jisse `ways[j-1]` judta hai. `j` ko ulta chalao taaki letter ek hi baar lage.

## Code likho

Input padho, `countWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:festival-banner-strike-letters-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: `j` ko seedha chalana, jisse ek letter do baar gin jaata hai.

**Chhodo ya lo: do choices har cell par ek jod ban jaati hain.**
