## Samasya

**Wo pehle circles gino jinse Asha har circle ko safe bana sakti hai.**

```text
Input     Output
5         3
1 2 3 3
```

Circle 3 par do kinaare wale circles hain, 4 aur 5. Agar Asha 1 ya 2 se shuru kare, to Bharat 3 leta hai aur dono kinaaron ko khatra hai. Wo ek hi bacha paati hai. 3, 4 aur 5 se shuru karne par ye ruk jaata hai, to jawab 3 hai.

## Samasya samjho

- Asha ko har circle par ya uske bagal me safed pyaada chahiye.
- `p_i < i` hai, to `n` se `2` tak neeche aane par children parents se pehle aate hain.
- Ek extra safed pyaada Asha ko kabhi nuksaan nahi deta.

> **Note:** Board ant me bhar jaata hai, par faisla un circles ke khatre se hota hai jo abhi safe nahi.

## Hal tak pahuncho

### Example 1: ek line me paanch circles

Asha 2 se shuru karti hai. Circle 1, 2 aur 3 safe hain. Bacha 3-4-5, jisme 4 aur 5 safe nahi. Wo 4 ko 5 ke saath pair karti hai, aur circle 3 akela reh sakta hai. Bharat 4 ya 5 me se ek le, to wo doosra leti hai, aur dono safe hain.

**Kyun ye example?** Isse dikhta hai ki pehle pyaade ke neighbour ko partner nahi chahiye.

### Brute force

Chaalon ka har kram try karo aur boards yaad rakho. Boards karib 3^n hain, sirf 10 circles ke liye theek.

### Optimal

Pehla pyaada v par rakho aur v ko hatao. Agar hisse ke har circle ka bagal me partner hai (v ka neighbour akela reh sakta hai), to Asha usi pair me jawab dekar jeetti hai. Pairing zaroori bhi hai: Bharat kisi aise kinaare ke bagal me khele jo safe nahi, to Asha ko wahi kinaara lena padta hai, to ye pair tay hai; ise hatao aur dohrao, jab tak ek circle par do kinaare na latkein aur wo haar jaaye. To neeche se upar har hissa full, short (sirf top akela) ya broken hai. Jis top ka koi short child nahi wo short, ek ho to full, do ho to broken; broken child use bhi broken karta hai. States pehle neeche ke liye nikaalo, phir parent se hokar upar ke liye. Circle v jeetta hai agar uske aas paas koi hissa broken nahi.

## Code likho

Input padho, `firstCircles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-pawn-near-every-circle-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf do kinaaron wala circle dhoondhna. Majboori ke jawabon ki lambi chain aisa circle baad me bana sakti hai.

**Tree par majboori ke jawab leaves se pairing banate hain, aur rerooting har pehli chaal test karta hai.**
