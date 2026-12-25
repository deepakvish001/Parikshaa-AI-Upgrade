## Samasya

**Donors ke aise stretches gino jinke teen group counts x, y, z ke ratio me hon.**

```text
Input     Output
6 1 1 1   5
OABOAB
```

Ek ek ke mix me fit stretch ki length 3 ya 6 hoti hai. Length 3 ke chaaro stretches fit hain, aur poori queue bhi.

## Samasya samjho

- Mix ek ratio hai, to 2 : 4 : 6 ko 1, 2 aur 3 donors bhi poora karte hain.
- Hissa 0 ho to wo group aana hi nahi chahiye.
- Jawab lagbhag 20 billion tak ja sakta hai, to 64 bit chahiye.

> **Note:** Code me t ki zaroorat nahi: cross multiply karne se wo hat jaata hai.

## Hal tak pahuncho

### Example 1: ek zero hissa

Mix 0 : 1 : 1 aur queue A, B, O, B, A lo. O nahi aa sakta, to uske dono taraf dekho. A B wala jodi fit hai. B A bhi fit hai. Koi lamba stretch O se bachkar balanced nahi rehta, to jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki zero hissa queue ko kaat deta hai, aur sirf group O se milaane par A aur B ke baare me kuch pata nahi chalta.

### Brute force

Har start aur end try karna 200000 donors par lagbhag 20 billion checks hai.

### Optimal

Aisa group `r` chuno jiska hissa 0 nahi. Stretch me mix tab hai jab dono doosre groups `g` ke liye uske counts `c_g · w_r = c_r · w_g` maanein. Stretch ek prefix minus pehle wala prefix hai, to `c_g · w_r - c_r · w_g` dono prefixes par barabar hona chahiye. Dono maanne wale non-empty stretch me group r ka koi donor zaroor hota hai, to t positive hai. Khali prefix samet har prefix ka pair map me rakho aur pehle kitni baar dekha wo jodo.

## Code likho

Input padho, `wantedStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:donor-queue-stretches-with-wan-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: x se divide karna ya group O ko base lena, jo us hisse ke 0 hone par toot jaata hai.

**Ratio ko aise differences me badlo jo prefix ke saath judte hain, phir barabar keys gino.**
