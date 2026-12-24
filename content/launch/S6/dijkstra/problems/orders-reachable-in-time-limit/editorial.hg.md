## Samasya

**Un orders ko gino jinka point 1 se sabse tez route T minute ya usse kam ka hai.**

```text
Input      Output
4 5 4 10   3
1 2 4
2 3 3
1 3 9
3 4 5
4 1 1
2 3 4 3
```

Point 3 par point 2 se minute 7 me pahunchte hain, seedhe minute 9 me nahi. Points 2 aur 3 time par hain, aur minute 12 wala point 4 nahi.

## Samasya samjho

- Lane `u v` par sirf `u` se `v` ja sakte hain.
- Har order ka apna rider hai, to orders ek doosre par asar nahi karte.
- Point 1 wala order 0 minute leta hai aur hamesha time par hai.

> **Note:** `T` 0 ho sakta hai. Tab sirf kitchen wale orders gine jaate hain.

## Hal tak pahuncho

### Example 1: ulti disha wali lane

3 points lo: lane 1 se 2 (6 minute) aur 3 se 2 (1 minute), T 8 hai, aur orders 2 aur 3 par. Point 2 par minute 6 me pahunchte hain. Point 3 ki taraf koi lane nahi aati, to wahan pahunch nahi. Jawab 1 hai.

**Kyun ye example?** Ye us program ko pakadta hai jo lanes ko two-way maanta hai, wo point 3 par minute 7 me pahunch jaata.

### Brute force

Har lane par baar baar jao jab tak koi time sudhre. Points ki lambi chain me hazaaron rounds lagte hain.

### Optimal

Saare riders ek hi jagah se nikalte hain, to ek search sab orders ke liye kaafi hai. Sirf bahar jaati lanes ki list banao. Min-heap se sabse paas wala point lo, padosi sudharo, aur purani entries chhodo. Phir T ke andar wale orders gino.

## Code likho

Input padho, `ordersInTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:orders-reachable-in-time-limit-run]]

Time complexity O((n + m) log m + k) hai aur extra space O(n + m) hai.

Aam galti: ulti lane jod dena, ya jis point tak pahunch nahi uska -1 dekh kar use gin lena.

**Ek start aur bahut targets ke liye ek search, har target ke liye alag nahi.**
