## Samasya

**Poles ke ek stretch ke liye ek transformer se unke saare gharon tak sabse kam total taar nikalo, jabki gharon ki ginti badalti hai.**

```text
Input         Output
5 3           35
1 3 6 10 15   7
2 1 4 1 2
2 1 5
1 3 0
2 2 4
```

Stretch 1 se 5 me 10 ghar hain. Left se gina 5-wan ghar pole 3 par, position 6 par hai, aur wahan khade hone par 35 lagta hai.

## Samasya samjho

- Har ghar alag gina jaata hai, to zyada ghar wala pole zyada kheenchta hai.
- Transformer kahin bhi lag sakta hai, sirf pole par nahi.
- 0 ghar wala pole kuch nahi badalta.

> **Note:** Sabse achha pole sirf poles ke kram aur gharon ki ginti se tay hota hai. Distances sirf cost tay karte hain.

## Hal tak pahuncho

### Example 1: teen poles

Poles 0, 5 aur 20 par lo jin par 1, 3 aur 2 ghar hain. Position 0 par taar 55 hai. Right ki taraf har metre 5 gharon ko fayda aur 1 ko nuksaan deta hai, position 5 tak, jahan cost 35 hai. Uske aage 2 gharon ko fayda aur 4 ko nuksaan hai.

**Kyun ye example?** Isse turning point dikhta hai: jab tak aadhe se kam ghar peeche hain, cost girti rehti hai.

### Brute force

Stretch ke har pole par rakh kar saare distances jodo. Poore stretch ke ek sawaal me 30000 guna 30000 steps lagte hain.

### Optimal

Ek metre right jaane par cost (peeche ke ghar) minus (aage ke ghar) se badalti hai. To sabse achhi jagah wo pehla pole hai jahan tak ke ghar stretch ke aadhe, upar round karke, ho jaayein. `w` ka ek tree aur `w · x` ka ek tree rakho. Target me `l` se pehle ke ghar jod kar pehle tree me us pole `p` tak utro. Left hisse ki cost `x[p] · W - M` aur right ki `M - x[p] · W` hai, jahan `W` aur `M` range sums hain.

## Code likho

Input padho, `wireNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-transformer-least-wire-roa-run]]

Time complexity O(n + q · log n) hai aur extra space O(n) hai.

Aam galti: average position lena. Ek door wala pole average ko kheench leta hai, par taar median par sabse kam hota hai.

**Weighted distances ka sum weighted median par sabse kam hota hai.**
