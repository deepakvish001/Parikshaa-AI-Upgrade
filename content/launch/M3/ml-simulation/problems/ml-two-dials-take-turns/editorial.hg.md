## Samasya

**Ek baar mein ek dial badalkar joint normal distribution mein ghoomo, aur settings ka mean aur covariance batao.**

```text
Input     Output
1         0.62500000 -0.06250000
2 1 2 0   0.14062500 0.21093750
0 0       0.21093750 0.31640625
4 2
2 4
9 2
4 2
1 -1
```

Dial 0 ka mean -(2 × 2) / 4 = -1 aur deviation 1 / √4 = 0.5 hai, isliye 4 use 1 par le jaata hai. Dial 1 ka mean -0.5 hai aur wo 0.5 par rukta hai.

## Samasya samjho

- Kisi dial ki apni purani value uski nayi value par koi asar nahi daalti.
- Dial ki deviation har round mein wahi rehti hai; sirf mean khisakta hai.
- `skip` poore rounds chhodta hai, saare robots ke liye.

> **Note:** Baaki dials fix hon to ek dial ka phailaav kabhi us phailaav se zyada nahi hota jo unke anjaan hone par hota hai.

## Hal tak pahuncho

### Example 1: do dials, ek round

mu = (1, 1), L ki rows (1, 0.5) aur (0.5, 1), aur shuruaat (0, 3) lo. Dial 0 ka mean 1 - 0.5 × 2 = 0 hai. z = 1 se wo 1 par rukta hai. Ab dial 0 theek apne mu par hai, isliye dial 1 ka mean 1 hai, aur z = -1 use 0 par rakhta hai.

**Kyun ye example?** Isme dikhta hai ki dial 1 naye 1 ko leta hai, purane 0 ko nahi.

### Brute force

Robot ke baad robot, dial ke baad dial jao aur linear term ko loop se jodo. Ye sahi hai, par iska samay arrays ki jagah Python mein jaata hai.

### Optimal

Baaki saare dials fix rakho. Tab exponent -L[j, j] / 2 guna dial `j` ki apne mean se doori ka square hai, plus ek constant. Isse variance 1 / L[j, j] aur `L` ki row se khincha hua mean milta hai. `mu` se doori mein kaam karo, aur har row ka khinchaav ek hi baar taiyaar karo. Har round mein saare robots ke liye column ke baad column badlo. Tab agla column apne aap nayi values dekhta hai.

## Code likho

Input padho, `turn_dials` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T c d^2) hai aur extra space O(T c d) hai.

Aam galti: Poora round purani settings se nikaalna. Numbers theek lagte hain, par wo ek alag covariance par jaakar tikte hain.

**Ek baar mein ek coordinate, hamesha sabse naye padosiyon se.**
