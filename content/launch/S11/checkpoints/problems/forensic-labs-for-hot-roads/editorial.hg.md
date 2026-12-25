## Samasya

**Har `k` ke liye `k` labs aise rakho ki un tak ke raaston ki sabse garam roads ka sum sabse kam ho.**

```text
Input   Output
4 4     11 3 1 0
1 2 2
2 3 5
3 4 1
4 1 9
```

Ek lab ho to garmi 5 wali road doosri taraf ke dono stations bharte hain. Wahan doosri lab ye payment hata deti hai.

## Samasya samjho

- Raaste ki sirf sabse garam road ginti hai, to thandi roads ke saath loop banane wali road kabhi kaam nahi aati.
- Lab wala station kuch nahi bharta.
- `k` aur `k + 1` ki labs alag alag chun sakte ho.

> **Note:** Totals lagbhag 3·10^13 tak jaate hain, isliye 64 bits chahiye.

## Hal tak pahuncho

### Example 1: teen stations ki ek line

Road 1-2 garmi 4 aur 2-3 garmi 10 lo. 1 aur 2 ko 4 par jodne se 4-4 ki do branches banti hain. Ek band hoti hai. Station 3 ko 10 par jodne se pehli me 2 · 6 judta hai, 16, aur station 3 wali 10 ki branch band hoti hai. Band values 16, 10 aur 4 hain, aur kul 30. To totals 14, 4 aur 0 hain.

**Kyun ye example?** Isse dikhta hai ki har nayi lab bas agli sabse badi branch leti hai.

### Brute force

`k` stations ka har set try karo aur saare damage naapo. Sets 2^n ki tarah badhte hain.

### Optimal

Sirf `t` tak garmi wali roads rakho. Station tab pareshan hai jab uske group me lab nahi, to total merge process ke groups par size guna garmi step ka sum hai, jab group me lab na ho. Ye groups ek tree banate hain jisme stations leaves hain. Lab apne top tak ke path ki payments hata deti hai. Humein `k` leaves chahiye jinke paths milkar sabse keemti hon. Har merge par zyada keemti branch ko badhao aur doosri band karo. Band values sort karke saari payments ke sum me se ek ek ghatao.

## Code likho

Input padho, `labDamage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forensic-labs-for-hot-roads-run]]

Time complexity O(m log m + n log n) hai aur extra space O(n + m) hai.

Aam galti: zyada keemti branch ki jagah bade group wali branch ko badhana.

**Bottleneck ka sum merge tree par path covering ban jaata hai.**
