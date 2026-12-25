## Samasya

**Sabse sasta trip batao jab trip ke sirf K sabse mehenge tolls lagte hain.**

```text
Input   Output
5 5 2   6
1 2 3
2 3 2
3 4 3
4 5 1
1 5 7
```

Lamba route 3 + 3 = 6 deta hai, jabki seedhi road 7 ki hai, to jawab 6 hai.

## Samasya samjho

- Kharcha poore route par depend karta hai, chalte hue jod par nahi.
- K ya kam roads wala route har toll deta hai.
- Loop chalne se trip kabhi sasta nahi hota.

> **Note:** Yahan normal shortest path fail hota hai, kyunki ek road ka kharcha route ki baaki roads par depend karta hai.

## Hal tak pahuncho

### Example 1: teen chhote hop banaam ek badi road

K = 1 lo. Hops ke tolls 5, 5, 5 hain aur seedhi road ka 8. Hops ka kharcha 5 hai kyunki sirf sabse bada toll lagta hai. L = 5 par har hop free hai aur total 5.

**Kyun ye example?** Isse dikhta hai ki bade jod wala route bhi sasta ho sakta hai.

### Brute force

Har route chalo aur uske K sabse bade tolls jodo. Routes exponential hain, to 500 cities par bekaar hai.

### Optimal

Kisi bhi L ke liye K·L aur route par max(0, w - L) ka jod uske K sabse bade tolls ke jod se kam nahi hota, aur barabar hota hai jab L K-wa sabse bada toll ho, ya chhote route ke liye 0. Isliye har L ke liye costs max(0, w - L) wala shortest path plus K·L lo, aur sabse chhota rakho. Sirf 0 aur toll values chahiye.

## Code likho

Input padho, `cheapestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:route-charging-only-costliest-run]]

Time complexity O(m · m log n) hai aur extra space O(n + m) hai.

Aam galti: L = 0 bhool jaana, jo K se kam roads wale route ko chahiye.

**K sabse badi values ka jod aasaan ho jaata hai jab K-wi value guess kar lo.**
