## Samasya

**s se t tak theek K lane ki aisi walks gino jo abhi chali lane se wapas nahi jaatin, modulo 10^9 + 7.**

```text
Input        Output
4 4 1 1 21   2
1 2
2 3
3 1
3 4
```

Latakta hua dweep dead end hai, to sirf triangle ke do chakkar bachte hain.

## Samasya samjho

- Sirf turant wapas jaana mana hai; baad me wahi lane dobara chalna theek hai.
- `K`, 0 bhi ho sakta hai aur 10^18 jitna bada bhi.
- 435 tak lane yaani 870 directed lane.

> **Note:** Har directed lane ko state banana theory me chalta hai, par 870 size ki matrix ki power bahut mehngi hai.

## Hal tak pahuncho

### Example 1: chaar dweep ka ring

Ring 1-2-3-4 par bina mude tour ek hi disha me chalta hai. Dweep 1 se 6 hisson me dono dishaayein dweep 3 par khatam hoti hain. To 1 se 3 ki ginti 2 hai, aur 1 se 1 ki 0.

**Kyun ye example?** Isse dikhta hai ki wapas jaana mana karne se jawab bahut badal jaata hai, kyunki ring par aam walks bahut hoti hain.

### Brute force

Pichhla dweep yaad rakh kar ek-ek hissa aage badho. K jab 10^18 ke paas ho to ye kabhi khatam nahi hota.

### Optimal

W(k) ko k lane ki sahi walks ki ginti maano. k-1 lane ki har sahi walk ke aage ek lane jodo: ye A guna W(k-1) hai. Kuch nateeje turant wapas mudte hain. Pehli do lane hatao to k-2 lane ki sahi walk bachti hai, kisi dweep v se. Uchhaal v ki kisi bhi lane se ho sakta tha, sirf us ek ko chhod kar jis par walk aage jaati hai, to deg(v) - 1 galat chunav. Isliye W(k) = A W(k-1) - (D - I) W(k-2). k = 2 par aage kuch nahi, to D ghatao. Ab aakhri do vectors saath rakho aur 2n x 2n matrix ki power repeated squaring se nikaalo.

## Code likho

Input padho, `countCruises` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:island-cruise-that-never-turns-run]]

Time complexity O((2n)^3 · log K) hai aur extra space O(n^2) hai.

Aam galti: k = 2 par bhi D - I lagana, ya har k par D.

**Galat walks ko chhoti sahi walk se gino, to state dweepon jitni hi chhoti rehti hai.**
