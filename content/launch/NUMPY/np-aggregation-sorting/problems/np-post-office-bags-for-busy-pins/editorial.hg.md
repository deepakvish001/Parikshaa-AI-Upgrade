## Samasya

**Kaunse pin codes busy hain, aur har parcel kis bag mein jaata hai?**

```text
Input                                Output
1                                    110001 400001
5 2                                  1 2 1 2 0
110001 400001 110001 400001 700001
```

Pins `110001` aur `400001` ke do do parcels hain, jo `k = 2` tak pahunchte hain. Inhe badhte order mein `1` aur `2` milta hai. Pin `700001` ka ek parcel hai, to uska bag number `0` hai.

## Samasya samjho

- Bag numbers mein gap nahi hota: kam parcels wale pins gine nahi jaate.
- Bags ka order pin ki value se hai, aane ke time se nahi.

> **Note:** `np.unique` values pehle se sorted deta hai, aur wahi bag ka order hai.

## Hal tak pahuncho

### Example 1: beech mein ek shaant pin

Pins `30 10 20 30 10` (chhote karke) aur `k = 2` lo. Alag pins `10 20 30` hain, counts `2 1 2`. Busy pins ka mask `True False True` hai. Uska running sum `1 1 2` hai, aur sirf mask wali jagah rakho to `1 0 2`. Inverse `2 0 1 2 0` hai, to parcels ko `2 1 0 2 1` milta hai.

**Kyun ye example?** shaant pin do busy pins ke beech hai, to sab pins ko number dene par `2` ki jagah `3` aata.

### Brute force

Har alag pin ko poori list padhkar gino, phir har parcel ko dhoondo. 2000 alag pins par ye chaalis lakh steps hain.

### Optimal

`np.unique` se `return_inverse` aur `return_counts` maango. `counts >= k` busy pins ko mark karta hai. Us mask ka `np.cumsum` baayein se busy pins ginta hai, to har busy pin par wahi uska bag number hai; `np.where` baaki jagah `0` likhta hai. Is table ko `inverse` se index karo to har parcel ko number ek saath mil jaata hai, aur `values[busy]` pehli line hai.

## Code likho

Input padho, `pack_bags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `inverse + 1` ya sab pins mein position ko bag number maan lena.

**Har alag value par ek baar kaam karo, phir inverse se jawab wapas phailao.**
