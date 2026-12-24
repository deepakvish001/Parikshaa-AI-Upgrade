## Samasya

**Sabse chhota toll level batao jisse city n T minute me pahunch sake.**

```text
Input     Output
4 4 10    7
1 2 4 3
2 4 4 7
1 3 3 5
3 4 9 2
```

Level 5 sirf city 3 wala raasta deta hai jo 12 minute ka hai. Level 7 road 2 se 4 kholta hai aur time 8 ho jaata hai.

## Samasya samjho

- Pass har akele toll ko limit karta hai, unke jod ko nahi.
- Time route ke driving times ka jod hai.
- Jawab hamesha kisi road ka toll hota hai.

> **Note:** Level X par time wala route har bade level par bhi time par hai, kyunki uski roads khuli rehti hain.

## Hal tak pahuncho

### Example 1: chhote toll wali dheemi road

3 cities, T 10, road 1-3 10 minute aur toll 1, roads 1-2 aur 2-3 1 minute aur toll 50. Level 1 se 10 minute, jo time par hai, to jawab 1 hai, chahe level 50 bahut tez ho.

**Kyun ye example?** Sabse tez route nahi chahiye; sabse chhoti limit chahiye jo kaafi tez ho.

### Brute force

Tolls ko sabse chhote se aazmao aur har ek ka sabse tez time nikaalo. 20000 alag tolls par 20000 dheemi searches.

### Optimal

Tolls sort karo. Pehle sabse bada test karo, wo fail to kuch nahi chalega. Phir binary search: beech wale tak toll wali roads par time ka Dijkstra chalao. City n T me pahunche to neeche wala aadha, nahi to upar wala. Karib 15 searches kaafi hain.

## Code likho

Input padho, `smallestPass` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-toll-cap-within-deadl-run]]

Time complexity O((n + m) log m · log m) hai aur extra space O(n + m) hai.

Aam galti: sabse tez route ka sabse bada toll le lena, jo zarurat se bahut bada ho sakta hai.

**Jab badi limit sirf madad karti hai, to limit par binary search karo.**
