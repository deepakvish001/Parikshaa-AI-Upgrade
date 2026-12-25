## Samasya

**Bike ki range har naye zone ke saath badhti hai; `s` se `t` tak jaane ki sabse chhoti shuruaati range batao.**

```text
Input       Output
5 3 4       12
2 1 5 0 7   1
1 2 4       0
2 3 6       -1
4 3 20
1 4
3 1
2 2
1 5
```

Zone 1 se zone 4 wale order me teen roads kam se kam 2, 3 aur 12 maangti hain, to jawab 12 hai. Zone 3 se sirf lambai 6 wali road matter karti hai, aur wo 1 maangti hai.

## Samasya samjho

- Road tab chal sakti hai jab uski lambai abhi ki range se zyada na ho.
- Pack ek baar milta hai, aur range kabhi ghatti nahi.
- Disha matter karti hai: `s` se `t` jaana, `t` se `s` jaane jaisa nahi hai.

> **Note:** Seedha bottleneck path kaafi nahi, kyunki chhoti roads par chakkar lagakar range pehle badhayi ja sakti hai.

## Hal tak pahuncho

### Example 1: beech me ek ameer zone

Ek line par packs 0, 100, 0, 0 aur roads 50, 60, 90 lo. Zone 1 se shuruaat me 50 chahiye. Zone 2 ke baad range 150 ho jaati hai, jo 60 aur 90 dono ke liye kaafi hai. Jawab 50 hai, jabki sabse lambi road 90 hai.

**Kyun ye example?** Raste ki sabse lambi road jawab se badi hai, isliye bottleneck wala jawab yahan galat hai.

### Brute force

Har order ke liye zones ka set use chhodne wali sabse chhoti road se badhao, aur zaroorat par shuruaati value badhao. Ye har order par poori search hai.

### Optimal

Roads sort karo aur Kruskal ki tarah groups jodo, har merge par road ki lambai wala naya node banao. Total `S` wale poore group ko pakde rider use lambai `h` wale parent se tabhi chhod sakta hai jab start + `S` kam se kam `h` ho. To har node `x` `h - S` maangta hai, kam se kam 0. Rider `s` se tab tak upar chadhta hai jab tak group me `t` na aa jaye, isliye jawab common ancestor ke neeche, sirf `s` wali side par, in values ka maximum hai. Binary lifting ise tez deta hai.

## Code likho

Input padho, `minRanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-battery-packs-starting-r-run]]

Time complexity O(m log m + (n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: sirf aakhri merge dekhna, ya `t` wali side bhi jodna.

**Jab pahunch jama ki hui cheezon se badhti hai, to merges ka tree banao aur upar jaate hue sabse bura step lo.**
