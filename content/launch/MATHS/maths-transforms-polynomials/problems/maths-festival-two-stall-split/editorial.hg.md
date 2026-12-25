## Samasya

**Har items ke set ke liye, dono stall ke beech saare fair baantne ke tareeke jodo.**

```text
Input     Output
2 1       5 16 22 32
1 2 3 4
5 6 7 8
```

Items {0, 1} ke saath fair baantne me har stall ko ek item milta hai: 2 guna 7 plus 3 guna 6, yaani 32.

## Samasya samjho

- Set ek number hai, aur uske bits batate hain ki kaunse items andar hain.
- `s` ka har item ek stall ko jata hai, to dono sets me kuch common nahi.
- Baantna fair hai ya nahi, ye sirf size tay karte hain.

> **Note:** `a[0]` aur `b[0]` khali stall ke tareeke hain, aur wo hamesha 1 nahi hote.

## Hal tak pahuncho

### Example 1: teen items, barabar ke size

k = 3, d = 1 aur s = 7 lo. Size (1, 2) ya (2, 1) ho sakte hain, kyunki (0, 3) me farak 3 hai. To size 1 ya 2 wale chhe sets `t` ke liye `a[t] * b[7 - t]` jodte hain.

**Kyun ye example?** Isse dikhta hai ki niyam size ke hisaab se poore groups hatata hai, akele sets nahi.

### Brute force

Har `s` ke liye uske andar ke saare `t` try karo. Sirf subsets par chalo to 3^15 steps tak, aur har number scan karo to 4^15, yaani karib ek billion.

### Optimal

Har set size ki ek table banao aur har table ka subset sum lo. Do summed tables ka product `s` ke andar ke saare joday milata hai, overlap wale bhi. Sums wapas kholne par wahi joday bachte hain jinka union theek `s` hai. Agar dono size jodkar `s` ka size banta hai, to union me overlap nahi ho sakta. Isliye table `i` aur `j` ka product table `i + j` me jodo, sirf jab `|i - j| ≤ d`.

## Code likho

Input padho, `fairSplit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-festival-two-stall-split-run]]

Time complexity O(2^k · k^2) hai aur extra space O(2^k · k) hai.

Aam galti: absolute value bhoolna, jisse ek stall ko doosre se bahut zyada items mil sakte hain.

**Size sirf disjoint sets me judte hain, isliye size ko ek extra dimension rakho.**
