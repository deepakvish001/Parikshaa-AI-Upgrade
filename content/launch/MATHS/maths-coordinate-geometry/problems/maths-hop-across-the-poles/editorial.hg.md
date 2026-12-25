## Samasya

**Batao ki saare khambhon par k rounds ke baad Kabir kahan khada hai.**

```text
Input     Output
4 3 1 1   13 13
2 0
3 1
0 2
1 3
```

Ek round (1, 1) ko (5, 5) par le jaata hai. Chaar khambhon par wahi shift (4, 4) dohrata hai, to teen rounds (13, 13) par khatam hote hain.

## Samasya samjho

- `(a, b)` ke upar chhalang `(x, y)` ko `(2a - x, 2b - y)` bhejti hai, kyunki `(a, b)` midpoint hai.
- Har round me khambhe usi kram me aate hain.
- Jawab 2·10^11 ke aas-paas ja sakta hai, to 64-bit integers lo.

> **Note:** k 10^9 tak hai, to round by round chhalang lagana namumkin hai.

## Hal tak pahuncho

### Example 1: do khambhe, phir ek aur start

Khambhe (1, 0) aur (4, 0), start (0, 0). Pehli chhalang (2, 0), doosri (6, 0): shift 6 = 2·(4 - 1). Ab (10, 0) se shuru karo: (-8, 0), phir (16, 0), phir se +6.

**Kyun ye example?** Isse dikhta hai ki shift start ki jagah par nirbhar nahi karta.

### Brute force

Saari n·k chhalang karo. Ye 5·10^13 chhalang tak ho sakti hain.

### Optimal

P ke upar aur phir Q ke upar chhalang lagao: `z` pehle `2P - z` banta hai, phir `2Q - (2P - z) = z + 2(Q - P)`, yaani sirf shift. To even `n` par round shifts ka jod hai, har start se ek jaisa: ek round karo, `(u, v)` lo, aur jawab `x + k(u - x)`, `y + k(v - y)` do. Odd `n` par ek reflection bachta hai, to round `z → S - z` hai, `S` tay hai. Ise do baar karo to `S - (S - z) = z`: odd `k` par jawab `(u, v)`, even `k` par start.

## Code likho

Input padho, `finalSpot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hop-across-the-poles-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki har round pichhle ko ulta kar deta hai, jo sirf odd n par sach hai.

**Do reflections se shift banta hai; parity dekho.**
