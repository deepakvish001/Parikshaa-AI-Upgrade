## Samasya

**n balls ke total ke asli chances nikaalo, aur barabar mean aur variance wali bell curve ki sabse badi galti.**

```text
Input   Output
2       0.500000000 0.500000000 0.022750132
1 1     1.000000000 0.707106781 0.016947427
1 1
2 1
1 1
```

0 ya 1 run wali ek ball ka mean 0.5 aur sd 0.5 hai. s = 1 par bell 1.5 par padhi jaati hai, mean se do sd upar: 0.977250. Asli chance 1 hai, isliye gap 0.022750 hai.

## Samasya samjho

- `counts` apne sum se divide hokar chances bante hain.
- Gap "zyada se zyada s" ke chances milata hai, akele totals ke nahi.
- Means jud jaate hain, aur alag alag balls ke variances bhi jud jaate hain.

> **Note:** Isiliye bahut saare samples ke average itne achhe chalte hain: hisse bell se door ho sakte hain, unka sum uske paas hota hai. Kabhi kabhi aane wale bade hisse ise dheema karte hain.

## Hal tak pahuncho

### Example 1: counts 6, 3, 1 se do balls

Ek ball: 0.6, 0.3, 0.1. Total 0: 0.36. Total 1: 2 · 0.6 · 0.3 = 0.36. Total 2: 2 · 0.6 · 0.1 + 0.09 = 0.21. Total 3: 2 · 0.3 · 0.1 = 0.06. Total 4: 0.01. Sum 1 hai.

**Kyun ye example?** List ab pehli jagah se hi girti nahi; bell ka ubhaar dikhne lagta hai.

### Brute force

Lists ko do plain loops se milao. 2000 balls aur 9 tarah ke runs par ye lagbhag 144 million steps hain.

### Optimal

List `[1]` se shuru karo, yaani koi ball nahi, aur use ek ball ki list ke saath n baar convolve karo. Running sum F deta hai. Bell ka mean n · one aur variance n · var hai. Use har s + 0.5 par padho aur sabse bada absolute farq lo.

## Code likho

Input padho, `bell_gap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · m^2) hai aur extra space O(n · m) hai.

Aam galti: Bell ko s par padhna. Isse total s ki patti aadhi kat jaati hai, aur gap bell ko nahi, is kaat ko naapta hai.

**Kaafi alag alag hisse jodo to sirf unka mean aur variance dikhta rehta hai.**
