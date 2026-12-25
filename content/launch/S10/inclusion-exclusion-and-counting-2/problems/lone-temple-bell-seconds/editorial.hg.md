## Samasya

**T tak wo seconds gino jin par theek ek ghanti bajti hai.**

```text
Input   Output
3 12    4
2 3 4
```

Akeli ghantiyan 6, 4 aur 3 baar bajti hain. Pairs 2, 3 aur 1 baar milte hain, aur teeno ek baar. To ginti 13 - 2 · 6 + 3 · 1 = 4 hai.

## Samasya samjho

- Ghanti apne period ke multiples par bajti hai.
- Ghantiyon ka set apne periods ke LCM ke multiples par saath bajta hai.
- 15 ghantiyon tak sets 33000 se kam hain.

> **Note:** Periods alag hain, par ek period doosre ko divide kar sakta hai.

## Hal tak pahuncho

### Example 1: do ghantiyan, ek doosri ke andar

Periods 2 aur 4 lo, aur T = 8. Ghanti 2, seconds 2, 4, 6, 8 par bajti hai, aur ghanti 4, seconds 4, 8 par. Akeli ghantiyan 4 + 2 = 6 deti hain. Pair do baar milta hai, aur wo dono seconds do baar gine gaye the, to 2 · 2 = 4 ghatao. Jawab 2 hai: seconds 2 aur 6.

**Kyun ye example?** Ek period doosre ko divide karta hai, to pair ke liye LCM 4 chahiye, product 8 nahi.

### Brute force

Har second par jao aur bajti ghantiyan gino. T = 10^12 par ye kabhi khatam nahi hota.

### Optimal

Jis second par m ghantiyan bajti hain, wo size s ke C(m, s) sets me aata hai. Size s ko weight (-1)^(s-1) · s do. (-1)^(s-1) · s · C(m, s) ka sum m = 1 par 1 hai aur har bade m par 0. To sirf akeli ghanti wale seconds ginte hain. Har set ka LCM chhote set se banao, aur use T + 1 par rok do taaki overflow na ho. Phir weight · (T / LCM) jodo.

## Code likho

Input padho, `soloSeconds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lone-temple-bell-seconds-run]]

Time complexity O(2^k · log T) hai aur extra space O(2^k) hai.

Aam galti: single ko weight 1 aur pair ko -1 dena. Wo kam se kam ek ghanti wale seconds ginta hai, jo alag sawaal hai.

**"Theek ek" ke liye size s wale set ka weight s hota hai, sign badalte hue.**
