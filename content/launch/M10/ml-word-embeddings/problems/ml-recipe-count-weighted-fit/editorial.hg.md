## Samasya

**Fit ki teen galtiyan dhoondho, taaki weights par cap ho, saare gradients ek hi pal ke hon, aur history badhti rahe.**

```text
Input               Output
1                   0.500000 0.041822
1 1 1 1 4 0.5 0.5   0.646447
1                   -0.353553
1                   0.646447
0                   -0.353553
1
0
```

Miss 1 hai aur weight 0.5, isliye har gradient 2 · 0.5 · 1 = 1 hai. History 1 + 1 = 2 hai aur move 0.5 / √2 = 0.353553.

## Samasya samjho

- Loss gine hue cells ka sum hai, mean nahi.
- `W`, `b`, `U` aur `c`, har ek ki apne shape ki history table hai.
- Khaali row ya column ka gradient 0 hai aur wo wahin rehta hai.

> **Note:** Site ki har shikayat ek galti batati hai: cap nahi, purani aur nayi values ka mel, bhoolne wali history. Ek ek karke jaanchna program ko das baar padhne se tez hai.

## Hal tak pahuncho

### Example 1: do baar hilta ek number

Gradients 3 aur phir 4 lo, rate 0.5. History 1 + 9 = 10 aur 10 + 16 = 26 hai, isliye moves 1.5 / √10 = 0.474 aur 2 / √26 = 0.392 hain. Bhoolne wali history doosre step mein 17 rakhti hai aur 0.485 hilti hai.

**Kyun ye example?** Gradient badha par step chhota hua; ye sirf judne wali history karti hai.

### Brute force

Har step mein saare cells aur $d$ par loop chalao. 40,000 cells, 8 numbers aur 20 steps par ye 6.4 million visits hain, har ek mein kai operations: plain Python mein kai seconds.

### Optimal

Logs aur weights ki table ek baar banao, cap ke liye `np.minimum(X / top, 1.0)` aur khaali cells mein 0. Har step mein matrix $P = 2 F \odot (\text{miss})$ banao. Phir gradients hain $P U$, $P$ ke row sums, $P^\top W$ aur $P$ ke column sums. Pehle chaaron nikaalo, tables baad mein hilao.

## Code likho

Input padho, `fit_counts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · R · C · d) hai aur extra space O(R · C) hai.

Aam galti: `W` ko jagah par badal dena aur phir usi se `U` ka gradient lena. Program phir bhi seekhta hai, isliye kisi ko pata nahi chalta; bas numbers bataye gaye step ke nahi hote.

**Fit thoda sa galat ho to har value se poocho ki wo kis pal ki hai.**
