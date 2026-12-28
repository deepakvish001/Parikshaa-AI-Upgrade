## Samasya

**Kernel ki jagah column aur row ka sabse paas wala guna rakho, batao kitna farq hai, aur use image par khiskao.**

```text
Input     Output
1         yes 0.000000
2 2 3 3   5.000000 10.000000
1 2       12.000000 5.000000
2 4
1 0 2
0 1 1
3 1 0
```

Har row `1 2` ka multiple hai, isliye kuch nahi khota, error 0 hai aur pehli jagah 5 deti hai.

## Samasya samjho

- Pure kernel ki saari rows ek hi direction mein hoti hain.
- Sabse paas wali copy khiskaayi jaati hai, diya hua kernel nahi.
- Kernel flip nahi hota.

> **Note:** Gol soft blur pure hota hai, plus ka nishaan aur tirchhi line nahi. Isliye phone blur jaldi karta hai par tirchhi lines ko dheere sharpen karta hai.

## Hal tak pahuncho

### Example 1: seedha diagonal kernel

Kernel `5 0` aur uske neeche `0 2` lo. Ye do pure hisson ka sum hai jinki strengths 5 aur 2 hain. Zyada strong hissa `5 0` aur uske neeche `0 0` hai. Sirf ek 2 khota hai, isliye error 2 hai. Image `1 1` aur uske neeche `1 1` par copy 5 deti hai aur kernel 7 deta.

**Kyun ye example?** Isse dikhta hai ki copy aur error ek hi split se aate hain.

### Brute force

Poori copy banao aur har patch se guna karo. 101 by 81 kernel aur 44,000 jagahon par ye lagbhag 360 million guna hain.

### Optimal

Singular value decomposition kernel ko pure hisson mein likhta hai, sabse strong pehle. Pehla hissa sabse paas wali pure copy hai, aur error baaki saari strengths ke squares ke sum ka root hai. Pehli strength column mein daal do. Column ko image par neeche khiskao, phir us result par row ko khiskao. Ab har pixel par `kh + kw` guna lagte hain, `kh · kw` nahi.

## Code likho

Input padho, `two_strokes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(kh kw min(kh, kw) + H W (kh + kw)) hai aur extra space O(H W) hai.

Aam galti: Error ko total minus pehli strength se nikaalna. Pure kernel mein do bade barabar numbers ghatte hain, aur rounding ke bache hisse ka root 0 nahi hota.

**Rank one matlab do saste passes; baaki strengths batati hain ki kya khoya.**
