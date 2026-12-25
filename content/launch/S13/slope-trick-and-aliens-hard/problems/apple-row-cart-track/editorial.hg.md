## Samasya

**Har gap ke liye theek k gangs ka sabse kam total batao, jab ek stretch usi gap par khatam hona zaroori hai.**

```text
Input         Output
6 3           206 186 186 186 222
2 5 4 7 3 1
```

186 wale plans ke cuts gap 2 aur 3 par, ya 3 aur 4 par hain. Gap 1 par cut kam se kam 206 ka hai, aur gap 5 par kam se kam 222 ka.

## Samasya samjho

- Raasta `k - 1` cuts me se ek cut leta hai; baaki cuts azaad hain.
- Raaste ke left me kitne gangs hain ye diya nahi hai.
- Har gang ko kam se kam ek ped chahiye.

> **Note:** Cost me crossing property hai: `a < b < c < d` ke liye stretches `a..c` aur `b..d` milkar `a..d` aur `b..c` se mehenge nahi hote.

## Hal tak pahuncho

### Example 1: chhe barabar ped

1 kg ke chhe ped aur 3 gangs: best cuts 2 aur 4 hain, kharcha 12. Gap 1 zabardasti karo: cuts 1 aur 3 se 1 + 4 + 9 = 14. Cut 1, 2 se 1 par gaya, cut 2, 4 se 3 par. Koi bhi purane plan ke padosi cut ke paar nahi gaya.

**Kyun ye example?** Dono cuts hilte hain, isliye ek cut badalna kaafi nahi. Par wo paas hi rehte hain.

### Brute force

Gangs ki har ginti ke liye poori table. 30000 ped aur 15000 gangs par ye 45 crore cells hain, aur har cell me ek search.

### Optimal

Har gang par fees lagakar best plan `c` nikaalo; agar ginti `k` ko kood jaaye, to chhote aur lambe plan ko wahan jodo jahan wo cross karte hain. Agar zabardasti cut wala best plan `c` ke padosi cut ke paar jaata, to hum dono plans ki tails badal sakte the bina nuksaan ke. Isliye cut `s`, `c[s - 1]` se `c[s + 1]` ke beech rehta hai. Saare `s` milakar ye lagbhag `2n` jagahen hain. Inhe lines ke hull se dono siron se bharo. Gap `i` ke liye har sahi `s` par do tables jodo.

## Code likho

Input padho, `trackCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:apple-row-cart-track-run]]

Time complexity O(n log(S)), S is the square of all kilos hai aur extra space O(n) hai.

Aam galti: saare gaps ke liye ek hi fees lena. Zabardasti cut ke saath us fees par best ginti `k` nahi bhi ho sakti.

**Ek best plan naksha hai: har zabardasti wala plan uske padosi cuts ke beech rehta hai.**
