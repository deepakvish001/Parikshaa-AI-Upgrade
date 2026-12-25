## Samasya

**Dinon ke wo hisse gino jinka sum minus XOR `k` tak hai.**

```text
Input     Output
4 2       6
1 2 3 1
```

Sample 1 me chaar akele din ginte hain, aur 1,2 (farak 0) aur 3,1 (farak 2) bhi. Kul 6.

## Samasya samjho

- Kisi hisse ka XOR uska sum hai jisme se har carry phenk di gayi ho.
- To `sum - XOR` khoyi hui carries ki keemat hai.
- Ek din wale hisse ka farak hamesha 0 hota hai.

> **Note:** `k` aur sum 32 bits se bahut bade ho sakte hain, aur jawab bhi.

## Hal tak pahuncho

### Example 1: ek ek din jodna

6, 3, 5 aur `k = 4` lo. Hissa 6 ka farak 0. 3 jodne par sum 9, XOR 5, farak 4. 5 jodne par sum 14, XOR 0, farak 14, bahut bada. 6 hataane par 3,5 bachta hai, sum 8, XOR 6, farak 2.

**Kyun ye example?** Isme dikhta hai ki din judne par farak sirf badhta hai aur hatne par ghatta hai.

### Brute force

Har pehle din se shuru karke badhao. 100000 dinon me karib 5 billion hisse hain, bahut zyada.

### Optimal

XOR `x` wale hisse me `y` jodne par farak `y - ((x ^ y) - x)` badalta hai, jo `2 (x & y)` ke barabar hai. Ye kabhi negative nahi, to lambe hisse ka farak kabhi chhota nahi hota. Har daayein sire ke liye trusted baayein sire kisi jagah se aage ke saare hain. Daayan sira badhao, aur jab tak farak `k` se bada ho, baayein din ko sum se ghatao aur XOR se nikaalo. Window ki lambai ginti me jodo.

## Code likho

Input padho, `trustedStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-seller-forgetful-calcula-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: ye sochna ki XOR ke saath window chal hi nahi sakti. XOR upar neeche hota hai, par `sum - XOR` nahi.

**Jo maap hisse ke badhne par sirf badh sakta hai, use window gin leti hai.**
