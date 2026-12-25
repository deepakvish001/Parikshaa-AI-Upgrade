## Samasya

**Expected error mein failure ki jagah kaise jodein, bugs ko bina badle jaane dein, aur baad mein poori trail kaise padhein?**

```text
Input                              Output
3                                  ok done
2 2 ok done - sort ship            lost sort failed <- load failed <- flood
3 2 route flood - sort load ship   bug oops
1 1 bug oops - scan
```

Sample 1 mein doosra parcel counter 2 par fail hota hai. Counter 2 route error ko cause bana kar naya error throw karta hai, aur counter 1 use phir wrap karta hai, isliye chain mein teen messages hain.

## Samasya samjho

- `handOver` do tarah ke errors ko alag tarah se dekhta hai.
- `cause` option purane error object ko naye ke andar rakhta hai.
- Cause koi bhi value ho sakti hai, `0` ya empty string bhi.

> **Note:** `catch` sab kuch pakadta hai, isliye error dekh kar tum tay karte ho ki kya karna hai.

## Hal tak pahuncho

### Example 1: doosre counter par baadh

Counters `x` aur `y` lo, counter 2 par route error `rain`. Andar wala `handOver` use pakad kar `y failed` throw karta hai jiska cause `rain` hai. Bahar wala use pakad kar `x failed` throw karta hai. `cause` par chalne se `x failed`, `y failed`, `rain` milta hai.

**Kyun ye example?** isse dikhta hai ki do baar wrap karne par dono jagah aur pehli wajah bachi rehti hai.

### Brute force

Strings ki list aage bhejo aur har counter par naam push karo. Chal jaata hai, par original error object, uska type aur stack kho jaata hai, aur har caller ko list ka pata hona padta hai.

### Optimal

`handOver` mein error catch karo. Agar wo `TypeError` hai to `throw e` likho taaki wahi object upar jaaye. Warna `{ cause: e }` ke saath naya `Error` throw karo. Chain ke liye jab tak value `Error` hai tab tak message lo aur cause par jao. Loop ke baad `undefined` ke alawa koi value aakhri, seedhi wajah hai.

## Code likho

Input padho, `handOver` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(k) hai.

Aam galti: walk ke ant mein `if (e)` check karna, jisse `0` aur empty string wale causes chhoot jaate hain.

**Jo samajhte ho use wrap karo, jo nahi use wapas phenko, aur original ko kabhi mat phenko.**
