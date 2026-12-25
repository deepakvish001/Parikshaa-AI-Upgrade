## Samasya

**`d` naam wale posts ke saath `k` students ke clubs gino, modulo `1000000007`.**

```text
Input   Output
5 4 2   60
```

Posts 5 × 4 = 20 tareekon se bharte hain. 2 saade members bache 3 students me se, 3 tareekon se. To 20 × 3 = 60.

## Samasya samjho

- Saare posts alag hain, isliye kis ke paas kaunsa post hai, ye mayne rakhta hai.
- Saade members sirf ek group hain, isliye unka kram mayne nahi rakhta.
- `C(a, b)` ka matlab hai `a` cheezon me se `b` chunne ke tareeke, jab kram mayne nahi rakhta.

> **Note:** Agar `k`, `n` se bada hai to jawab 0 hai.

## Hal tak pahuncho

### Example 1: chaar students, ek post

4 students lo, 3 ka club, 1 post. Post 4 me se kisi ko bhi mil sakta hai. 2 saade members bache 3 me se chunte hain, yaani 3 groups. To 12 clubs hain.

**Kyun ye example?** Isme ek hissa kram dekhta hai aur doosra nahi, to dono tarah ki ginti dikhti hai.

### Brute force

Post walon ka har choice aur saade members ka har group likho. 2000 students par clubs ki ginti me sainkdon digits hote hain, list banana namumkin hai.

### Optimal

Posts ek ek karke bharo: `n`, phir `n − 1`, `n − d + 1` tak. Phir bache `n − d` me se `k − d` students chuno. Ye number Pascal niyam deta hai: aakhri student ko ya to chhodo, `C(i−1, j)`, ya lo, `C(i−1, j−1)`. Triangle ki ek row kaafi hai agar use daayein se baayein update karo. Har club ek baar banta hai, isliye dono ginti multiply karo.

## Code likho

Input padho, `countClubs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-school-club-posts-and-me-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: posts ko saada group maan lena, ya saade members ko kram dena.

**Pehle poochho: do logon ko adla badli karne se naya nateeja banta hai kya?**
