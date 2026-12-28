## Samasya

**Behtar NDCG ki chaah ko har row ke push aur bend mein badlo, aur diye hue trees se scores chalao.**

```text
Input           Output
1               -0.22132220 0.18852888 0.03279332
1 2 1 5 1 1 1   0.11066110 0.09426444 0.05245623
3               -0.19927069 0.19300446
0 2 1           0.65900180 1.00000000
0 0 0
0 1 1
```

Sabse kharab row sirf tie ki wajah se pehli hai. Dono behtar rows use neeche dhakelti hain, unki leaf ko 0.1930 milta hai aur uski apni leaf 0.1993 khoti hai, aur list sahi kram mein aa jaati hai.

## Samasya samjho

- Ranks ki har baat ek query ke andar rehti hai; sirf leaves alag queries ki rows ko jodti hain.
- Jis pair ki dono rows top k ke bahar hon uski adla-badli ki keemat 0 hai, par k se neeche padi achhi row phir bhi upar khinchti hai.
- Ek query ke saare push ka sum hamesha 0 hota hai.

> **Note:** NDCG ka badlaav yahan ek seedha number hai. Uska slope koi nahi leta; wo bas batata hai ki pair kitna zaroori hai.

## Hal tak pahuncho

### Example 1: grades 1 aur 0, galat kram mein

Achhi row ka score 0 aur kharab ka 1 hai, sigma 1. Z 1 hai aur adla-badli ki keemat 1 - 0.6309 = 0.3691. p = 1 / (1 + e^-1) = 0.7311 hai, isliye push 0.2698 aur bend 0.7311 · 0.2689 · 0.3691 = 0.0726.

**Kyun ye example?** Ek hi pair mein sign, adla-badli aur bend ek ek karke jaanche ja sakte hain.

### Brute force

Query ki rows par do loops. 1000 rows ki list mein das lakh ordered pairs hain, aur aisi das lists par Python kai second leta hai.

### Optimal

Ek baar sort karo, phir discounts ko wahan likho jahan se rows aayi thin. Har grade ki rows ko saare chhote grades ki rows ke saamne rakho, aur adla-badli ki keemat ki ek table banao aur ek table p ki. Push table ko rows par padho to row ki jeet milti hai, columns par padho to haar. Bend dono taraf judte hain. Leaves ko saari queries par jodo, divide karo, scores chalao, aur agla round naye sort se shuru karo.

## Code likho

Input padho, `boost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · sum of size^2), in whole tables hai aur extra space O(size^2) for the largest query hai.

Aam galti: Sorted order ko hi ranks maan lena. Jin lists mein dono barabar hote hain, jaise ek seedhi adla-badli, wahan sab sahi dikhta hai.

**Pair batata hai kis taraf, adla-badli batati hai kitna zaroori.**
