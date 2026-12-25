## Samasya

**Us player ka jersey batao jo a aur b dono ki chains me sabse neeche hai, ya number gayab ho to -1 print karo.**

```text
Input    Output
6 18 7   45
10 2 3
45 4 5
33 6 0
18 0 0
7 0 0
99 0 0
```

Jersey 18 aur 7 seedha jersey 45 ke neeche hain. Unki chains 18, 45, 10 aur 7, 45, 10 hain, aur sabse neeche wala saajha player 45 pehnta hai.

## Samasya samjho

- Chart ek tree hai, to do players me player 1 to hamesha saajha hota hai.
- Jawab -1 tabhi hai jab koi number gayab ho.
- `a` aur `b` barabar hon to jawab wahi player hai, agar number maujood ho.

> **Note:** Ek number mil jaane se doosre ke baare me kuch saabit nahi hota, to pehle match par rukna galat hai.

## Hal tak pahuncho

### Example 1: ek gayab saathi

Top 5 lo, left me 6 aur right me 4, aur 6 aur 9 pucho. 6 ki report 1 hai, 4 ki 0, aur 5 dono ko jodkar 1 banata hai. Koi report 3 tak nahi pahunchti, to jawab -1 hai.

**Kyun ye example?** Lagta hai ki 6 lautana chahiye, par 9 chart me hai hi nahi.

### Brute force

Har player ke neeche dono numbers dhoondo. 40000 players ki ek lambi chain par ye karib 800 million steps hain.

### Optimal

Players ko upar se neeche list karo, phir list ulti padho taaki juniors apne mentor se pehle aayein. Har report dono juniors ki reports aur apne flags ka OR hai. 3 wali pehli report sabse neeche wale common player ki hai. Koi 3 tak na pahunche to number gayab tha.

## Code likho

Input padho, `commonMentor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-cricket-lowest-common-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ek number milte hi player lauta dena, ya 40000 ki chain par recursion lagana.

**Har subtree se pucho ki usme kya hai; pehle match se andaaza mat lagao.**
