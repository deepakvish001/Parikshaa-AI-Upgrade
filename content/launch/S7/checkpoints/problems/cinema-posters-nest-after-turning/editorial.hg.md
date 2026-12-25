## Samasya

**Posters ki sabse lambi chain nikaalo jahan har ek agle ke poori tarah andar aaye.**

```text
Input   Output
5       3
3 2
5 4
4 6
6 7
2 3
```

Ghumane ke baad 2x3, 4x5 me aata hai aur wo 6x7 me, to 3 posters ki chain banti hai.

## Samasya samjho

- Ghumane se poster ki do sides swap ho jaati hain.
- Dono sides strictly chhoti honi chahiye, to barabar side kabhi nest nahi hoti.
- Posters kisi bhi order me chun sakte ho.

> **Note:** Agar P kisi ghumav me Q ke andar aata hai, to dono ko chhoti side pehle likhne par bhi aayega. Isliye ghumana ek hi baar tay hota hai.

## Hal tak pahuncho

### Example 1: ek ghumav wale teen posters

6 by 1, 2 by 7 aur 5 by 8 lo. Chhoti side pehle likho to 1x6, 2x7 aur 5x8. Har ek agle se dono taraf chhota hai, to chain 3 ki hai. Bina ghumaye 6 by 1, 2 by 7 ke andar nahi aata.

**Kyun ye example?** Pehli jodi ghumane se hi chalti hai.

### Brute force

Har poster ke liye saare chhote posters dekho aur unki best chain badhao. Ye kareeb n square bata 2 checks hai, 100000 posters par 5 billion.

### Optimal

Har poster ko chhoti side pehle likho. Chhoti side se chhote-se-bade sort karo. Ab chain lambi sides ki strictly badhti line hai. Same chhoti side wale posters chain nahi ban sakte, to unme lambi side bade-se-chhote rakho. Phir har chain length ke liye sabse chhoti ending lambi side rakho, aur har nayi ko binary search se jagah do.

## Code likho

Input padho, `longestNest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinema-posters-nest-after-turn-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar chhoti side par lambi side badhte order me sort karna, jisse same width wale chain ho jaate hain.

**Pehli dimension sort karo aur doosri par search, do dimension ek ban jaati hai.**
