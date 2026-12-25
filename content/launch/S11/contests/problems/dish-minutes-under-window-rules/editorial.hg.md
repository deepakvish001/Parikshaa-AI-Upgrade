## Samasya

**Har ghante ke minutes aise chuno ki saare sum rules maane jaayein aur value sabse badi ho.**

```text
Input       Output
4 2         28
3 3 3 3
4 -2 6 -1
1 2 0 4
2 4 5 7
```

Sample 1 me ghante 1 aur 3 kamaate hain. Ghante 2 se 4 ko 5 minute chahiye, to ghanta 3 se 3 aur ghanta 4 se 2 minute thode nuksaan par.

## Samasya samjho

- Rule ghanton ke ek block ko dono taraf se rokta hai.
- Gain negative ho sakta hai, par lower limit aise minutes majboor kar sakti hai.
- `NO` matlab limits aapas me takraati hain.

> **Note:** Plans bahut zyada hain, aur greedy choices ko baad me wapas lena padta hai.

## Hal tak pahuncho

### Example 1: ek ghanta share karne wale do rules

Teen ghante, har ek me zyada se zyada 1 minute, gain 4, 5, 4. Ghante 1-2 me 1 minute aur ghante 2-3 me 1 minute allowed hai. Ghanta 2 lene se 5 milte hain. Ghante 1 aur 3 lene se 8.

**Kyun ye example?** Akela sabse achha ghanta sabse achhe plan me nahi hota.

### Brute force

Har ghante ke har minutes try karo. 10 ghante aur 10000 minute me bhi ye bekaar hai.

### Optimal

`S_t` pehle `t` ghanton ke minutes hain. Tab `0 ≤ S_t - S_{t-1} ≤ u_t` aur `lo ≤ S_r - S_{l-1} ≤ hi` sab `S_b - S_a ≤ w` jaise hain, aur value `S_t (g_t - g_{t+1})` ka sum hai. Is linear program ka dual ek flow hai: cost `w` wali bina capacity limit ki edge `a → b`, aur node `t` ko bhejne se `g_t - g_{t+1}` units zyada lena hai. Negative cycle matlab limits takraati hain. Warna sabse saste flow ki cost hi sabse badi value hai, jo successive shortest paths se milti hai.

## Code likho

Input padho, `bestPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dish-minutes-under-window-rule-run]]

Time complexity O((n + m) · n log n) hai aur extra space O(n + m) hai.

Aam galti: `x_t ≥ 0` wali edge bhool jaana, jisse ghanta negative time chal sakta hai.

**Padosiyon ke sum ki limits prefix sums ke differences banti hain, aur unka dual flow hai.**
