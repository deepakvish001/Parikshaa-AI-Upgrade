## Samasya

**Batao ki band ring ka har moti kitna badhaya jaaye taaki har spot utna badle jitna chahiye, kai photos ke liye.**

```text
Input          Output
1              1.000000 0.000000
3 2            2.000000 1.000000
1 4 1 9 0      3.000000 -1.000000
0 3 2 12 1
2 -5 1 -10 7
```

Pehle moti ki row peeche moti 2 tak jaati hai aur aakhri moti ki row aage moti 0 tak; 1, 2, 3 se teeno sums sahi baithte hain.

## Samasya samjho

- Ring ko sirf `left[0]` aur `right[n - 1]` band karte hain.
- Do motiyon wali ring mein dono padosi ek hi moti hain.
- Ek case ki saari photos ke liye ring wahi hai.

> **Note:** Isi kadam se solved system update hota hai jab data ki ek nayi row aati hai, jaise online least squares mein.

## Hal tak pahuncho

### Example 1: dori ko haath se band karna

Maano khuli dori pehle aur aakhri moti par y = (4, 2) deti hai, tay column z = (1, 0.5) deta hai, aur v pehla moti plus aakhri ka do guna leta hai. To v se y par 8 aur z par 2 aata hai, isliye s = 8 / (1 + 2) = 8 / 3. Pehla moti 4 - 8 / 3 = 4 / 3 hai aur aakhri 2 - 4 / 3 = 2 / 3.

**Kyun ye example?** Siron ke do numbers poori ring ka sudhaar tay kar dete hain.

### Brute force

Poori table saaf karo. 40000 motiyon par usme 1.6 billion jagah hain aur wo memory mein nahi aati.

### Optimal

Khuli band ko T kaho aur ring ko T + u v^T likho. Yahan u mein upar g aur neeche `right[n - 1]` hai, aur v mein upar 1 aur neeche `left[0] / g`. Ye product diagonal ke dono siron ko bhi chhoota hai, isliye pehle use T se ghatao. g = -mid[0] rakhne se wahan kuch cancel nahi hota. T ko F aur u ke liye saath solve karo, phir z ka s guna ghatao.

## Code likho

Input padho, `ring_levels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n k) hai.

Aam galti: Corners ko u aur v mein daal dena par T ka diagonal waisa hi chhod dena. Tab jo ring solve hoti hai wo koi aur hai.

**Jab problem ek aasan problem plus ek column guna ek row ho, to aasan wali ko do baar solve karo.**
