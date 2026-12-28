## Samasya

**Rating table ki do rows (ya columns) un cells par kitni milti hain jo dono ne bhare hain, ye naapo aur sabse achha pair batao.**

```text
Input     Output
1         0 1
3 4 0     1.00000000 1.00000000 0.67267279
5 3 0 0   1.00000000 1.00000000 0.65079137
4 0 2 0   0.67267279 0.65079137 1.00000000
1 5 4 0
```

Readers 0 aur 1 mein ek hi book common hai, aur ek common book hamesha theek 1 deti hai, jo 0.6727 aur 0.6508 se zyada hai.

## Samasya samjho

- `0` ka matlab rating nahi hai, kam rating nahi.
- Reader ke squares ka sum partner par depend karta hai, kyunki common books badal jaati hain.
- `axis = 1` par sab kuch columns ke beech hota hai.

> **Note:** Sample 1 phir se dekho: jeetne wala pair kisi baat par sehmat nahi, ek ne 5 stars diye aur doosre ne 4. Ek common book ho to do positive numbers ke beech ka angle hamesha 0 hota hai. Isliye asli systems similarity par bharosa karne se pehle kuch common ratings maangte hain.

## Hal tak pahuncho

### Example 1: hostel ka ek kamra

Reader A ke paas 3, 4, 0 hain aur reader B ke paas 4, 3, 5. Common: pehli do books. Upar: 12 + 12 = 24. Neeche: 5 × 5 = 25. Similarity 0.96 hai. Teeno books lete to B ki length 7.07 hoti aur jawab galat 0.68.

**Kyun ye example?** Teesri book sirf B ne padhi hai, aur wo dikhati hai ki ek bina common wali rating kitna bigaad sakti hai.

### Brute force

Har pair ke liye books par chalo, jo common nahi unhe chhodo aur teen sums rakho. Ye sahi hai; 200 readers aur 200 books par Python loop mein 8 million chhote steps lagte hain.

### Optimal

`axis` 1 ho to table palat do. `R` table hai aur `B` wo table jisme rating hone par 1 hai. `R` aur uske transpose ka product har pair ka upar wala hissa deta hai. `R` ke squares aur `B` ke transpose ka product har pair mein pehle wale ke squares ka sum common cells par deta hai; uska transpose doosre wale ka. Sirf wahan divide karo jahan neeche 0 se zyada ho.

## Code likho

Input padho, `closest_pair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · m) hai aur extra space O(n^2) hai.

Aam galti: Poori rows ki length se divide karna. Isse na padhi hui book zero stars wali book ban jaati hai.

**Logon ko sirf us par compare karo jo dono ne aazmaya hai.**
