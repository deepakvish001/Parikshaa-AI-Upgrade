## Samasya

**Sigmoid neuron ke weights aur bias ko gradient descent ke ek step se hilao aur step se pehle ka loss batao.**

```text
Input             Output
1                 0.250000 0.000000 1.000000 -2.000000
2 2 4.000 0.000
0.000 0.000
2.000 0.000 1
0.000 4.000 0
```

Dono rows p = 0.5 deti hain. Unke numbers -0.125 aur 0.125 hain, isliye bias wahin rehta hai; weights ke slopes -0.25 aur 0.5 hain, aur unka 4 guna ghataya jaata hai.

## Samasya samjho

- `lr` slopes ko guna karta hai, loss ko nahi.
- Loss purane weights ka hai.
- Mean rows par hai, columns par kabhi nahi.

> **Note:** Jab p lagbhag 0 ya 1 ho, to kadi p(1 - p) lagbhag 0 hoti hai. Jo neuron pakka hai par galat, wo tab mushkil se seekhta hai.

## Hal tak pahuncho

### Example 1: akeli ek row

x = 3, y = 0, w = 0, b = 0, lr = 2. Tab p = 0.5 aur loss 0.25. Row ka number 2 guna 0.5 guna 0.25 = 0.25 hai. w ka slope 0.75 aur b ka 0.25, isliye w -1.5 aur b -0.5 ho jaata hai.

**Kyun ye example?** Ek row aasaan numbers ke saath chain ki saari kadiyan dikha deti hai.

### Brute force

Har row aur har weight ke liye kadiyan guna karo aur jodo. Sahi hai, par badi table par Python ke do nested loops dheeme hain.

### Optimal

Kadiyan $2(p - y)$, $p(1 - p)$ aur $1/n$ ek row ke saare weights ke liye same hain, isliye har row ke liye ek hi baar nikalo. Unka jod `b` ka slope hai. Weight j ka slope `X` ka column j guna ye numbers hai, isliye `X` transpose guna ye vector saare slopes de deta hai.

## Code likho

Input padho, `nudge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d) hai aur extra space O(n + d) hai.

Aam galti: Pehle `w` badalna aur phir usi se `b` ka slope lena. Dono slopes usi ek purane point ke hain.

**Har row ka ek number poori galti peeche le jaata hai; inputs use bas baant dete hain.**
