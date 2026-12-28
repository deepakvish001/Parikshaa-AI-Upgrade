## Samasya

**Scan kiye form ke har pixel ke liye nikalo ki grey kitni tezi se badalta hai aur kis direction mein chamak badhti hai.**

```text
Input      Output
2          0.000000 320.000000 320.000000
2 3        0.000000 320.000000 320.000000
10 10 90   0.000000 0.000000 0.000000
10 10 90   0.000000 0.000000 0.000000
2 2        14.142136 31.622777
0 0        31.622777 42.426407
0 10       45.000000 71.565051
           18.434949 45.000000
```

Pehle case mein teen rows mein badlaav 80 hai, weights 1, 2, 1 ke saath 320 banta hai; neeche ki taraf koi badlaav nahi, isliye direction 0 hai.

## Samasya samjho

- `gx` columns ki tulna karta hai aur `gy` rows ki.
- Rows neeche ki taraf badhti hain, isliye 90 degrees matlab neeche zyada chamak.
- Border ka pixel border pixels ki copy dekhta hai, kaala nahi.

> **Note:** Weights 1, 2, 1 badlaav ke aar paar thoda smooth karte hain. Isliye dhool ka ek daana result ko seedhe farq se kam hilata hai.

## Hal tak pahuncho

### Example 1: ink ka kona

Window ki rows 200 200 200, 200 50 50 aur 200 50 50 hain. Daayein side 200 + 2·50 + 50 = 350 hai aur baayein side 800, isliye gx = -450. Symmetry se gy = -450. Strength 636.396 hai aur direction 225: upar aur baayein.

**Kyun ye example?** Dono badlaav negative hain, wahi quarter jahan gy / gx ka seedha arctangent 45 kehta.

### Brute force

Pixels par loop chalao aur har table ki nau jagahon par bhi. Kharch sirf pixels ke saath badhta hai, par har pixel 18 dheeme steps leta hai.

### Optimal

Type ko signed karo aur border pixels ki copy ka frame lagao. Rows mein neeche ki taraf `1, 2, 1` ka sum, saare columns ke liye ek saath, ek table deta hai; `gx` uske do column aage wale slice minus usi slice ke barabar hai. `gy` ke liye doosri taraf yahi karo. Phir do array functions lambai aur angle dete hain.

## Code likho

Input padho, `box_borders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H · W) hai aur extra space O(H · W) hai.

Aam galti: Array `uint8` rehte hue ghatana: 10 minus 20, 246 ban jaata hai, aur aadhe borders galat taraf ishaara karte hain.

**Type theek karo, image ko frame karo, phir slices ghatao.**
