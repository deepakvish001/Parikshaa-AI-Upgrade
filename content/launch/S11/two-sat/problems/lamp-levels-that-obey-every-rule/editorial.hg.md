## Samasya

**Har lamp ko 1 se K tak level do taaki saare sum, difference aur "or" rules sahi rahein.**

```text
Input       Output
3 3 3       1 2 3
1 1 2 3 0
2 2 3 5 0
3 3 1 2 0
```

Do sum rules lamp 1 ko 1 aur lamp 2 ko 2 par majboor karte hain, aur phir lamp 3 ka level 3 hai.

## Samasya samjho

- Har rule theek do lamps ko chhoota hai.
- Levels chhote hain: zyada se zyada 100.
- "or" rule asli choice deta hai, to sirf bounds tight karte rehna kaafi nahi.

> **Note:** Type 4 rules na hote to kuch cases ranges tight karke ho jate. "or" rules use tod dete hain.

## Hal tak pahuncho

### Example 1: ek sum rule thresholds me

K = 4 aur L(a) + L(b) ≤ 5 lo. Agar a kam se kam 2 hai, to b zyada se zyada 3, yaani kam se kam 4 nahi. Agar a kam se kam 3, to b kam se kam 3 nahi. Agar a kam se kam 4, to b kam se kam 2 nahi. Har vaakya do booleans ke beech ek clause hai, aur sab milkar theek sum rule bante hain.

**Kyun ye example?** Isse dikhta hai ki ek numeric rule bas K chhote "dono nahi" vaakya hain.

### Brute force

Saari K^n level lists try karo. 200 lamps ke saath ye ho hi nahi sakta.

### Optimal

Har lamp aur 2 se K tak har v ke liye ek boolean banao: "level kam se kam v". v + 1 se v tak arrow jodo. "Kam se kam 1" hamesha true hai aur "kam se kam K + 1" hamesha false, inhe constants ki tarah sambhalo. Sum ceiling x ke liye: not (a ≥ v) ya not (b ≥ x − v + 1). Sum floor x: (a ≥ v + 1) ya (b ≥ x − v). Difference: not (a ≥ v) ya (b ≥ v − x). "or" rule ek hi clause hai. Lagbhag 40000 nodes aur 400000 arrows par 2-SAT solve karo, phir har level 1 plus true thresholds ki ginti hai.

## Code likho

Input padho, `lampLevels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lamp-levels-that-obey-every-ru-run]]

Time complexity O((n + m) · K) hai aur extra space O((n + m) · K) hai.

Aam galti: paas wale thresholds ke beech arrows chhod dena. Tab "kam se kam 5" true aur "kam se kam 3" false ho sakta hai.

**2-SAT me chhota integer "kam se kam v" booleans ki seedhi hai.**
