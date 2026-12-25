## Samasya

**`k` jude hue khane chuno jinka border theek `p` lamba ho.**

```text
Input   Output
7 12    YES
        1 1
        1 2
        1 3
        1 4
        2 1
        2 2
        2 3
```

4 aur 3 khanon ki rows 2 by 4 ke box me aati hain. Shape ka border box ke border ke barabar hai, 12.

## Samasya samjho

- Do range khanon ki common side par lace nahi lagti.
- Border `4k` minus har common side ke liye 2 hai, to hamesha even hota hai.
- Koi bhi sahi shape chalegi.

> **Note:** Khanon ki ek seedhi line sabse lamba border deti hai, `2k + 2`.

## Hal tak pahuncho

### Example 1: chhe khane, border 12

`k = 6` aur `p = 12` me half 6 hai. 2 rows aur 4 columns lo: row 1 me 4 khane, column 1, 1 aur jodta hai, aur ek khana row 2 me jaata hai. Border 2 · (2 + 4) = 12.

**Kyun ye example?** Box poora bhara nahi hai, phir bhi border poore box ke border ke barabar hai.

### Brute force

`k` khanon ki har judi shape banao aur border naapo. Shapes ki ginti har khane par lagbhag 4 guna badhti hai.

### Optimal

Har khane ko upar aur baayein taraf pehli row aur pehle column se juda rakho. Aisi shape me har row aur column ek lagataar tukda hai, to border `2 · (rows + columns)` hai. To `half = p/2 = a + b` lo. Chahiye `a · b ≥ k` (khane aa jaayein) aur `a + b − 1 ≤ k` (row aur column ban sakein). Pehla aisa `a` dhoondho, unhe banao, aur baaki khane row dar row bharo. Agar `p` odd ho, `half > k + 1` ho, ya koi `a` na chale, to jawab `NO` hai: best box se chhota border kisi shape ka nahi hota.

## Code likho

Input padho, `rangoliShape` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-squares-exact-lace-bor-run]]

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: poore square ko sabse chhota border maanna. `k = 5` me 2 by 3 box 10 deta hai, jabki square wala bound 12 kehta hai.

**Pehle box tay karo; uske andar bharne me lace nahi lagti.**
