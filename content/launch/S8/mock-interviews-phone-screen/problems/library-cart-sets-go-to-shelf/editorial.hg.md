## Samasya

**Har poora set turant hatne ke baad cart par bachi kitabein batao.**

```text
Input         Output
6 2           1
3 2           1
1 1 2 2 1 1
```

Series 2 ki do kitabein 2 ka set hain, to hat jaati hain. Phir series 1 ki do kitabein top par hain, agla 1, 3 ka set poora karta hai, aur wo hat jaate hain. Aakhri kitab akeli rehti hai.

## Samasya samjho

- `need[s]` series `s` ka set size hai, aur har series ka alag ho sakta hai.
- Sirf top wali kitabein hat sakti hain, aur tabhi jab poora set saath ho.
- Koi set hatne se ek hi series ke do hisse paas aa sakte hain.

> **Note:** Set turant hat jaata hai, isliye cart par koi group hamesha apne set size se chhota hota hai.

## Hal tak pahuncho

### Example 1: ek removal jo do hisse jod deta hai

Dono series ka set size 2 lo aur kitabein 2, 1, 1, 2. Cart pehle 2, phir 2 1. Doosra 1 series 1 ka set poora karke hat jaata hai, to top phir 2 hai. Aakhri kitab series 2 poori karti hai. Cart khaali.

**Kyun ye example?** Series 2 ki dono kitabein ek ke baad ek nahi aatin, phir bhi set banta hai.

### Brute force

Kitabein list me rakho aur har kitab ke baad upar ki `need[s]` kitabein dekho. Set size 100000 ke paas ho to ek baar dekhne me 100000 steps lagte hain, kul milaakar billions.

### Optimal

Jo pata hai use dobara mat dekho. Groups rakho: series aur uski kitni kitabein saath hain. Nayi kitab ya to top group ki ginti badhati hai ya naya group banati hai. Ginti `need[s]` ho jaaye to group pop karo, aur neeche wala group apni purani ginti ke saath top ban jaata hai.

## Code likho

Input padho, `leftOnCart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-cart-sets-go-to-shelf-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: sirf aakhri series ka ek counter rakhna. Set hatne ke baad wo nahi bata paata ki neeche kitni ek jaisi kitabein hain.

**Jab hatane se purani cheezein upar aati hain, to unki ginti stack par rakho.**
