## Samasya

**`L` feet ko `m` feet tak ke tukdon me aise baanto ki prices ka sum minus har kaat ke `c` sabse bada ho.**

```text
Input   Output
5 3 2   14
2 7 9
```

2 aur 3 feet ke tukde 16 me bikte hain aur ek kaat 2 rupaye ki hai, to 14 bachte hain. Zyada tukde matlab zyada kaat.

## Samasya samjho

- Tukdon me poori ladi lagni chahiye.
- `t` tukdon me `t - 1` kaat lagti hain.
- Chhote tukde majboori ho to jawab negative ho sakta hai.

> **Note:** Jab `m`, `L` se chhota ho to kam se kam ek kaat se bach nahi sakte.

## Hal tak pahuncho

### Example 1: 4 feet, 2 feet tak ke tukde, fee 3

Prices 5 aur 9 hain. Ek foot 5 deta hai. Do feet poore 9, ya 5 - 3 + 5 = 7, to 9. Teen feet 5 - 3 + 9 = 11 ya 9 - 3 + 5 = 11. Chaar feet 5 - 3 + 11 = 13 ya 9 - 3 + 9 = 15, to jawab 15.

**Kyun ye example?** 2 feet ke do tukde sirf ek kaat dete hain, jo baaki sab tareekon se behtar hai.

### Brute force

Left se right tukde chunne ka har tareeka try karo. 3000 feet ki ladi ke 10^100 se bhi zyada tareeke hain.

### Optimal

Pehla tukda kisi length `k` ka hai. Agar `k` poori ladi hai to paisa `price[k]` hai. Warna `price[k]`, minus ek kaat, plus bache `len - k` feet ka best. 1 se shuru karke har length ka `best` nikaalo aur har baar sabse badi choice lo. `top` ko bahut chhoti value se shuru karo, kyunki saari choices negative ho sakti hain.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:marigold-string-with-snip-fee-run]]

Time complexity O(L · m) hai aur extra space O(L) hai.

Aam galti: bina fee ke best cut dhundh kar baad me kaat ghatana. Kam tukdon wala cut behtar ho sakta hai.

**Har kaat ka kharch choice ke andar lagta hai, baad me nahi.**
