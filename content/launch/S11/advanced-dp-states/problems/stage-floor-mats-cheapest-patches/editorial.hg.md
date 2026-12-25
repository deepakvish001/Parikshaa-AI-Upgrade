## Samasya

**Saare free cells ko muft do-cell mats aur paid ek-cell patches se sabse sasta dhako.**

```text
Input   Output
2 2     2
5 2
4 -1
```

Price 5 aur 4 par mat rakhne se sirf price 2 wale par patch lagta hai.

## Samasya samjho

- `cost[i][j]` us cell par ek patch ka daam hai; `-1` matlab pillar.
- Mat muft hai, par use do padosi free cells chahiye.
- Jawab sirf patches ka total hai.

> **Note:** Height zyada se zyada 10 hai, jabki width 100 tak ho sakti hai. Chhoti height profile state ka ishaara hai.

## Hal tak pahuncho

### Example 1: mat ki choice se farak padta hai

Ek row lo jisme prices 5, 100, 100, 5 hain. Greedy crew pehla mat 100 wale do cells par rakhti hai aur phir dono siron par patch lagati hai, total 10. Dono taraf ek ek mat ho to kharcha 0.

**Kyun ye example?** Sabse zyada paise wala jodaa hamesha sabse saste cover me nahi hota.

### Brute force

Har baar pehla bina dhaka cell lo aur teeno chaal try karo. Covers ki ginti exponential badhti hai, isliye 10 by 100 floor par ye khatam nahi hoga.

### Optimal

Column by column chalo, aur column ke andar upar se neeche. Jab kisi cell par pahuncho, to pehle ke saare cells poore ho chuke hain. Pehle rakha mat sirf agle `h` cells me se kuch ko dhak sakta hai, isliye wahi `h` haan ya na poora state hai. Current cell dhaka ho ya pillar ho to aage badho. Warna patch lagao, ya padosi free ho to right ya neeche mat rakho. Har mask ka sabse kam kharcha rakho. Kaam lagbhag ek lakh masks guna kuch chaal hai.

## Code likho

Input padho, `cheapestCover` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stage-floor-mats-cheapest-patc-run]]

Time complexity O(w · h · 2^h) hai aur extra space O(2^h) hai.

Aam galti: Ye bhool jaana ki neeche wala cell pehle se dhaka ho sakta hai, ya right wala cell pillar hai.

**Jab grid ki ek side bahut chhoti ho, to sirf done aur not done ki boundary yaad rakho.**
