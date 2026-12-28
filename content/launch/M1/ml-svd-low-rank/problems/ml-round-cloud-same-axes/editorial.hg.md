## Samasya

**Naapon ka spread barabar karo aur unhe ek doosre se azaad karo, us ek symmetric table se jo ye karti hai.**

```text
Input        Output
1            0.666667 0.666667
2 2 3 0.25   2.000000 -2.000000
0 0          0.000000 0.000000
2 2
2 2
2 0
1 1
```

Farq (1, 1) lambi direction mein hai aur 1.5 se divide hota hai. Farq (1, -1) chhoti direction mein hai aur 0.5 se divide hota hai.

## Samasya samjho

- `X` se mean aur table milti hai; `Z` sirf badla jaata hai.
- Spreads ko `n` se divide kiya jaata hai.
- `eps` root lene se pehle diagonal mein judta hai.

> **Note:** Agar W kaam karti hai to W ke baad koi bhi turn bhi kaam karta hai. Isliye akela pehla rule jawab ko khula chhodta hai, aur symmetric wali bina turn ki choice hai.

## Hal tak pahuncho

### Example 1: do directions wala tirchha cloud

M mein diagonal par 5 aur bagal mein 4 hai. (1, 1) ki taraf uska number 9 hai, (1, -1) ki taraf 1. Row (2, 0) = (1, 1) + (1, -1) lo. Pehla hissa 3 se divide hota hai, doosra waisa hi rehta hai: (0.33, 0.33) + (1, -1) = (1.33, -0.67).

**Kyun ye example?** Hisse alag alag stretch hokar purane columns mein hi wapas judte hain, isliye koi turn nahi bachta.

### Brute force

W ko step by step sudharo, har step mein do inverse. Kaam karta hai, par directions mein ek baar todne se kai guna mehnga hai.

### Optimal

M symmetric hai, isliye wo V guna uske numbers guna palti hui V ke barabar hai. M ke numbers kam se kam eps hain, isliye unke roots safe hain. Har row ko V ki directions mein likho, roots se divide karo, aur palti hui V se wapas likho. Teeno tables ka product symmetric hai aur har direction ko positive number se stretch karta hai, jaisa maanga tha.

## Code likho

Input padho, `even_out` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d^2 + d^3 + q · d^2) hai aur extra space O((n + q) · d) hai.

Aam galti: Wapas aane wala step chhod dena. Result barabar to hai, par uske columns directions ke kram aur sign par tike hain.

**Ghumao, stretch karo, aur utna hi wapas ghumao.**
