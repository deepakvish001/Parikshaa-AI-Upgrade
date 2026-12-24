## Samasya

**Saari machines milkar `B` kitaabein sabse kam kitne second me scan karengi, batao.**

```text
Input     Output
2 5 2 3   9
2 4
```

Machine 1 ek kitaab 2 second me karti hai aur har 2 ke baad 3 second aaram. Second 9 tak uski 3 kitaabein aur 4 second wali machine 2 ki 2 ho jaati hain, to 5 aa jaati hain.

## Samasya samjho

- Aaram `c` kitaabon ke blocks ke beech aata hai, aakhri kitaab ke baad nahi.
- Machines ek saath kaam karti hain.
- Jawab 32 bits se kaafi upar ja sakta hai.

> **Note:** Zyada time me kabhi kam kitaabein scan nahi hoti. Binary search ko yahi monotone behaviour chahiye.

## Hal tak pahuncho

### Example 1: lambe aaram wali ek machine

Ek machine, `t = 2`, `c = 3`, `r = 10` aur `B = 7` lo. 3 kitaabon ka block aaram ke saath 16 second ka hai. 34 second me 2 poore blocks, 6 kitaabein, aur 2 second bachte hain jisme 1 aur. 33 second me sirf 6 aati hain. To jawab 34 hai.

**Kyun ye example?** Isse bache time par cap dikhta hai, aur ye ki aakhri aaram kabhi nahi bharna padta.

### Brute force

Ek-ek kitaab us machine ko do jo apni agli sabse pehle khatam kare. Ek billion kitaabon me ek billion steps chahiye.

### Optimal

Tay time `T` ke liye har machine alag ginti ja sakti hai: `full = T // (c·t + r)` blocks, plus `min(c, bacha // t)` kitaabein. Inhe jodo aur `B` pahunchte hi ruko. Sabse chhota chalne wala `T`, 0 aur sabse tez machine ke akele time ke beech binary search se milta hai.

## Code likho

Input padho, `fastestCheckout` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:self-checkout-machines-rest-ti-run]]

Time complexity O(m log(answer)) hai aur extra space O(1) hai.

Aam galti: bachi kitaabon ko `c` tak seemit na karna, jisse aaram ke time me scan ki kitaabein gin li jaati hain.

**Jab "T time me kitna ho sakta hai" aasaan ho, to time par binary search karo.**
