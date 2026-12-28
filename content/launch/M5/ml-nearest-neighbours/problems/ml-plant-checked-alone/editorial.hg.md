## Samasya

**Us program ko theek karo jo paudhe ka naam sabse paas ke record se rakhta hai, taaki doosre paudhe jawab na badlein.**

```text
Input     Output
2         1 0.509902
4 2 1     2 0.600000
100 2 0   1 0.800000
300 2 1
100 6 2
300 6 3
290 3
4 2 2
100 2 0
300 2 1
100 6 2
300 6 3
160 6
220 2
```

Paudha (290, 3) akela hai. Bigda program use (0, 0) bana deta hai aur naam 0 deta hai; records se naapo to wo record 1 se 0.509902 door hai.

## Samasya samjho

- Spread records ka hota hai, check hone wale paudhon ka nahi.
- Jo naap saare records mein ek jaisa hai wo chhod diya jaata hai.
- Distance standard deviations ginti hai, isliye uski koi unit nahi.

> **Note:** Yahi galti asli systems mein aam hai: bade batch par test theek lagta hai, aur user ki pehli akeli request galat ho jaati hai.

## Hal tak pahuncho

### Example 1: sirf height

Records 10 (naam 1), 20 (naam 2) aur 60 (naam 3), akela paudha 55. Mean 30 hai aur spread √(1400/3) = 21.602469. Paudha record 60 se 5/21.602469 = 0.231455 door hai: naam 3. Bigda program paudhe ko 0 par, yaani mean par, rakhta hai aur naam 2 deta hai.

**Kyun ye example?** Ek hi number se dikh jaata hai ki paudha records ke beech mein khisak gaya.

### Brute force

Loop mein har paudhe ko har record se milao. Sahi hai, par chaar naap wale das lakh pairs plain Python mein kai seconds lete hain.

### Optimal

Ek akele paudhe ko purane program mein chalao: uska mean wo khud hai aur spread 0, isliye uska kuch nahi bachta. Ilaaj ye hai ki mean aur spread ek baar records se nikaalo aur dono tables par lagao. Uske baad ka sab waisa hi reh sakta hai.

## Code likho

Input padho, `name_plants` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n d) hai aur extra space O(m n) hai.

Aam galti: Scale karne se pehle records aur paudhon ko jod dena. Barabari jaisa lagta hai, par ek paudhe ka jawab tab bhi uske saathiyon par tika hai.

**Sabke liye ek hi scale, jo training rows se bani ho.**
