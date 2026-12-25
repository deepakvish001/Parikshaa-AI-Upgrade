## Samasya

**Do pichhle dino aur din number wale niyam se din `n` ki kaliyan nikaalo.**

```text
Input           Output
5 1 2 1 1 1 0   23
```

Din 3 = 2 + 1 + 3 = 6, din 4 = 6 + 2 + 4 = 12, aur din 5 = 12 + 6 + 5 = 23.

## Samasya samjho

- Input me pehle do din aur niyam ke chaar numbers hain.
- Din number `d` niyam ka hissa hai, to wo har din badalta hai.
- Saara hisaab modulo `1000000007` hota hai.

> **Note:** Matrix sirf apne andar ki values ko multiply aur add kar sakta hai. Date use tabhi pata hogi jab date bhi ek value ho.

## Hal tak pahuncho

### Example 1: ek tay extra wala niyam

Din 1 = 1, din 2 = 1, p = 1, q = 1, r = 0, s = 2 lo. Din 3 = 1 + 1 + 2 = 4, din 4 = 4 + 1 + 2 = 7.

**Kyun ye example?** Extra 2 har din judta hai. State me wo ek kabhi na badalne wale 1 ke roop me rehta hai, jise 2 se multiply karte hain.

### Brute force

Har din niyam ek baar lagao. `n` 10^18 ke paas ho to 10^18 steps lagte hain.

### Optimal

State rakho (din d, din d-1, d, 1). Agla din pehle ka `p` guna, doosre ka `q` guna, teesre ka `r` guna aur chauthe ka `r + s` guna hai, kyunki nayi date `d + 1` hai. Teesri value me chauthi judti hai aur chauthi wahi rehti hai. Din 2 se shuru karo aur matrix ki `n - 2` power squaring se nikalo.

## Code likho

Input padho, `budsOnDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rose-buds-rule-with-date-run]]

Time complexity O(64 · log n) hai aur extra space O(1) hai.

Aam galti: aakhri column me sirf `s` likhna. Tab date wala term ek din peeche chalta hai.

**Kal ke niyam ko jo chahiye, wo aaj ki state me hona chahiye.**
