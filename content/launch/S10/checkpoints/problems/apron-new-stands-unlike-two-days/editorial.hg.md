## Samasya

**Wo naye parking plans gino jisme kisi aircraft ko pichhle do dino ka stand na mile.**

```text
Input     Output
4         4
1 2 3 4
2 1 4 3
```

Sample 1 me aircraft 1 aur 2 ko stands 3 aur 4 lene honge, aur aircraft 3 aur 4 ko stands 1 aur 2. Har jode ke 2 tareeke hain, to 4 plans.

## Samasya samjho

- Har aircraft ek ya do stands forbid karta hai, aur har stand ek ya do aircraft ke liye forbidden hai.
- Jawab modulo `998244353` hai.
- Ek aircraft ho to jawab 0 hai.

> **Note:** `y` aur `z` permutations hain, isi se forbidden pairs itne simple rehte hain.

## Hal tak pahuncho

### Example 1: teen aircraft jo kabhi hile hi nahi

Maan lo teeno aircraft dono din apne stand par the. Forbidden pairs teen alag edges hain, to r = 1, 3, 3, 1. Sum 6 - 3·2 + 3·1 - 1 = 2, yaani wo do plans jisme sab aircraft hilte hain.

**Kyun ye example?** Dohraya hua stand ek forbidden pair hai, do nahi.

### Brute force

Saare `n!` plans try karo aur har ek check karo. 12 aircraft par hi 479 million plans hain.

### Optimal

Inclusion-exclusion se jawab `k` par `(-1)^k r_k (n-k)!` ka sum hai, jahan `r_k` `k` forbidden pairs chunne ke tareeke ginta hai, bina kisi aircraft ya stand ko do baar liye. Aircraft aur stands ke graph me har point ki degree ek ya do hai, to wo akeli edges aur even cycles me tootta hai. `2L` edges ka cycle (L kam se kam 2) `k` pairs ke `C(2L-k, k) + C(2L-k-1, k-1)` picks deta hai. Akeli edge 1 aur 1 deti hai. Cycles dhoondhne ke liye `i` se us aircraft par jao jiska purana stand `y_i` tha, phir lists ko knapsack ki tarah jodo. Kul kaam O(n²) hai.

## Code likho

Input padho, `todayPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:apron-new-stands-unlike-two-da-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: Akeli edge par cycle formula lagana, ya cycle par path formula lagana.

**"Inn jagahon par nahi" ke liye k rules todne ke tareeke gino aur sign badalte jao.**
