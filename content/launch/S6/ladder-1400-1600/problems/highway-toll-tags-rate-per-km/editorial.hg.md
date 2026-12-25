## Samasya

**Jab toll tumhare paas wale tag par ho, to town 1 se town n tak sabse sasta safar nikaalo.**

```text
Input    Output
3 3      120
0 0
2 30
0 0
1 2 5
2 3 20
1 3 24
```

Town 2 tak 50 lagta hai. Wahan tag 30 ka aur phir 20 km ke 40, total 120, jo 240 se kaafi kam hai.

## Samasya samjho

- Basic rate 10 hai, aur khareeda tag use replace karta hai.
- Shop ke liye raaste se hat kar wapas aa sakte ho.
- Rate 0 ka matlab shop nahi.

> **Note:** Alag tags ke saath wahi town alag halat hai.

## Hal tak pahuncho

### Example 1: shop tak ek detour

Town 1 se town 3 50 km hai, aur town 2, town 1 se 2 km par hai jahan rate 2 ka tag 30 me milta hai. Seedha jaana 500 ka hai. 2 tak 20, khareed 30, wapas 4 aur 100 ka safar. Kul 154.

**Kyun ye example?** Isse dikhta hai ki ek town me do baar aana sahi ho sakta hai.

### Brute force

Har town aur rate ka kharcha rakho aur saari highways par behtar karte raho jab tak kuch na badle. Ulti order me likhi lambi road me hazaaron passes lagte hain, bahut slow.

### Optimal

Town ke alawa sirf haath wala rate matter karta hai, aur wo zyada se zyada das hain. To (town, rate) par search karo. Ek state se highway `len * rate` me usi rate par chalo, ya town ka tag uske daam me khareed kar rate badlo. Saare kharche negative nahi, isliye Dijkstra lagta hai. Jab town `n` pehli baar heap se nikle wahi jawab hai.

## Code likho

Input padho, `cheapestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:highway-toll-tags-rate-per-km-run]]

Time complexity O(10 · (n + m) log(10 · m)) hai aur extra space O(10 · n + m) hai.

Aam galti: har town ka ek hi best kharcha rakhna. Mehenga arrival sasta tag laaye to baad me jeet sakta hai.

**Jo cheez saath le jaane se aage ka kharcha badle, use state ka hissa banao.**
