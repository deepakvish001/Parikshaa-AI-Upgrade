## Samasya

**Aisi attention nikaalo jiske weights ek softmax map minus factor guna doosra map hain, phir har head ko alag normalise karo.**

```text
Input         Output
1             0.424263 -0.565685
2 1 1 2 0.5   0.513083 -0.486563
0 0 0 0
0 0
0 2
0 0
0 1
3 -4
9 0
```

Token 0 ko (1.5, -2) milta hai, jiska root mean square 1.767767 hai, isliye scale karke uska aadha (0.424263, -0.565685) hai.

## Samasya samjho

- Har map apna poora softmax hai aur uska sum 1 hai; unka farq negative ho sakta hai.
- Factor ek head ka hota hai, start value sabki ek hi hai.
- Normalise karne wala kadam ek token ke ek head ke sirf `e` numbers dekhta hai.

> **Note:** Factor 1 se upar ya 0 se neeche ho sakta hai. Kuch bhi clip nahi hota.

## Hal tak pahuncho

### Example 1: teen words aur barabar shor

Map 1 (0.5, 0.3, 0.2) hai, map 2 (0.1, 0.5, 0.4) hai aur factor 0.5 hai. Farq (0.45, 0.05, 0) hai. Pehle word ke paas map 1 ka aadha tha. Ab bache hue 0.5 mein se uske paas 0.45 hai, yaani 90 percent.

**Kyun ye example?** Dikhta hai ki jo words dono maps ko pasand hain wo lagbhag gayab ho jaate hain, aur jo sirf map 1 ko pasand hai wo rehta hai.

### Brute force

Tokens, heads, maps aur sune hue words par loop chalao. 500 tokens aur 4 heads par ye lagbhag ek million scores hain, har ek mein 4 products: sahi, par plain Python mein dheema.

### Optimal

`(n, H, 2, d)` mein reshape karo, to ek `einsum` se `(H, 2, n, n)` shape ke scores mil jaate hain. Aage ke tokens ko minus infinity do, har row ka maximum ghatao, `exp` lo aur sum se divide karo. Har head ka ek factor nikaalo, ghatao, aur values se multiply karo. Phir squares ka mean sirf aakhri axis par lo.

## Code likho

Input padho, `difference_attention` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · H · (d + e)) hai aur extra space O(n^2 · H) hai.

Aam galti: Scores ko ghata kar ek softmax lena. Usse sirf positive weights milte hain, isliye shor chhota hota hai par kabhi katta nahi.

**Bane hue maps ghatao, scores nahi, aur har head ko apna factor aur apna size do.**
