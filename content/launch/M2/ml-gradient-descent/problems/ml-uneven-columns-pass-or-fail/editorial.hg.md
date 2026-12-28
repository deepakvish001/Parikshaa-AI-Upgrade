## Samasya

**Alag alag units wale purane paani ke samples se seekho aur naye samples ka jawab predict karo, 100 mein se kam se kam 90 sahi.**

```text
Input           Output
1               0 1 1 0
8 2 4
41000 0.010 0
40200 0.012 0
40800 0.011 0
39000 0.013 0
40900 0.030 1
40100 0.028 1
39100 0.029 1
40000 0.031 1
40950 0.009
39050 0.032
40500 0.030
39500 0.010
```

Pehla column dono groups mein lagbhag 40000 hai; sirf doosra, 0.01 ya 0.03 ke paas, faisla karta hai, isliye jawab 0 1 1 0 hain.

## Samasya samjho

- Bar har case par alag se lagta hai, poori file par nahi.
- Saare naye samples ka jawab ek hi ho sakta hai, isliye unka apna mean kuch nahi batata.
- Kabhi na badalne wale column se program tootna nahi chahiye.

> **Note:** Cut offset mein aa jaata hai, isliye kam surakshit samples wale case ke liye alag se kuch nahi karna padta.

## Hal tak pahuncho

### Example 1: ek column, 1, 2, 3 ka jawab 0 aur 7, 8, 9 ka jawab 1

Mean 5 aur spread 3.11 hai, isliye column -1.29, -0.96, -0.64, 0.64, 0.96, 1.29 ban jaata hai. Size 1 ka pehla update weight 0.48 aur offset 0 deta hai. Nayi value 8.5 ban jaati hai 1.13, uska sum 0.54 hai, 0 se upar: 1 predict karo.

**Kyun ye example?** Size 1 ka ek hi step sahi disha dikhata hai, kyunki column ka scale gol hai.

### Brute force

Scale kiye columns par least squares, aur haath se khiskaya cut, bhi bar tak pahunchta hai. Isme har row par $d^2$ kaam lagta hai, jo 8 columns par theek hai aur hazaaron par bhaari.

### Optimal

Raw columns par loss ki curvature unit ke square se badhti hai, isliye 40000 aur 0.02 wale columns aisi ghaati dete hain jisme sabse khadi aur sabse sapaat disha ka ratio $10^{12}$ ke paas hai. Har column ka mean aur spread purane samples se lo, spread 0 ho to 1 rakho, aur dono tables ko unse scale karo. Ab saari dishaayein lagbhag barabar khadi hain, aur logistic loss par size 1 ke 800 steps kaafi hain. Sum ka sign hi prediction hai.

## Code likho

Input padho, `predict_unseen` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · n · d) hai aur extra space O(n · d) hai.

Aam galti: Naye samples ko unke apne mean se scale karna. Agar wo sab surakshit hon, to aadhe galat taraf chale jaate hain.

**Chalne se pehle ghaati ko gol banao, aur naye rows ko units mat badalne do.**
