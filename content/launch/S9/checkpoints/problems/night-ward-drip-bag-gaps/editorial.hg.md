## Samasya

**Pehle `T` minutes me wo minutes gino jinme patient ko koi dawa nahi milti.**

```text
Input       Output
2           6
10 2 4 20   2
12 3 3 10
```

Pehle patient ki bag 5 minute baad khaali hoti hai, par nurse minute 8 par aati hai. Har 8 me 3 minute sookhe hain, aur 20 minute me aise do rounds aur 4 achhe minute aate hain.

## Samasya samjho

- Bag me thodi si dawa bachi ho to bhi wo ek poora minute deti hai.
- Bag sirf visit par badalti hai, visits ke beech me nahi.
- `T` itna bada hai ki minute minute chalna mumkin nahi.

> **Note:** Jis minute bag khaali hui usi minute visit ho to wo bhi ginti hai. Nurse turant badal deti hai, koi minute nahi jaata.

## Hal tak pahuncho

### Example 1: lambi bag wala ek patient

`v = 20`, `r = 3`, `c = 4`, `T = 30` lo. Bag 7 minute chalti hai. Visits 4, 8, 12 wagairah par hain, to bag minute 8 par badalti hai. Ek round 8 minute ka hai jisme 1 minute sookha hai. 30 minute me 3 poore rounds aur 6 minute aur hain. Un 6 minutes me dawa milti hai, to jawab 3 hai.

**Kyun ye example?** Bag poori tarah divide nahi hoti, isliye dikhta hai ki bag ki umar upar round kyun karte hain.

### Brute force

Ek ek minute aage badho aur bachi dawa rakho. Bharosa karna aasaan hai, par `T` `10^15` minute ho sakta hai, jo time par khatam nahi hoga.

### Optimal

Bag `L = ceil(v / r)` minute chalti hai. Wo `P` par badalti hai, jo `c` ka pehla multiple hai jo `L` se kam nahi. Us pal sab kuch time 0 jaisa ho jaata hai, to time barabar rounds ki chain hai. Har round me `P - L` sookhe minute hain. `T // P` poore rounds lo. Bache `T % P` minutes me sirf pehle `L` ke baad wale minute sookhe hain.

## Code likho

Input padho, `dryMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-ward-drip-bag-gaps-run]]

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `v // r` use karna. 7 ml ki bag 2 ml har minute se 4 minute chalti hai, 3 nahi.

**Jab sab kuch khud reset hota hai, to ek round solve karo aur phir rounds gino.**
