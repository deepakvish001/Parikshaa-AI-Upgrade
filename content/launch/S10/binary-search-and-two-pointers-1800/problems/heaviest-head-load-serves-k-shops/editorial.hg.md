## Samasya

**Sabse bhaara bojh batao jisse porter `k` dukaanein nipta le aur zyada se zyada `T` minute chale.**

```text
Input        Output
4 4 2 2 18   6
3 4
1 2 2 10
2 3 2 10
1 3 1 3
1 4 5 6
```

Wazan 6 par stall 3 aur 4 ki dukaanein 4 + 1 aur 5 + 5 minute leti hain, kul 15. Wazan 10 stall 4 tak nahi pahunchta, to jawab 6 hai.

## Samasya samjho

- Har dukaan stall 1 se alag chakkar hai.
- Wazan sirf jaane ke raaste ko rokta hai. Lautte waqt har gali chalegi.
- Halka bojh bhaari wale ki har gali rakhta hai.

> **Note:** Har chakkar alag hai, isliye sabse chhote chakkar wali k dukaanein hi sahi hain.

## Hal tak pahuncho

### Example 1: ek kamzor short cut

Gali 1-2 me 5 minute lagte hain aur 8 sehti hai. Gali 1-3 me 1 minute, 2 sehti hai, aur 3-2 me bhi 1 minute, 2 sehti hai. Wazan 8 par jaana 5 aur aana 2 hai, to chakkar 7 hai, 10 nahi.

**Kyun ye example?** Isse dikhta hai ki ek chakkar ke dono raaste alag hote hain.

### Brute force

Har taaqat aazmao aur saari galiyan baar baar relax karke dooriyan nikaalo. 30000 galiyon par ye bahut slow hai.

### Optimal

`x` badhne par allowed galiyan sirf ghatti hain, to dooriyan sirf badhti hain: gali taaqaton par binary search karo. Lautne ki dooriyan kabhi nahi badalti, to saari galiyon par ek baar nikaalo. Ek `x` ke liye `cap ≥ x` wali galiyon par Dijkstra chalao, har pahunch wali dukaan ki dono dooriyan jodo, sort karo, aur pehli `k` ka jod `T` se milao.

## Code likho

Input padho, `largestLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heaviest-head-load-serves-k-sh-run]]

Time complexity O((n + m) log n log m) hai aur extra space O(n + m) hai.

Aam galti: bhari doori ko do guna karna, ya time ka jod 32 bit me rakhna.

**Jo nahi badalta use ek baar nikaalo, search sirf badalne wale par karo.**
