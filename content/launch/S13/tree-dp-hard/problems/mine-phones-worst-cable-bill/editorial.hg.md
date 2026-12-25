## Samasya

**Theek 2m chambers aise chuno ki unki keemat minus sabse lambi pairing jitni ho sake utni badi ho.**

```text
Input       Output
5 1         13
4 9 7 8 1
1 3
1 2
2 4
3 1
```

Chambers 2 aur 4 ki keemat 17 hai aur wo 4 metre door hain, to profit 13 hai. Koi aur do chambers isse behtar nahi.

## Samasya samjho

- Jodiyan contractor chunta hai, isliye bill **sabse badi** total hai, sabse chhoti nahi.
- Theek 2m phones lagte hain, chahe nuksaan ho.

> **Note:** Jodiyan jaanne ki zaroorat kabhi nahi, sirf total chahiye.

## Hal tak pahuncho

### Example 1: teen neeche, ek upar

Maano m = 2, aur 7 metre ki tunnel ke neeche 3 phones hain aur upar 1. Upar sirf ek phone hai, to zyada se zyada 1 cable guzarti hai, aur tunnel ka kharch 7 hai. 2 neeche aur 2 upar hon to 2 cables guzarti hain aur kharch 14 hai.

**Kyun ye example?** Isse dikhta hai ki neeche zyada phones hone par bill chhota bhi ho sakta hai.

### Brute force

Har set aur har pairing aazmao. 30 chambers me 10 phones ke hi 30 million sets hain, to 30000 ke liye ye bekaar hai.

### Optimal

Tunnel ke neeche x phones hon to usme se zyada se zyada min(x, 2m - x) cables guzarti hain. Contractor ye had sab tunnels me ek saath paata hai: kisi ek chamber ke aas-paas ke har hisse me m se zyada phones nahi hote, aur wo alag hisson ke phones jod sakta hai, to har cable us chamber se guzarti hai. Isliye `dp[v][x]` rakho, v ke neeche x phones ka best value. Upar jaate waqt `w · min(x, 2m - x)` ghatao, phir child ki table parent se jodo. Loop sirf un gintiyon par chalao jo dono hisson me ho sakti hain. Tab saare joins milkar O(n · m) lete hain, O(n · m^2) nahi.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mine-phones-worst-cable-bill-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: har chamber ko 2m + 1 gintiyon ki poori table dena. Jawab sahi aata hai, par time m guna ho jaata hai.

**Pairing ko har edge ki ginti me badlo, aur ginti ko har hisse ke size se baandho.**
