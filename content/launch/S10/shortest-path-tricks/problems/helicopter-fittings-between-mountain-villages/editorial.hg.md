## Samasya

**Paidal aur udaan se gaon 1 se gaon n tak ke sabse kam minute nikalo.**

```text
Input     Output
4 1 2 2   9
10 4
0 0 1 3
2 3 1
```

Gaon 4 seedha udne me dono fittings lagti hain. Pehle gaon 3 jaane par, jahan fitting 0 lagi hai, sirf fitting 1 lagani hai, to total 9.

## Samasya samjho

- Fitting set B bits ka ek number hai.
- Sirf wo fittings time leti hain jo utarne ki jagah ko chahiye aur shuru ki jagah ke paas nahi.
- Har udaan me F alag se lagta hai.

> **Note:** Alag sets zyada se zyada 4096 hain, gaon ke jodon se bahut kam.

## Hal tak pahuncho

### Example 1: ek-ek fitting

Gaon 1 ko kuch nahi chahiye, gaon 2 ko fitting 0, aur gaon 3 ko 0 aur 1. Daam 3 aur 4 hain, F 1 hai, koi path nahi. 1 se 3 udna 1 + 7 = 8 hai. 1 se 2 phir 2 se 3 udna 4 + 5 = 9 hai, to seedhi udaan jeetti hai.

**Kyun ye example?** Udaan todne se F do baar lagta hai, aur model ise ginta hai kyunki har entry F leti hai.

### Brute force

Gaon par Dijkstra, har gaon se har doosre gaon ki udaan. n² udaanein, 20000 gaon ke liye bahut zyada.

### Optimal

Har set s ke liye ek extra node banao. Set s se ek gayab fitting b p_b minute me lagao, ya koi ek muft utaaro. To set a se set c ka sabse chhota raasta theek c ki un fittings ka daam hai jo a me nahi. Gaon u, F minute me node need_u me ghusta hai, aur node s har us gaon tak muft jaata hai jiska need s hai. Phir gaon, sets aur footpaths par ek Dijkstra. Har set ke sirf B padosi hain, to graph chhota hai.

## Code likho

Input padho, `rescueTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:helicopter-fittings-between-mo-run]]

Time complexity O((n + 2^B · B + m) · log) hai aur extra space O(n + 2^B · B) hai.

Aam galti: un fittings ka daam jodna jo sirf utaarni hain.

**Bit-dar-bit judne wala daam, bit sets ke graph par chalna hai.**
