## Samasya

**Har sawaal ke liye batao ki kamre 1 se kamre t tak koi aisi chaal hai jiski lambai p se divide hone par r bachaye.**

```text
Input   Output
3 3 3   101
1 2
2 3
3 1
2 6 4
2 6 2
3 2 1
```

3 kamron ka ek hi ring hai, to kisi kamre ke minute har 3 par dohrate hain. Isi se har sawaal tay hota hai.

## Samasya samjho

- Chaal bahut lambi ho sakti hai aur loops dohra sakti hai.
- Wo kamre me ruk nahi sakti, to sirf chaal ki lambai matter karti hai.
- Saare sawaalon ke liye building ek hi hai.

> **Note:** Har kamra har kamre tak pahunchta hai, isliye kahin se bhi loops chaal me jod sakte hain.

## Hal tak pahuncho

### Example 1: alag size ke do loops

Kamre 1 se 4 minute ka ek aur 6 minute ka ek loop lo. Inke jod saare bade even numbers hain. To kamra 1 har bade even minute par mil sakta hai aur kisi odd par nahi, aur p = 4, r = 2 chalta hai jabki p = 2, r = 1 nahi.

**Kyun ye example?** Sabse chhota loop 4 hai, par kaam ka step unka gcd 2 hai.

### Brute force

(kamra, minute modulo p) ke jodon par search. Sahi hai, par p 10^9 tak hai, to ek sawaal bhi bahut hai.

### Optimal

g saari loop lambaiyon ka gcd ho. 1 se t tak har chaal ki lambai modulo g ek hi hai, t ki BFS depth, aur loops us tarah ki har badi lambai dete hain. g ke liye har raaste u se v par depth[u] + 1 - depth[v] ka gcd lo. Ab poochhna hai ki koi x modulo g depth[t] aur modulo p r ho sakta hai ya nahi. Chinese remainder theorem ke hisaab se ye tabhi jab dono modulo gcd(g, p) barabar hon.

## Code likho

Input padho, `canArrive` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:vault-door-open-only-some-minu-run]]

Time complexity O(n + m + q log n) hai aur extra space O(n + m) hai.

Aam galti: sirf g use karna aur bhoolna ki p ka usse sirf ek hissa common ho sakta hai.

**Strongly connected graph me walk lambaiyaan ek number, period, se tay hoti hain.**
