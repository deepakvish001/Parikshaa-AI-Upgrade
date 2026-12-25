## Samasya

**Loads badalte rehne par, shuruaati capacity ke liye aakhri capacity aur judi lines ki ginti nikalo.**

```text
Input        Output
5 3          42 5
3 9 1 20 4   22 4
2 5 0
1 4 30
2 5 0
```

Capacity 5 par loads 3, 1 aur 4 fit hain aur 13 bante hain. Ab 9 fit hai aur 22 banta hai. Ab 20 fit hai aur 42. Saari 5 lines jud gayi.

## Samasya samjho

- Capacity ke barabar load bhi fit hai.
- Jodne se capacity kabhi ghatti nahi, to jo line abhi fit hai wo hamesha fit rahegi.
- Har trial shunya se shuru hota hai.

> **Note:** Fit lines fit hi rehti hain, isliye jodne ke kram se result nahi badalta.

## Hal tak pahuncho

### Example 1: chalna nahi, koodna

Loads 2, 2, 3, 7, 50 lo aur start 2. 2 tak ke loads ka sum 4 hai, to capacity 6. 6 tak ke loads ka sum 7 hai, to 9. 9 tak ke loads ka sum 14 hai, to 16. Kuch naya fit nahi, aur 4 lines judi hain.

**Kyun ye example?** Har jump ek poora group ek saath leta hai, aur theek tab rukta hai jab koi naya load nahi aata.

### Brute force

Jab tak kuch badle, saari lines par baar-baar jao. Ek trial me 30000 lines ke kai passes lag sakte hain.

### Optimal

Capacity `c` ho to `c` tak ke saare loads jud sakte hain, to agli capacity `s` plus unka sum hai. Sorted distinct loads par segment tree rakho jisme sum aur ginti ho, aur prefix padho. Change ek value hata kar doosri daalta hai. Jumps kam kyun? Baad ke jump me naya load pichhle se ek jump pehle wali capacity se bada hota hai. To kuch jodne wale do jumps us pehli capacity ko double se zyada kar dete hain. Capacity lagbhag 3 · 10^13 se neeche rehti hai, to jumps 100 se kam hain.

## Code likho

Input padho, `hubRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:solar-hub-connects-lines-grows-run]]

Time complexity O((n + q · log V) · log n) hai aur extra space O(n + q) hai.

Aam galti: tay ginti ke jumps ke baad ruk jaana. 1, 2, 3, 5, 8, 13 jaisi chain me har line ke liye ek jump lagta hai.

**Jab har step kisi cheez ko kam se kam double kare, to query dohrao, items par mat chalo.**
