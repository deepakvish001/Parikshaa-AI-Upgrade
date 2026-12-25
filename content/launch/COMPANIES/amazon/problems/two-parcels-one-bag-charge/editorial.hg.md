## Samasya

**Parcels ko ek ya do ke bags me rakho taaki bhaari weights ka sum sabse chhota ho.**

```text
Input       Output
5 10        13
6 2 5 4 3
```

Limit 10 ke saath parcel 4, 5 ke saath free jaata hai, aur 3, 6 ke saath. Paisa 6, 5 aur 2 ka lagta hai, yaani 13.

## Samasya samjho

- Bag me zyada se zyada do parcel, `limit` ke andar.
- Bag ke sirf sabse bhaari parcel ka paisa lagta hai.
- Bags ki ginti se farak nahi padta.

> **Note:** Total charge = saare weights ka sum minus free parcels ke weight.

## Hal tak pahuncho

### Example 1: limit 10, weights 7, 4, 3, 1

7 rukta hai aur paisa deta hai. 4, 7 ke saath nahi aata, to wo bhi rukta hai aur paisa deta hai. 3 sabse halke akele parcel 4 ke saath aata hai, to free. 1, 7 ke saath aata hai, to free. Paisa 11 lagta hai.

**Kyun ye example?** Yahan sabse bhaari 7 ko sabse halke 1 ke saath jodna bhi chal jaata, par doosre inputs me ye free seat halke parcel par barbaad karta hai.

### Brute force

Ek ya do ke bags me har bantwara aazmao. Tareeke 2^n se bhi tez badhte hain, to 100000 parcels ke liye namumkin hai.

### Optimal

Hume free parcels bhaari chahiye, isliye bhaari se halke ki taraf faisla lo. Jo akela parcel abhi wale ke saath aata hai, wo har baad wale halke ke saath bhi aayega, to seat abhi ke bhaari parcel ko dene se nuksaan nahi. Akele parcels stack par rakho; top sabse halka hai, to sirf top check karo. Jodi banao aur pop karo, ya push karke paisa do.

## Code likho

Input padho, `minBagCharge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-parcels-one-bag-charge-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kam bags wala trick (sabse bhaari ke saath sabse halka) copy karna. Wo doosre sawal ka jawab hai.

**Jab sirf badi cheez ka paisa lage, to free cheezein jitni ho sake badi rakho.**
